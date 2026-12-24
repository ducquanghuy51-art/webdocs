import type { JsLibrary } from '../../types/atlas';

export const fastgeneralchemistryLibrary: JsLibrary = {
  "id": "fastgeneralchemistry",
  "name": "FastGeneralChemistry",
  "packageName": "fastgeneralchemistry",
  "version": "2.0.0",
  "description": "Cấu tạo nguyên tử, bảng tuần hoàn, liên kết hóa học, oxi hóa–khử, nhiệt động học, động hóa học, cân bằng, pH & điện hóa học kèm SceneIR.",
  "stats": {
    "computeCount": 29,
    "sceneBuilderCount": 24,
    "typeCount": 94,
    "internalCount": 3,
    "visualExampleCount": 2,
    "handwrittenMweCount": 98,
    "exampleCount": 0
  },
  "capabilities": {
    "supported": [
      {
        "id": "gc-periodic",
        "title": "Bảng tuần hoàn (118 nguyên tố), Cấu hình e & Liên kết",
        "summary": "Tra cứu 118 nguyên tố, cấu hình electron (kể cả ngoại lệ Cr, Cu), Lewis/VSEPR & lực liên phân tử.",
        "apiIds": [
          "fastgeneralchemistry-getelementdata",
          "fastgeneralchemistry-computeelectronconfiguration",
          "fastgeneralchemistry-analyzelewisandvsepr"
        ],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "gc-equilibrium",
        "title": "Oxi hóa–khử, Nhiệt hóa học, Động học & Điện hóa",
        "summary": "Cân bằng phương trình oxi hóa–khử, tính enthalpy, cân bằng ICE/Le Chatelier, pH/chuẩn độ & pin Galvani/Nernst.",
        "apiIds": [
          "fastgeneralchemistry-balanceredoxequation",
          "fastgeneralchemistry-computeoxidationstates"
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
      "Phản ứng điện hóa và cân bằng dung dịch nước tính ở điều kiện chuẩn 298K hoặc hệ số hoạt độ lý tưởng."
    ],
    "gaps": [
      "Chưa hỗ trợ tính toán hóa lượng tử DFT/ab-initio cho phân tử đa nguyên tử."
    ],
    "roadmap": [
      "Bổ sung thêm các scene chuẩn độ đa axit và giản đồ thế điện cực Latimer/Frost."
    ]
  },
  "examples": [],
  "majorGroups": [
    {
      "id": "fastgeneralchemistry-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastgeneralchemistry-gchem-atomic",
          "name": "Nguyên tử, Tuần hoàn & Liên kết",
          "description": "Cấu hình electron, bảng tuần hoàn, lai hóa và liên kết hóa học.",
          "items": [
            {
              "id": "fastgeneralchemistry-createelement",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "createElement",
              "title": "createElement(id, atomicNumberOrSymbol, meta?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "create",
                "targetObject": "Element"
              },
              "summary": "Khởi tạo thực thể ElementEntity bất biến có gắn mã định danh Identifier chuẩn.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createElement(id: Identifier, atomicNumberOrSymbol: number | string, meta?: Record<string, unknown>): ElementEntity",
                "parameters": [],
                "returnType": "ElementEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ElementEntity",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createElement } from 'fastgeneralchemistry';\nimport { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst cl = createElement('el_chlorine', 'Cl');\nconst scene = buildBohrAtomScene(cl.atomicNumber);\nreturn {\n  scene,\n  metrics: [\n    { label: 'Ký hiệu', value: cl.symbol },\n    { label: 'Z', value: String(cl.atomicNumber) },\n    { label: 'Độ âm điện', value: String(cl.electronegativity) },\n    { label: 'Nhóm', value: cl.groupLabel },\n  ],\n  result: cl,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElementEntity (entity) bất biến."
            },
            {
              "id": "fastgeneralchemistry-getelementdata",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "getElementData",
              "title": "getElementData(id) & listElements(filter?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "ElementData"
              },
              "summary": "Tra cứu dữ liệu chuẩn của bất kỳ nguyên tố nào trong 118 nguyên tố (theo Z hoặc ký hiệu) và lọc theo chu kỳ/nhóm/họ.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function getElementData(identifier: number | string): ElementRecord",
                "parameters": [],
                "returnType": "ElementRecord"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ElementRecord",
                "fields": [
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "nameVi",
                    "type": "string"
                  },
                  {
                    "name": "nameEn",
                    "type": "string"
                  },
                  {
                    "name": "atomicMass",
                    "type": "number"
                  },
                  {
                    "name": "electronegativity",
                    "type": "number | null"
                  },
                  {
                    "name": "atomicRadiusPm",
                    "type": "number"
                  },
                  {
                    "name": "firstIonizationKjMol",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "group",
                    "type": "number"
                  },
                  {
                    "name": "groupLabel",
                    "type": "ElementGroupFamily"
                  },
                  {
                    "name": "block",
                    "type": "ElementBlock"
                  },
                  {
                    "name": "category",
                    "type": "ElementCategory"
                  },
                  {
                    "name": "commonOxidationStates",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { getElementData, listElements } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst fe = getElementData('Fe');\nconst period3 = listElements({ period: 3 });\nconst rows = period3.map((e) => ({\n  Z: e.atomicNumber,\n  symbol: e.symbol,\n  mass: e.atomicMass,\n  chi: e.electronegativity ?? '-',\n  radiusPm: e.atomicRadiusPm,\n  I1_kJ: e.firstIonizationKjMol,\n  group: e.groupLabel,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Tổng số nguyên tố', value: String(listElements().length) },\n    { label: 'Fe (Z)', value: String(fe.atomicNumber) },\n    { label: 'Độ âm điện Fe', value: String(fe.electronegativity) },\n    { label: 'Chu kỳ 3', value: String(period3.length), unit: 'nguyên tố' },\n  ],\n  table: toTable(rows, { title: 'Các nguyên tố Chu kỳ 3' }),\n  result: { fe, period3Count: period3.length },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-listelements",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "listElements",
              "title": "getElementData(id) & listElements(filter?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "listElements"
              },
              "summary": "Tra cứu dữ liệu chuẩn của bất kỳ nguyên tố nào trong 118 nguyên tố (theo Z hoặc ký hiệu) và lọc theo chu kỳ/nhóm/họ.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function getElementData(identifier: number | string): ElementRecord",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { getElementData, listElements } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst fe = getElementData('Fe');\nconst period3 = listElements({ period: 3 });\nconst rows = period3.map((e) => ({\n  Z: e.atomicNumber,\n  symbol: e.symbol,\n  mass: e.atomicMass,\n  chi: e.electronegativity ?? '-',\n  radiusPm: e.atomicRadiusPm,\n  I1_kJ: e.firstIonizationKjMol,\n  group: e.groupLabel,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Tổng số nguyên tố', value: String(listElements().length) },\n    { label: 'Fe (Z)', value: String(fe.atomicNumber) },\n    { label: 'Độ âm điện Fe', value: String(fe.electronegativity) },\n    { label: 'Chu kỳ 3', value: String(period3.length), unit: 'nguyên tố' },\n  ],\n  table: toTable(rows, { title: 'Các nguyên tố Chu kỳ 3' }),\n  result: { fe, period3Count: period3.length },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-locateinperiodictable",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "locateInPeriodicTable",
              "title": "locateInPeriodicTable(element)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "locateInPeriodicTable"
              },
              "summary": "Xác định ô, chu kỳ, nhóm A/B, họ s/p/d/f, phân loại kim loại/phi kim và công thức oxide/hydroxide cao nhất.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function locateInPeriodicTable(atomicNumberOrSymbol: number | string): PeriodicLocationResult",
                "parameters": [],
                "returnType": "PeriodicLocationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PeriodicLocationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'periodic-location'"
                  },
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "nameVi",
                    "type": "string"
                  },
                  {
                    "name": "cell",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "group",
                    "type": "number"
                  },
                  {
                    "name": "groupLabel",
                    "type": "ElementGroupFamily"
                  },
                  {
                    "name": "block",
                    "type": "ElementBlock"
                  },
                  {
                    "name": "category",
                    "type": "ElementCategory"
                  },
                  {
                    "name": "metallicType",
                    "type": "'metal' | 'nonmetal' | 'metalloid' | 'noble-gas'"
                  },
                  {
                    "name": "highestOxidationState",
                    "type": "number | null"
                  },
                  {
                    "name": "highestOxideFormula",
                    "type": "string | null"
                  },
                  {
                    "name": "highestHydroxideFormula",
                    "type": "string | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { locateInPeriodicTable } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst items = ['Na', 'Al', 'Si', 'P', 'S', 'Cl'].map((s) => locateInPeriodicTable(s));\nconst rows = items.map((x) => ({\n  symbol: x.symbol,\n  Z: x.cell,\n  period: x.period,\n  group: x.groupLabel,\n  block: x.block,\n  oxide: x.highestOxideFormula ?? '-',\n  hydroxide: x.highestHydroxideFormula ?? '-',\n  character: x.oxideAcidBaseCharacter,\n}));\n\nreturn {\n  metrics: [\n    { label: 'S (ô / chu kỳ / nhóm)', value: `${items[4].cell} / ${items[4].period} / ${items[4].groupLabel}` },\n    { label: 'Oxide cao nhất của S', value: items[4].highestOxideFormula },\n    { label: 'Hydroxide cao nhất', value: items[4].highestHydroxideFormula },\n  ],\n  table: toTable(rows, { title: 'Oxide & Hydroxide cao nhất của các nguyên tố Chu kỳ 3' }),\n  result: items,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-compareperiodictrends",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "comparePeriodicTrends",
              "title": "comparePeriodicTrends(identifiers)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "comparePeriodicTrends"
              },
              "summary": "So sánh quy luật biến đổi tuần hoàn: bán kính nguyên tử, độ âm điện, năng lượng ion hóa I₁ và tính kim loại/phi kim.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function comparePeriodicTrends(identifiers: readonly (number | string)[]): PeriodicTrendComparison",
                "parameters": [],
                "returnType": "PeriodicTrendComparison"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PeriodicTrendComparison",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'periodic-trend-comparison'"
                  },
                  {
                    "name": "elements",
                    "type": "readonly {"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "group",
                    "type": "number"
                  },
                  {
                    "name": "atomicRadiusPm",
                    "type": "number"
                  },
                  {
                    "name": "electronegativity",
                    "type": "number | null"
                  },
                  {
                    "name": "firstIonizationKjMol",
                    "type": "number"
                  },
                  {
                    "name": "oxideCharacter",
                    "type": "'basic' | 'amphoteric' | 'acidic' | 'neutral'"
                  },
                  {
                    "name": "radiusOrderAscending",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "electronegativityOrderAscending",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "ionizationOrderAscending",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "metallicCharacterOrderAscending",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { comparePeriodicTrends } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst cmp = comparePeriodicTrends(['Na', 'Mg', 'Al', 'P', 'Cl']);\nreturn {\n  metrics: [\n    { label: 'Bán kính tăng dần', value: cmp.radiusOrderAscending.join(' < ') },\n    { label: 'Độ âm điện tăng dần', value: cmp.electronegativityOrderAscending.join(' < ') },\n    { label: 'Tính kim loại tăng dần', value: cmp.metallicCharacterOrderAscending.join(' < ') },\n  ],\n  table: toTable(cmp.elements, { title: 'So sánh thông số tuần hoàn (Na → Cl)' }),\n  result: cmp,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-createelectronconfig",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "createElectronConfig",
              "title": "createElectronConfig(id, element, charge?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "create",
                "targetObject": "ElectronConfig"
              },
              "summary": "Khởi tạo thực thể cấu hình electron bất biến cho nguyên tử trung hòa hoặc ion (hỗ trợ ngoại lệ Cr, Cu).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createElectronConfig(id: Identifier, atomicNumberOrSymbol: number | string, charge?: number): ElectronConfigEntity",
                "parameters": [],
                "returnType": "ElectronConfigEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ElectronConfigEntity",
                "fields": [
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "totalElectrons",
                    "type": "number"
                  },
                  {
                    "name": "isException",
                    "type": "boolean"
                  },
                  {
                    "name": "fullNotation",
                    "type": "string"
                  },
                  {
                    "name": "condensedNotation",
                    "type": "string"
                  },
                  {
                    "name": "shells",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "shellLabels",
                    "type": "readonly {"
                  },
                  {
                    "name": "shell",
                    "type": "string"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "subshells",
                    "type": "readonly SubshellOccupancy[]"
                  },
                  {
                    "name": "valenceElectrons",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createElectronConfig } from 'fastgeneralchemistry';\nimport { buildOrbitalBoxScene } from 'fastgeneralchemistry/ir';\n\nconst fe3 = createElectronConfig('ec_fe3_plus', 'Fe', 3);\nconst scene = buildOrbitalBoxScene('Fe', { charge: 3 });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Cấu hình Fe³⁺', value: fe3.condensedNotation },\n    { label: 'Tổng số e', value: String(fe3.totalElectrons) },\n    { label: 'e độc thân', value: String(fe3.unpairedElectrons) },\n    { label: 'Từ tính', value: fe3.magneticProperty },\n  ],\n  result: fe3,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectronConfigEntity (entity) bất biến."
            },
            {
              "id": "fastgeneralchemistry-computeelectronconfiguration",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "computeElectronConfiguration",
              "title": "computeElectronConfiguration(element, charge?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "ElectronConfiguration"
              },
              "summary": "Viết cấu hình electron đầy đủ/thu gọn theo quy tắc Klechkowski, Pauli, Hund và các ngoại lệ Cr, Cu, Mo, Ag...",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function computeElectronConfiguration(atomicNumberOrSymbol: number | string, charge?: number): ElectronConfigEntity",
                "parameters": [],
                "returnType": "ElectronConfigEntity"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ElectronConfigEntity",
                "fields": [
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "totalElectrons",
                    "type": "number"
                  },
                  {
                    "name": "isException",
                    "type": "boolean"
                  },
                  {
                    "name": "fullNotation",
                    "type": "string"
                  },
                  {
                    "name": "condensedNotation",
                    "type": "string"
                  },
                  {
                    "name": "shells",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "shellLabels",
                    "type": "readonly {"
                  },
                  {
                    "name": "shell",
                    "type": "string"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "subshells",
                    "type": "readonly SubshellOccupancy[]"
                  },
                  {
                    "name": "valenceElectrons",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeElectronConfiguration } from 'fastgeneralchemistry';\nimport { buildOrbitalBoxScene } from 'fastgeneralchemistry/ir';\n\nconst cr = computeElectronConfiguration(24);\nconst scene = buildOrbitalBoxScene(24);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Cấu hình thu gọn Cr', value: cr.condensedNotation },\n    { label: 'Ngoại lệ bán bão hòa', value: String(cr.isException) },\n    { label: 'Số e độc thân', value: String(cr.unpairedElectrons) },\n    { label: 'Phân bố lớp', value: cr.shells.join(' / ') },\n  ],\n  result: cr,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectronConfigEntity (metrics) bất biến."
            },
            {
              "id": "fastgeneralchemistry-createmolecule",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "createMolecule",
              "title": "createMolecule(id, formula, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "create",
                "targetObject": "Molecule"
              },
              "summary": "Khởi tạo thực thể MoleculeEntity bất biến kèm phân tử khối chính xác và % khối lượng từng nguyên tố.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createMolecule(id: Identifier, formula: string, options?: { name?: string; bonds?: MoleculeBond[] }): MoleculeEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMolecule } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst glucose = createMolecule('mol_glucose', 'C6H12O6', { name: 'Glucose' });\nconst rows = glucose.composition.map((a) => ({\n  symbol: a.symbol,\n  count: a.count,\n  atomicMass: a.atomicMass,\n  massPercent: glucose.massPercent[a.symbol],\n}));\n\nreturn {\n  metrics: [\n    { label: 'Công thức', value: glucose.formula },\n    { label: 'Phân tử khối M', value: glucose.molarMass.toFixed(3), unit: 'g/mol' },\n    { label: '%C', value: String(glucose.massPercent.C), unit: '%' },\n    { label: '%O', value: String(glucose.massPercent.O), unit: '%' },\n  ],\n  table: toTable(rows, { title: 'Thành phần khối lượng Glucose (C6H12O6)' }),\n  result: glucose,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-parsechemicalformula",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "parseChemicalFormula",
              "title": "parseChemicalFormula(formula)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "create",
                "targetObject": "parseChemicalFormula"
              },
              "summary": "Phân tích công thức hóa học thành số nguyên tử từng nguyên tố và điện tích ion.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function parseChemicalFormula(rawFormula: string): ParsedFormula",
                "parameters": [],
                "returnType": "ParsedFormula"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ParsedFormula",
                "fields": [
                  {
                    "name": "baseFormula",
                    "type": "string"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "counts",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { parseChemicalFormula } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst hydrate = parseChemicalFormula('CuSO4·5H2O');\nconst permanganate = parseChemicalFormula('MnO4-');\nconst dichromate = parseChemicalFormula('Cr2O7^2-');\n\nconst rows = Object.entries(hydrate.counts).map(([element, atoms]) => ({ element, atoms }));\nreturn {\n  metrics: [\n    { label: 'CuSO4·5H2O (số O)', value: String(hydrate.counts.O) },\n    { label: 'Điện tích MnO4-', value: String(permanganate.charge) },\n    { label: 'Điện tích Cr2O7^2-', value: String(dichromate.charge) },\n  ],\n  table: toTable(rows, { title: 'Thành phần nguyên tử trong CuSO4·5H2O' }),\n  result: { hydrate, permanganate, dichromate },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-classifychemicalbond",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "classifyChemicalBond",
              "title": "classifyChemicalBond(elementA, elementB, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "classifyChemicalBond"
              },
              "summary": "Dự đoán bản chất liên kết (ion, cộng hóa trị phân cực/không cực theo Δχ, % đặc tính ion, chiều phân cực).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function classifyChemicalBond(elementA: number | string, elementB: number | string, options?: { isCoordinate?: boolean }): ChemicalBondAnalysis",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { classifyChemicalBond } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst pairs = [\n  classifyChemicalBond('Na', 'Cl'),\n  classifyChemicalBond('H', 'Cl'),\n  classifyChemicalBond('C', 'H'),\n  classifyChemicalBond('N', 'H', { isCoordinate: true }),\n];\nconst rows = pairs.map((b) => ({\n  bond: `${b.elementA}-${b.elementB}`,\n  deltaChi: b.deltaChi,\n  type: b.classification,\n  ionicPct: b.ionicCharacterPercent,\n  negativeEnd: b.partialNegative ?? '-',\n}));\n\nreturn {\n  metrics: [\n    { label: 'Na–Cl (Δχ)', value: `${pairs[0].deltaChi} (${pairs[0].classification})` },\n    { label: 'H–Cl (Δχ)', value: `${pairs[1].deltaChi} (${pairs[1].classification})` },\n    { label: 'C–H (Δχ)', value: `${pairs[2].deltaChi} (${pairs[2].classification})` },\n  ],\n  table: toTable(rows, { title: 'Phân loại liên kết theo hiệu độ âm điện Δχ' }),\n  result: pairs,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-analyzelewisandvsepr",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "analyzeLewisAndVsepr",
              "title": "analyzeLewisAndVsepr(formula)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "analyze",
                "targetObject": "LewisAndVsepr"
              },
              "summary": "Phân tích công thức Lewis, quy tắc octet, lai hóa (sp, sp², sp³...) và hình học phân tử theo VSEPR.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function analyzeLewisAndVsepr(formula: string): LewisVseprResult",
                "parameters": [],
                "returnType": "LewisVseprResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LewisVseprResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'lewis-vsepr'"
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
                    "name": "surroundingAtoms",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "totalValenceElectrons",
                    "type": "number"
                  },
                  {
                    "name": "bondingPairs",
                    "type": "number"
                  },
                  {
                    "name": "lonePairsOnCentral",
                    "type": "number"
                  },
                  {
                    "name": "stericNumber",
                    "type": "number"
                  },
                  {
                    "name": "axNotation",
                    "type": "string"
                  },
                  {
                    "name": "hybridization",
                    "type": "HybridizationType"
                  },
                  {
                    "name": "electronGeometry",
                    "type": "VseprGeometry"
                  },
                  {
                    "name": "molecularGeometry",
                    "type": "VseprGeometry"
                  },
                  {
                    "name": "idealBondAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "followsOctet",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeLewisAndVsepr } from 'fastgeneralchemistry';\nimport { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\n\nconst nh3 = analyzeLewisAndVsepr('NH3');\nconst scene = buildMoleculeGeometryScene('NH3');\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Ký hiệu VSEPR', value: nh3.axNotation },\n    { label: 'Hình học phân tử', value: nh3.molecularGeometry },\n    { label: 'Lai hóa', value: nh3.hybridization },\n    { label: 'Góc liên kết', value: `${nh3.idealBondAngleDeg}°` },\n  ],\n  result: nh3,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LewisVseprResult (metrics) bất biến."
            },
            {
              "id": "fastgeneralchemistry-analyzeintermolecularforces",
              "groupId": "fastgeneralchemistry-gchem-atomic",
              "name": "analyzeIntermolecularForces",
              "title": "analyzeIntermolecularForces(formulas)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "analyze",
                "targetObject": "IntermolecularForces"
              },
              "summary": "Phân tích liên kết hydrogen (liên/nội phân tử) và tương tác van der Waals; xếp thứ tự nhiệt độ sôi & độ tan.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function analyzeIntermolecularForces(formulas: readonly string[]): IntermolecularAnalysisResult",
                "parameters": [],
                "returnType": "IntermolecularAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IntermolecularAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'intermolecular-analysis'"
                  },
                  {
                    "name": "entries",
                    "type": "readonly IntermolecularForceEntry[]"
                  },
                  {
                    "name": "boilingPointOrderAscending",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "explanation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeIntermolecularForces } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst res = analyzeIntermolecularForces(['CH4', 'H2S', 'NH3', 'HF', 'H2O']);\nconst rows = res.entries.map((e) => ({\n  formula: e.formula,\n  M: e.molarMass,\n  hBond: e.hasIntermolecularHBond ? 'Có' : 'Không',\n  force: e.dominantForce,\n  bpC: e.estimatedBoilingPointC,\n  solubility: e.waterSolubility,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Thứ tự t°_s tăng dần', value: res.boilingPointOrderAscending.join(' < ') },\n  ],\n  table: toTable(rows, { title: 'So sánh liên kết Hydrogen & Van der Waals' }),\n  result: res,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        },
        {
          "id": "fastgeneralchemistry-gchem-thermo",
          "name": "Oxi hóa–Khử & Nhiệt hóa học",
          "description": "Cân bằng phản ứng oxi hóa–khử, enthalpy, entropy và năng lượng tự do Gibbs.",
          "items": [
            {
              "id": "fastgeneralchemistry-createchemicalequation",
              "groupId": "fastgeneralchemistry-gchem-thermo",
              "name": "createChemicalEquation",
              "title": "createChemicalEquation(id, spec)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "create",
                "targetObject": "ChemicalEquation"
              },
              "summary": "Khởi tạo thực thể phương trình hóa học bất biến và tự động kiểm định bảo toàn nguyên tử + điện tích.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createChemicalEquation(id: Identifier, spec: { reactants, products, reversible? }): ChemicalEquationEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createChemicalEquation } from 'fastgeneralchemistry';\n\nconst haber = createChemicalEquation('eq_haber', {\n  reactants: [\n    { formula: 'N2', coefficient: 1, state: 'g' },\n    { formula: 'H2', coefficient: 3, state: 'g' },\n  ],\n  products: [{ formula: 'NH3', coefficient: 2, state: 'g' }],\n  reversible: true,\n});\n\nreturn {\n  metrics: [\n    { label: 'Phương trình', value: haber.display },\n    { label: 'Đã cân bằng', value: String(haber.balanced) },\n    { label: 'Thuận nghịch', value: String(haber.reversible) },\n  ],\n  result: haber,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "fastgeneralchemistry-computeoxidationstates",
              "groupId": "fastgeneralchemistry-gchem-thermo",
              "name": "computeOxidationStates",
              "title": "computeOxidationStates(formula, overrideCharge?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "OxidationStates"
              },
              "summary": "Xác định chính xác số oxi hóa của từng nguyên tố trong hợp chất, ion đa nguyên tử và trường hợp đặc biệt (H2O2, FeS2, Fe3O4).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function computeOxidationStates(formula: string, overrideCharge?: number): OxidationStateResult",
                "parameters": [],
                "returnType": "OxidationStateResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "OxidationStateResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'oxidation-states'"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "totalCharge",
                    "type": "number"
                  },
                  {
                    "name": "states",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "exactStates",
                    "type": "Readonly<Record<string, BigRat>>"
                  },
                  {
                    "name": "breakdown",
                    "type": "readonly {"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  },
                  {
                    "name": "oxidationState",
                    "type": "number"
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeOxidationStates } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst samples = ['KMnO4', 'K2Cr2O7', 'NH4NO3', 'FeS2', 'Fe3O4'].map((f) => computeOxidationStates(f));\nconst rows = samples.flatMap((s) =>\n  s.breakdown.map((b) => ({\n    formula: s.formula,\n    element: b.symbol,\n    atoms: b.count,\n    oxidationState: b.display,\n  })),\n);\n\nreturn {\n  metrics: [\n    { label: 'Mn trong KMnO4', value: '+7' },\n    { label: 'Cr trong K2Cr2O7', value: '+6' },\n    { label: 'Fe trong Fe3O4', value: '+8/3 (≈ 2.67)' },\n  ],\n  table: toTable(rows, { title: 'Bảng số oxi hóa các hợp chất điển hình' }),\n  result: samples,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-balanceredoxequation",
              "groupId": "fastgeneralchemistry-gchem-thermo",
              "name": "balanceRedoxEquation",
              "title": "balanceRedoxEquation(equation, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "balanceRedoxEquation"
              },
              "summary": "Cân bằng tự động phương trình oxi hóa–khử (môi trường trung tính, acid, base và phản ứng tự oxi hóa–khử) bằng khử Gauss hữu tỷ & thăng bằng electron.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function balanceRedoxEquation(equation: string, options?: { medium?: \"neutral\" | \"acidic\" | \"basic\" }): BalancedRedoxResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { balanceRedoxEquation } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst r1 = balanceRedoxEquation('Cu + HNO3 -> Cu(NO3)2 + NO + H2O');\nconst r2 = balanceRedoxEquation('MnO4- + Fe2+ -> Mn2+ + Fe3+', { medium: 'acidic' });\nconst r3 = balanceRedoxEquation('Cl2 + NaOH -> NaCl + NaClO + H2O');\n\nconst rows = [r1, r2, r3].map((r) => ({\n  balanced: r.balancedEquation,\n  reductant: r.reducingAgent ?? '-',\n  oxidant: r.oxidizingAgent ?? '-',\n  electrons: r.totalElectronsTransferred,\n  disprop: r.isDisproportionation ? 'Tự oxh–khử' : 'Thường',\n}));\n\nreturn {\n  metrics: [\n    { label: 'Cu + HNO3', value: r1.balancedEquation },\n    { label: 'Ion môi trường acid', value: r2.balancedEquation },\n    { label: 'Tự oxi hóa–khử', value: r3.balancedEquation },\n  ],\n  table: toTable(rows, { title: 'Kết quả cân bằng oxi hóa–khử tự động' }),\n  result: { r1, r2, r3 },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-createreactionthermodynamics",
              "groupId": "fastgeneralchemistry-gchem-thermo",
              "name": "createReactionThermodynamics",
              "title": "createReactionThermodynamics(id, spec)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "create",
                "targetObject": "ReactionThermodynamics"
              },
              "summary": "Khởi tạo thực thể nhiệt động lực học phản ứng bất biến (ΔrH°₂₉₈, Ea, Ea xúc tác, phân loại tỏa/thu nhiệt).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createReactionThermodynamics(id: Identifier, spec: { equation, deltaH298Kj, activationEnergyKj?, catalyzedEaKj? }): ReactionThermodynamicsEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createReactionThermodynamics } from 'fastgeneralchemistry';\nimport { buildEnergyProfileScene } from 'fastgeneralchemistry/ir';\n\nconst rxn = createReactionThermodynamics('thermo_haber', {\n  equation: 'N2(g) + 3H2(g) ⇌ 2NH3(g)',\n  deltaH298Kj: -91.8,\n  activationEnergyKj: 230,\n  catalyzedEaKj: 95,\n});\nconst scene = buildEnergyProfileScene({\n  title: rxn.equation,\n  deltaHKj: rxn.deltaH298Kj,\n  eaUncatalyzedKj: rxn.activationEnergyKj,\n  eaCatalyzedKj: rxn.catalyzedEaKj,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'ΔrH°₂₉₈', value: String(rxn.deltaH298Kj), unit: 'kJ' },\n    { label: 'Loại phản ứng', value: rxn.reactionType },\n    { label: 'Ea (không xt)', value: String(rxn.activationEnergyKj), unit: 'kJ/mol' },\n    { label: 'Ea (có xúc tác Fe)', value: String(rxn.catalyzedEaKj), unit: 'kJ/mol' },\n  ],\n  result: rxn,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "fastgeneralchemistry-computereactionenthalpy",
              "groupId": "fastgeneralchemistry-gchem-thermo",
              "name": "computeReactionEnthalpy",
              "title": "computeReactionEnthalpy(input)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "ReactionEnthalpy"
              },
              "summary": "Tính biến thiên enthalpy chuẩn ΔrH°₂₉₈ theo 3 phương pháp: nhiệt tạo thành ΔfH°₂₉₈, năng lượng liên kết Eb và định luật Hess.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function computeReactionEnthalpy(input: EnthalpyInput): EnthalpyReactionResult",
                "parameters": [],
                "returnType": "EnthalpyReactionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EnthalpyReactionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'reaction-enthalpy'"
                  },
                  {
                    "name": "method",
                    "type": "'formation' | 'bond-energy' | 'hess'"
                  },
                  {
                    "name": "deltaH298Kj",
                    "type": "number"
                  },
                  {
                    "name": "reactionType",
                    "type": "'exothermic' | 'endothermic' | 'thermoneutral'"
                  },
                  {
                    "name": "molesReacted",
                    "type": "number"
                  },
                  {
                    "name": "heatTransferredKj",
                    "type": "number"
                  },
                  {
                    "name": "formulaDisplay",
                    "type": "string"
                  },
                  {
                    "name": "steps",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeReactionEnthalpy } from 'fastgeneralchemistry';\nimport { buildEnergyProfileScene } from 'fastgeneralchemistry/ir';\n\nconst combustion = computeReactionEnthalpy({\n  method: 'formation',\n  reactants: [\n    { species: 'CH4(g)', coefficient: 1 },\n    { species: 'O2(g)', coefficient: 2 },\n  ],\n  products: [\n    { species: 'CO2(g)', coefficient: 1 },\n    { species: 'H2O(l)', coefficient: 2 },\n  ],\n  molesReacted: 0.5,\n});\n\nconst scene = buildEnergyProfileScene({\n  title: 'Đốt cháy methane: CH4 + 2O2 → CO2 + 2H2O',\n  reactantsLabel: 'CH4 + 2O2',\n  productsLabel: 'CO2 + 2H2O',\n  deltaHKj: combustion.deltaH298Kj,\n  eaUncatalyzedKj: 150,\n  eaCatalyzedKj: 85,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'ΔrH°₂₉₈', value: String(combustion.deltaH298Kj), unit: 'kJ' },\n    { label: 'Loại phản ứng', value: combustion.reactionType },\n    { label: 'Nhiệt lượng (0.5 mol)', value: String(combustion.heatTransferredKj), unit: 'kJ' },\n  ],\n  result: combustion,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnthalpyReactionResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastgeneralchemistry-gchem-kinetics",
          "name": "Động hóa học, Cân bằng & pH",
          "description": "Tốc độ phản ứng, hằng số cân bằng Kc/Kp, điện li và tính pH dung dịch.",
          "items": [
            {
              "id": "fastgeneralchemistry-computereactionrate",
              "groupId": "fastgeneralchemistry-gchem-kinetics",
              "name": "computeReactionRate",
              "title": "computeReactionRate(input)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "ReactionRate"
              },
              "summary": "Tính tốc độ trung bình, định luật tác dụng khối lượng v = k·C_A^a·C_B^b, quy tắc Van’t Hoff (γ) và phương trình Arrhenius (Ea).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function computeReactionRate(input: ReactionRateInput): ReactionRateResult",
                "parameters": [],
                "returnType": "ReactionRateResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ReactionRateResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'reaction-rate'"
                  },
                  {
                    "name": "mode",
                    "type": "'average' | 'rate-law' | 'vant-hoff' | 'arrhenius'"
                  },
                  {
                    "name": "rate",
                    "type": "MathValue"
                  },
                  {
                    "name": "rateRatio",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "rateConstant",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "orderTotal",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "factorNotes",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeReactionRate } from 'fastgeneralchemistry';\n\nconst law = computeReactionRate({\n  mode: 'rate-law',\n  rateConstantK: 0.25,\n  reactants: [\n    { name: 'NO', concentrationM: 0.4, order: 2 },\n    { name: 'O2', concentrationM: 0.5, order: 1 },\n  ],\n});\nconst vantHoff = computeReactionRate({ mode: 'vant-hoff', rateAtT1: 0.02, gamma: 2.5, t1C: 20, t2C: 50 });\nconst arrhenius = computeReactionRate({ mode: 'arrhenius', activationEnergyKj: 60, temperature1K: 300, temperature2K: 320, k1: 0.1 });\n\nreturn {\n  metrics: [\n    { label: 'Tốc độ tức thời v', value: law.rate.display },\n    { label: 'Van’t Hoff (20→50°C)', value: vantHoff.rate.display },\n    { label: 'Arrhenius k₂/k₁', value: String(arrhenius.rateRatio) },\n  ],\n  result: { law, vantHoff, arrhenius },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionRateResult (metrics) bất biến."
            },
            {
              "id": "fastgeneralchemistry-computechemicalequilibrium",
              "groupId": "fastgeneralchemistry-gchem-kinetics",
              "name": "computeChemicalEquilibrium",
              "title": "computeChemicalEquilibrium(input)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "ChemicalEquilibrium"
              },
              "summary": "Tính hằng số cân bằng Kc, Kp, thương số Q, chiều phản ứng và giải chính xác bảng ICE tìm nồng độ cân bằng & hiệu suất.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function computeChemicalEquilibrium(input: ChemicalEquilibriumInput): ChemicalEquilibriumResult",
                "parameters": [],
                "returnType": "ChemicalEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ChemicalEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'chemical-equilibrium'"
                  },
                  {
                    "name": "kc",
                    "type": "number"
                  },
                  {
                    "name": "kp",
                    "type": "number"
                  },
                  {
                    "name": "deltaN",
                    "type": "number"
                  },
                  {
                    "name": "reactionQuotientQ",
                    "type": "number"
                  },
                  {
                    "name": "direction",
                    "type": "'forward' | 'reverse' | 'at-equilibrium'"
                  },
                  {
                    "name": "extentX",
                    "type": "number"
                  },
                  {
                    "name": "yieldPercent",
                    "type": "number"
                  },
                  {
                    "name": "iceTable",
                    "type": "readonly IceRow[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeChemicalEquilibrium } from 'fastgeneralchemistry';\nimport { buildKineticsEquilibriumScene } from 'fastgeneralchemistry/ir';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst eq = computeChemicalEquilibrium({\n  reactants: [\n    { species: 'H2', coefficient: 1, initialM: 1.0 },\n    { species: 'I2', coefficient: 1, initialM: 1.0 },\n  ],\n  products: [{ species: 'HI', coefficient: 2, initialM: 0 }],\n  kc: 64,\n  temperatureK: 700,\n});\n\nconst scene = buildKineticsEquilibriumScene({\n  reactantLabel: 'H2 / I2',\n  productLabel: 'HI',\n  initialReactantM: 1.0,\n  equilibriumReactantM: eq.iceTable[0].equilibrium,\n  equilibriumProductM: eq.iceTable[2].equilibrium,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Chiều diễn biến', value: eq.direction },\n    { label: 'Mức độ phản ứng x', value: String(eq.extentX), unit: 'M' },\n    { label: 'Hiệu suất H', value: String(eq.yieldPercent), unit: '%' },\n    { label: 'Kp (bar)', value: String(eq.kp) },\n  ],\n  table: toTable(eq.iceTable, { title: 'Bảng ICE (Ban đầu – Phản ứng – Cân bằng)' }),\n  result: eq,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-predictlechateliershift",
              "groupId": "fastgeneralchemistry-gchem-kinetics",
              "name": "predictLeChatelierShift",
              "title": "predictLeChatelierShift(spec)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "predictLeChatelierShift"
              },
              "summary": "Dự đoán chiều chuyển dịch cân bằng hóa học và sự thay đổi hằng số K theo nguyên lý Le Chatelier.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function predictLeChatelierShift(spec: { deltaHKj, deltaNGas, disturbance }): LeChatelierResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { predictLeChatelierShift } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst cases = ['increase-pressure', 'increase-temperature', 'decrease-temperature', 'add-catalyst'].map((d) =>\n  predictLeChatelierShift({ deltaHKj: -92, deltaNGas: -2, disturbance: d }),\n);\n\nreturn {\n  metrics: [\n    { label: 'Tăng áp suất (Haber)', value: cases[0].shift },\n    { label: 'Tăng nhiệt độ', value: cases[1].shift },\n    { label: 'Thêm xúc tác Fe', value: cases[3].shift },\n  ],\n  table: toTable(cases, { title: 'Nguyên lý Le Chatelier cho tổng hợp NH3 (ΔrH = -92 kJ, Δn = -2)' }),\n  result: cases,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-createaqueoussolution",
              "groupId": "fastgeneralchemistry-gchem-kinetics",
              "name": "createAqueousSolution",
              "title": "createAqueousSolution(id, spec)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "create",
                "targetObject": "AqueousSolution"
              },
              "summary": "Khởi tạo thực thể dung dịch nước bất biến (acid/base mạnh-yếu, dung dịch đệm, nồng độ mol, thể tích, Ka/Kb).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createAqueousSolution(id: Identifier, spec: { soluteFormula, soluteKind, molarity, volumeL?, ka?, kb? }): AqueousSolutionEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createAqueousSolution, computeAqueousPh } from 'fastgeneralchemistry';\n\nconst sol = createAqueousSolution('sol_acetic', {\n  soluteFormula: 'CH3COOH',\n  soluteKind: 'weak-acid',\n  molarity: 0.1,\n  volumeL: 0.25,\n  ka: 1.75e-5,\n});\nconst ph = computeAqueousPh({ mode: 'weak-acid', concentrationM: sol.molarity, ka: sol.ka });\n\nreturn {\n  metrics: [\n    { label: 'Chất tan', value: sol.soluteFormula },\n    { label: 'Nồng độ C_M', value: String(sol.molarity), unit: 'M' },\n    { label: 'pH tính được', value: String(ph.pH) },\n    { label: 'Độ điện li α', value: String(ph.ionizationPercent), unit: '%' },\n  ],\n  result: { sol, ph },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "fastgeneralchemistry-computeaqueousph",
              "groupId": "fastgeneralchemistry-gchem-kinetics",
              "name": "computeAqueousPh",
              "title": "computeAqueousPh(input)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "AqueousPh"
              },
              "summary": "Tính chính xác pH, pOH, [H⁺], [OH⁻] cho acid/base mạnh, acid/base yếu (Ka/Kb), trộn dung dịch và dung dịch đệm (Henderson–Hasselbalch).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function computeAqueousPh(input: AqueousPhInput): AqueousPhResult",
                "parameters": [],
                "returnType": "AqueousPhResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AqueousPhResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'aqueous-ph'"
                  },
                  {
                    "name": "pH",
                    "type": "number"
                  },
                  {
                    "name": "pOH",
                    "type": "number"
                  },
                  {
                    "name": "hPlusM",
                    "type": "number"
                  },
                  {
                    "name": "ohMinusM",
                    "type": "number"
                  },
                  {
                    "name": "regime",
                    "type": "'acidic' | 'neutral' | 'basic'"
                  },
                  {
                    "name": "ionizationPercent",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "bufferNote",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "methodUsed",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeAqueousPh } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst strong = computeAqueousPh({ mode: 'strong-acid', concentrationM: 0.01 });\nconst weak = computeAqueousPh({ mode: 'weak-acid', concentrationM: 0.1, formula: 'CH3COOH' });\nconst buf = computeAqueousPh({ mode: 'buffer', acidMolarity: 0.15, conjugateBaseMolarity: 0.25, formula: 'CH3COOH' });\nconst mix = computeAqueousPh({ mode: 'mix-strong', acidConcentrationM: 0.1, acidVolumeL: 0.1, baseConcentrationM: 0.15, baseVolumeL: 0.1 });\n\nconst rows = [\n  { sample: 'HCl 0.01 M', pH: strong.pH, pOH: strong.pOH, regime: strong.regime },\n  { sample: 'CH3COOH 0.1 M', pH: weak.pH, pOH: weak.pOH, regime: weak.regime },\n  { sample: 'Đệm CH3COOH/CH3COO⁻', pH: buf.pH, pOH: buf.pOH, regime: buf.regime },\n  { sample: 'Trộn HCl + NaOH dư', pH: mix.pH, pOH: mix.pOH, regime: mix.regime },\n];\n\nreturn {\n  metrics: [\n    { label: 'pH HCl 0.01 M', value: String(strong.pH) },\n    { label: 'pH CH3COOH 0.1 M', value: String(weak.pH) },\n    { label: 'pH Dung dịch đệm', value: String(buf.pH) },\n    { label: 'pH Hỗn hợp trộn', value: String(mix.pH) },\n  ],\n  table: toTable(rows, { title: 'Kết quả tính pH các hệ dung dịch nước (25°C)' }),\n  result: { strong, weak, buf, mix },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-computetitrationcurve",
              "groupId": "fastgeneralchemistry-gchem-kinetics",
              "name": "computeTitrationCurve",
              "title": "computeTitrationCurve(spec)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "TitrationCurve"
              },
              "summary": "Tính toán toàn bộ đường cong chuẩn độ acid mạnh/yếu bằng base mạnh, xác định điểm tương đương, điểm nửa tương đương (pH = pKa) và chất chỉ thị phù hợp.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function computeTitrationCurve(spec: { analyteFormula, analyteKind, analyteMolarity, analyteVolumeMl, titrantMolarity }): TitrationCurveResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeTitrationCurve } from 'fastgeneralchemistry';\nimport { buildTitrationCurveScene } from 'fastgeneralchemistry/ir';\n\nconst spec = {\n  analyteFormula: 'CH3COOH',\n  analyteKind: 'weak-acid',\n  analyteMolarity: 0.1,\n  analyteVolumeMl: 25,\n  titrantMolarity: 0.1,\n};\nconst curve = computeTitrationCurve(spec);\nconst scene = buildTitrationCurveScene(spec);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'V tương đương', value: String(curve.equivalenceVolumeMl), unit: 'mL' },\n    { label: 'pH điểm tương đương', value: String(curve.equivalencePh) },\n    { label: 'pH tại V/2 (= pKa)', value: String(curve.halfEquivalencePh) },\n    { label: 'Chỉ thị đề xuất', value: curve.recommendedIndicator },\n  ],\n  result: curve,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastgeneralchemistry-gchem-electrochem",
          "name": "Điện hóa học",
          "description": "Pin điện hóa, thế điện cực chuẩn và điện phân.",
          "items": [
            {
              "id": "fastgeneralchemistry-createelectrochemicalcell",
              "groupId": "fastgeneralchemistry-gchem-electrochem",
              "name": "createElectrochemicalCell",
              "title": "createElectrochemicalCell(id, spec)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "create",
                "targetObject": "ElectrochemicalCell"
              },
              "summary": "Khởi tạo thực thể Pin Galvani bất biến, tự động phân cực Anot (-) / Catot (+) theo thế điện cực chuẩn E°.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createElectrochemicalCell(id: Identifier, spec: { leftCouple, rightCouple, temperatureK? }): ElectrochemicalCellEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createElectrochemicalCell, computeGalvaniCell } from 'fastgeneralchemistry';\nimport { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\n\nconst cell = createElectrochemicalCell('cell_daniell', {\n  leftCouple: { couple: 'Zn2+/Zn', concentrationM: 0.1 },\n  rightCouple: { couple: 'Cu2+/Cu', concentrationM: 1.0 },\n});\nconst calc = computeGalvaniCell(cell);\nconst scene = buildGalvaniCellScene({\n  anodeCouple: cell.anode.couple,\n  cathodeCouple: cell.cathode.couple,\n  anodeConcentrationM: cell.anode.concentrationM,\n  cathodeConcentrationM: cell.cathode.concentrationM,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Sơ đồ pin', value: cell.cellNotation },\n    { label: 'E°_pin', value: calc.e0CellVolt.toFixed(2), unit: 'V' },\n    { label: 'E_pin (Nernst)', value: calc.eCellVolt.toFixed(4), unit: 'V' },\n  ],\n  result: { cell, calc },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "fastgeneralchemistry-computegalvanicell",
              "groupId": "fastgeneralchemistry-gchem-electrochem",
              "name": "computeGalvaniCell",
              "title": "computeGalvaniCell(input)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "GalvaniCell"
              },
              "summary": "Tính sức điện động chuẩn E°_pin, phương trình Nernst ở 298 K và cung cấp thông số 4 hệ pin–ắc quy chuẩn (Zn–Cu, H₂–O₂, ắc quy chì, Li-ion).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function computeGalvaniCell(input: ElectrochemicalCellEntity | { preset } | { anodeCouple, cathodeCouple, ... }): GalvaniCellResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeGalvaniCell } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst presets = ['zn-cu', 'fuel-cell-h2-o2', 'lead-acid', 'li-ion'].map((p) => computeGalvaniCell({ preset: p }));\nconst rows = presets.map((c) => ({\n  name: c.presetName,\n  e0Volt: c.e0CellVolt,\n  electrons: c.electrons,\n  overall: c.overallReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Pin Zn–Cu', value: `${presets[0].e0CellVolt} V` },\n    { label: 'Pin nhiên liệu H2–O2', value: `${presets[1].e0CellVolt} V` },\n    { label: 'Ắc quy chì', value: `${presets[2].e0CellVolt} V` },\n    { label: 'Pin Li-ion', value: `${presets[3].e0CellVolt} V` },\n  ],\n  table: toTable(rows, { title: 'So sánh 4 nguồn điện hóa học tiêu biểu' }),\n  result: presets,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-predictredoxspontaneity",
              "groupId": "fastgeneralchemistry-gchem-electrochem",
              "name": "predictRedoxSpontaneity",
              "title": "predictRedoxSpontaneity(oxidizingCouple, reducingCouple)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "predictRedoxSpontaneity"
              },
              "summary": "Dự đoán chiều tự diễn biến của phản ứng oxi hóa–khử dựa trên dãy điện hóa chuẩn E°, tính ΔG° = −nFE° và hằng số K.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function predictRedoxSpontaneity(oxidizingCoupleKey: string, reducingCoupleKey: string): RedoxSpontaneityResult",
                "parameters": [],
                "returnType": "RedoxSpontaneityResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RedoxSpontaneityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'redox-spontaneity'"
                  },
                  {
                    "name": "oxidizingCouple",
                    "type": "string"
                  },
                  {
                    "name": "reducingCouple",
                    "type": "string"
                  },
                  {
                    "name": "e0CellVolt",
                    "type": "number"
                  },
                  {
                    "name": "deltaG0Kj",
                    "type": "number"
                  },
                  {
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumConstantK",
                    "type": "number"
                  },
                  {
                    "name": "spontaneous",
                    "type": "boolean"
                  },
                  {
                    "name": "reactionDisplay",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { predictRedoxSpontaneity } from 'fastgeneralchemistry';\n\nconst rxn = predictRedoxSpontaneity('Fe3+/Fe2+', 'Cu2+/Cu');\nreturn {\n  metrics: [\n    { label: 'Tự diễn biến', value: String(rxn.spontaneous) },\n    { label: 'E°_phản ứng', value: rxn.e0CellVolt.toFixed(2), unit: 'V' },\n    { label: 'ΔG°₂₉₈', value: rxn.deltaG0Kj.toFixed(2), unit: 'kJ' },\n    { label: 'Phản ứng', value: rxn.reactionDisplay },\n  ],\n  result: rxn,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RedoxSpontaneityResult (metrics) bất biến."
            },
            {
              "id": "fastgeneralchemistry-createelectrolyticcell",
              "groupId": "fastgeneralchemistry-gchem-electrochem",
              "name": "createElectrolyticCell",
              "title": "createElectrolyticCell(id, spec)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "create",
                "targetObject": "ElectrolyticCell"
              },
              "summary": "Khởi tạo thực thể bình điện phân bất biến (điện phân nóng chảy / dung dịch, điện cực trơ / dương cực tan).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createElectrolyticCell(id: Identifier, spec: { mode, electrolyte, currentA, timeSeconds, electrodeType? }): ElectrolyticCellEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createElectrolyticCell, computeElectrolysis } from 'fastgeneralchemistry';\nimport { buildElectrolyticCellScene } from 'fastgeneralchemistry/ir';\n\nconst tank = createElectrolyticCell('tank_cuso4', {\n  mode: 'aqueous',\n  electrolyte: 'CuSO4',\n  electrodeType: 'inert',\n  currentA: 5,\n  timeSeconds: 1930,\n  volumeL: 1.0,\n});\nconst res = computeElectrolysis(tank);\nconst scene = buildElectrolyticCellScene(tank);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Kim loại bám catot', value: `${res.metalMassGrams.toFixed(3)} g ${res.metalDepositedFormula}` },\n    { label: 'Khí ở anot (25°C)', value: res.gasAtAnode ? `${res.gasAtAnode.volumeL25C.toFixed(3)} L ${res.gasAtAnode.formula}` : 'Không' },\n    { label: 'pH sau điện phân', value: String(res.finalPh) },\n  ],\n  result: { tank, res },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "fastgeneralchemistry-computeelectrolysis",
              "groupId": "fastgeneralchemistry-gchem-electrochem",
              "name": "computeElectrolysis",
              "title": "computeElectrolysis(input)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "Electrolysis"
              },
              "summary": "Phân tích thứ tự điện phân (nóng chảy & dung dịch, điện cực trơ vs dương cực tan) và áp dụng định luật Faraday tính khối lượng kim loại, thể tích khí và pH.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function computeElectrolysis(input: ElectrolyticCellEntity | { mode, electrolyte, currentA, timeSeconds, electrodeType? }): ElectrolysisResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeElectrolysis } from 'fastgeneralchemistry';\nimport { buildElectrolyticCellScene } from 'fastgeneralchemistry/ir';\n\nconst spec = {\n  mode: 'aqueous',\n  electrolyte: 'NaCl',\n  currentA: 9.6485,\n  timeSeconds: 1000,\n  volumeL: 1.0,\n};\nconst res = computeElectrolysis(spec);\nconst scene = buildElectrolyticCellScene(spec);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số mol e trao đổi', value: res.faradayMolesElectrons.toFixed(4), unit: 'mol' },\n    { label: 'Khí H₂ (catot)', value: `${res.gasAtCathode.volumeL25C.toFixed(3)} L` },\n    { label: 'Khí Cl₂ (anot)', value: `${res.gasAtAnode.volumeL25C.toFixed(3)} L` },\n    { label: 'pH dung dịch NaOH', value: String(res.finalPh) },\n  ],\n  result: res,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastgeneralchemistry-compute-units",
          "name": "Quy đổi Đơn vị & Thang đo",
          "description": "Chuyển đổi đơn vị đo lường vật lý, hóa học và thang nhiệt độ.",
          "items": [
            {
              "id": "fastgeneralchemistry-convertunit",
              "groupId": "fastgeneralchemistry-compute-units",
              "name": "convertUnit",
              "title": "convertUnit(value, from, to, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "convert",
                "targetObject": "Unit"
              },
              "summary": "Quy đổi đơn vị hóa học chuẩn: mol ↔ g, atm ↔ bar ↔ Pa, kJ ↔ kcal, °C ↔ K, L ↔ mL ↔ m³.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function convertUnit(value: number, from: UnitKind, to: UnitKind, options?: { molarMass?: number }): UnitConversionResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertUnit } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst c1 = convertUnit(25, 'C', 'K');\nconst c2 = convertUnit(1, 'atm', 'bar');\nconst c3 = convertUnit(100, 'kJ', 'kcal');\nconst c4 = convertUnit(9.8, 'g', 'mol', { molarMass: 98.079 });\n\nconst rows = [c1, c2, c3, c4].map((c) => ({ from: c.from, input: c.input, to: c.to, value: c.value }));\nreturn {\n  metrics: [\n    { label: '25 °C → K', value: String(c1.value), unit: 'K' },\n    { label: '1 atm → bar', value: String(c2.value), unit: 'bar' },\n    { label: '100 kJ → kcal', value: String(c3.value), unit: 'kcal' },\n    { label: '9.8 g H2SO4', value: c4.value.toFixed(4), unit: 'mol' },\n  ],\n  table: toTable(rows, { title: 'Bảng kết quả quy đổi đơn vị' }),\n  result: [c1, c2, c3, c4],\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        }
      ]
    },
    {
      "id": "fastgeneralchemistry-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastgeneralchemistry-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastgeneralchemistry-axeslayer",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "axesLayer",
              "title": "Bộ hàm tiện ích SceneIR bắt buộc",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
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
              "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-legendlayer",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "legendLayer",
              "title": "Bộ hàm tiện ích SceneIR bắt buộc",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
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
              "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-createscenebuilder",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder(options) & buildScene(layers, options)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Bộ dựng SceneIR bất biến theo phong cách fluent với hệ trục tọa độ, lưới, layers tách bước và nhãn KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder",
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
                    "type": "'arc'"
                  },
                  {
                    "name": "kind",
                    "type": "'text'"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createSceneBuilder } from 'fastgeneralchemistry/ir';\n\nconst pts = Array.from({ length: 41 }, (_, i) => {\n  const t = i * 0.5;\n  return [t, Number((1.0 * Math.exp(-0.18 * t)).toFixed(4))];\n});\n\nconst scene = createSceneBuilder({ width: 580, height: 320, theme: 'sgk-vietnam', showAxes: true, grid: true })\n  .setViewport({ x: [0, 20], y: [0, 1.1] })\n  .addPolyline({ id: 'decay_curve', points: pts, stroke: '#0369A1', width: 2.6 })\n  .addText({ id: 'lbl_rate', at: [8, 0.72], text: 'Phản ứng bậc 1: [A] = [A]₀·e^(-kt)', latex: '[A]_t = [A]_0 e^{-kt}', color: '#C2410C', fontWeight: 'bold' })\n  .build();\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số lớp (layers)', value: String(scene.layers.length) },\n    { label: 'Số nhãn KaTeX', value: String(scene.latexLabels.length) },\n  ],\n  result: { version: scene.version, layers: scene.layers.map((l) => l.id) },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-buildscene",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "buildScene",
              "title": "createSceneBuilder(options) & buildScene(layers, options)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Bộ dựng SceneIR bất biến theo phong cách fluent với hệ trục tọa độ, lưới, layers tách bước và nhãn KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder",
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
              "exampleCode": "import { createSceneBuilder } from 'fastgeneralchemistry/ir';\n\nconst pts = Array.from({ length: 41 }, (_, i) => {\n  const t = i * 0.5;\n  return [t, Number((1.0 * Math.exp(-0.18 * t)).toFixed(4))];\n});\n\nconst scene = createSceneBuilder({ width: 580, height: 320, theme: 'sgk-vietnam', showAxes: true, grid: true })\n  .setViewport({ x: [0, 20], y: [0, 1.1] })\n  .addPolyline({ id: 'decay_curve', points: pts, stroke: '#0369A1', width: 2.6 })\n  .addText({ id: 'lbl_rate', at: [8, 0.72], text: 'Phản ứng bậc 1: [A] = [A]₀·e^(-kt)', latex: '[A]_t = [A]_0 e^{-kt}', color: '#C2410C', fontWeight: 'bold' })\n  .build();\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số lớp (layers)', value: String(scene.layers.length) },\n    { label: 'Số nhãn KaTeX', value: String(scene.latexLabels.length) },\n  ],\n  result: { version: scene.version, layers: scene.layers.map((l) => l.id) },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-buildbohratomscene",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "buildBohrAtomScene",
              "title": "buildBohrAtomScene(element, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "BohrAtomScene"
              },
              "summary": "Dựng sơ đồ lớp vỏ nguyên tử Bohr (hạt nhân +Z, các lớp K/L/M/N, electron phân bố đều) tách 4 layers độc lập.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function buildBohrAtomScene(atomicNumberOrSymbol: number | string, options?: { charge?: number; theme?: ThemeId }): SceneIR",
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
              "exampleCode": "import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildBohrAtomScene('Mg', { theme: 'sgk-vietnam' });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Nguyên tố', value: 'Mg (Z = 12)' },\n    { label: 'Số lớp SceneIR', value: String(scene.layers.length) },\n    { label: 'Các lớp', value: scene.layers.map((l) => l.id).join(' → ') },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-buildorbitalboxscene",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "buildOrbitalBoxScene",
              "title": "buildOrbitalBoxScene(element, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "OrbitalBoxScene"
              },
              "summary": "Dựng sơ đồ ô lượng tử (AO) với mũi tên spin lên/xuống tuân thủ nguyên lý Pauli và quy tắc Hund.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function buildOrbitalBoxScene(atomicNumberOrSymbol: number | string, options?: { charge?: number; theme?: ThemeId }): SceneIR",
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
              "exampleCode": "import { buildOrbitalBoxScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildOrbitalBoxScene('O', { theme: 'sgk-vietnam' });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Nguyên tố', value: 'O (Z = 8)' },\n    { label: 'Layers', value: scene.layers.map((l) => l.id).join(', ') },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-buildmoleculegeometryscene",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "buildMoleculeGeometryScene",
              "title": "buildMoleculeGeometryScene(formula, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "MoleculeGeometryScene"
              },
              "summary": "Dựng công thức cấu tạo & hình học phân tử 2D (VSEPR), cặp electron tự do, mũi tên lưỡng cực và liên kết hydrogen (···).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function buildMoleculeGeometryScene(formula: string, options?: { showHydrogenBond?: boolean; theme?: ThemeId }): SceneIR",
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
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildMoleculeGeometryScene('H2O', { showHydrogenBond: true, theme: 'sgk-vietnam' });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Phân tử', value: 'H2O (chữ V, 104.5°)' },\n    { label: 'Liên kết Hydrogen', value: 'Đang hiển thị (δ⁺···δ⁻)' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-buildenergyprofilescene",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "buildEnergyProfileScene",
              "title": "buildEnergyProfileScene(spec, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "EnergyProfileScene"
              },
              "summary": "Dựng giản đồ năng lượng phản ứng hóa học tách lớp (đường không xúc tác Ea, đường có xúc tác Ea’, mũi tên ΔrH°₂₉₈).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function buildEnergyProfileScene(spec: { deltaHKj, eaUncatalyzedKj, eaCatalyzedKj?, title? }, options?): SceneIR",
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
              "exampleCode": "import { buildEnergyProfileScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildEnergyProfileScene(\n  {\n    title: 'Phân hủy H2O2 (tỏa nhiệt, xúc tác MnO2)',\n    reactantsLabel: '2H2O2(aq)',\n    productsLabel: '2H2O(l) + O2(g)',\n    deltaHKj: -196,\n    eaUncatalyzedKj: 75,\n    eaCatalyzedKj: 49,\n  },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'ΔrH°₂₉₈', value: '-196 kJ (Tỏa nhiệt)' },\n    { label: 'Giảm Ea nhờ xúc tác', value: '75 → 49 kJ/mol' },\n  ],\n  result: { layers: scene.layers.map((l) => l.id), latexLabels: scene.latexLabels },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-buildkineticsequilibriumscene",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "buildKineticsEquilibriumScene",
              "title": "buildKineticsEquilibriumScene(spec, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "KineticsEquilibriumScene"
              },
              "summary": "Dựng đồ thị động hóa học nồng độ – thời gian tiến tới trạng thái cân bằng hóa học (v_t = v_n).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function buildKineticsEquilibriumScene(spec: { reactantLabel, productLabel, initialReactantM, equilibriumReactantM, equilibriumProductM }, options?): SceneIR",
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
              "exampleCode": "import { buildKineticsEquilibriumScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildKineticsEquilibriumScene({\n  reactantLabel: 'N2O4',\n  productLabel: 'NO2',\n  initialReactantM: 1.0,\n  equilibriumReactantM: 0.35,\n  equilibriumProductM: 1.3,\n  rateConstant: 0.32,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: '[N2O4] cân bằng', value: '0.35 M' },\n    { label: '[NO2] cân bằng', value: '1.30 M' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label) },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-buildtitrationcurvescene",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "buildTitrationCurveScene",
              "title": "buildTitrationCurveScene(spec, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "TitrationCurveScene"
              },
              "summary": "Dựng đồ thị đường cong chuẩn độ pH theo thể tích dung dịch chuẩn, đánh dấu điểm tương đương, vùng đệm pH = pKa và vùng đổi màu chỉ thị.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function buildTitrationCurveScene(spec, options?): SceneIR",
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
              "exampleCode": "import { buildTitrationCurveScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildTitrationCurveScene(\n  {\n    analyteFormula: 'HCl',\n    analyteKind: 'strong-acid',\n    analyteMolarity: 0.1,\n    analyteVolumeMl: 25,\n    titrantMolarity: 0.1,\n  },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Hệ chuẩn độ', value: '25 mL HCl 0.1 M + NaOH 0.1 M' },\n    { label: 'Điểm tương đương', value: 'V = 25 mL, pH = 7.00' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-buildgalvanicellscene",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "buildGalvaniCellScene",
              "title": "buildGalvaniCellScene(spec?, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "GalvaniCellScene"
              },
              "summary": "Dựng sơ đồ Pin Galvani 2 bán pin tách 4 layers: cốc điện li, điện cực & cầu muối, mạch ngoài vôn kế & dòng e⁻, bán phản ứng.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function buildGalvaniCellScene(spec?: { anodeCouple?, cathodeCouple?, anodeConcentrationM?, cathodeConcentrationM? }, options?): SceneIR",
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
              "exampleCode": "import { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildGalvaniCellScene(\n  { anodeCouple: 'Fe2+/Fe', cathodeCouple: 'Ag+/Ag', anodeConcentrationM: 1.0, cathodeConcentrationM: 1.0 },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Cặp pin', value: 'Fe – Ag' },\n    { label: 'E°_pin', value: '1.24 V' },\n    { label: 'Số lớp trình chiếu', value: String(scene.layers.length) },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-buildelectrolyticcellscene",
              "groupId": "fastgeneralchemistry-graphics-scenes",
              "name": "buildElectrolyticCellScene",
              "title": "buildElectrolyticCellScene(spec, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "scene",
                "targetObject": "ElectrolyticCellScene"
              },
              "summary": "Dựng sơ đồ bình điện phân / mạ điện với nguồn DC, sự di chuyển cation/anion, bọt khí thoát ra và công thức Faraday.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function buildElectrolyticCellScene(spec: { mode, electrolyte, currentA, timeSeconds, electrodeType? }, options?): SceneIR",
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
              "exampleCode": "import { buildElectrolyticCellScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildElectrolyticCellScene(\n  { mode: 'aqueous', electrolyte: 'CuSO4', electrodeType: 'active', currentA: 3.5, timeSeconds: 3600 },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Ứng dụng', value: 'Mạ đồng / Tinh luyện đồng (dương cực tan)' },\n    { label: 'Dòng điện & thời gian', value: '3.5 A trong 3600 s' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            }
          ]
        },
        {
          "id": "fastgeneralchemistry-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastgeneralchemistry-rendercanvas",
              "groupId": "fastgeneralchemistry-graphics-drivers",
              "name": "renderCanvas",
              "title": "CanvasDriver & renderCanvas(scene, ctx, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/canvas",
              "exportSubpaths": [
                "fastgeneralchemistry/canvas"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Driver vẽ trực tiếp SceneIR lên Canvas 2D theo hợp đồng cấu trúc Canvas2DLike (không phụ thuộc DOM toàn cục).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/canvas) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/canvas",
                  "purpose": "Subpath export fastgeneralchemistry/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function renderCanvas(scene: SceneIR, ctx: Canvas2DLike, options?: CanvasRenderOptions): void",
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
              "exampleCode": "import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\nimport { CanvasDriver, renderCanvas } from 'fastgeneralchemistry/canvas';\n\nconst scene = buildBohrAtomScene('Fe', { theme: 'blueprint-cad' });\nconst driver = new CanvasDriver({ pixelRatio: 1 });\n\nlet ops = 0;\nconst counterCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1, font: '', textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, scale() {}, clearRect() { ops++; }, fillRect() { ops++; }, strokeRect() { ops++; },\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, fill() { ops++; }, stroke() { ops++; },\n  setLineDash() {}, fillText() { ops++; },\n};\ndriver.render(scene, counterCtx);\nrenderCanvas(scene, counterCtx);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số lệnh vẽ Canvas', value: String(ops / 2) },\n    { label: 'Theme', value: scene.theme },\n    { label: 'Gợi ý', value: 'Mở tab Canvas để xem kết xuất trực tiếp' },\n  ],\n  result: { drawCallsPerRender: ops / 2, driverKind: driver.kind },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
            },
            {
              "id": "fastgeneralchemistry-canvasdriver",
              "groupId": "fastgeneralchemistry-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver & renderCanvas(scene, ctx, options?)",
              "kind": "class",
              "subpath": "fastgeneralchemistry/canvas",
              "exportSubpaths": [
                "fastgeneralchemistry/canvas"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Driver vẽ trực tiếp SceneIR lên Canvas 2D theo hợp đồng cấu trúc Canvas2DLike (không phụ thuộc DOM toàn cục).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/canvas) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/canvas",
                  "purpose": "Subpath export fastgeneralchemistry/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function renderCanvas(scene: SceneIR, ctx: Canvas2DLike, options?: CanvasRenderOptions): void",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\nimport { CanvasDriver, renderCanvas } from 'fastgeneralchemistry/canvas';\n\nconst scene = buildBohrAtomScene('Fe', { theme: 'blueprint-cad' });\nconst driver = new CanvasDriver({ pixelRatio: 1 });\n\nlet ops = 0;\nconst counterCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1, font: '', textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, scale() {}, clearRect() { ops++; }, fillRect() { ops++; }, strokeRect() { ops++; },\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, fill() { ops++; }, stroke() { ops++; },\n  setLineDash() {}, fillText() { ops++; },\n};\ndriver.render(scene, counterCtx);\nrenderCanvas(scene, counterCtx);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số lệnh vẽ Canvas', value: String(ops / 2) },\n    { label: 'Theme', value: scene.theme },\n    { label: 'Gợi ý', value: 'Mở tab Canvas để xem kết xuất trực tiếp' },\n  ],\n  result: { drawCallsPerRender: ops / 2, driverKind: driver.kind },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
            },
            {
              "id": "fastgeneralchemistry-fitviewport",
              "groupId": "fastgeneralchemistry-graphics-drivers",
              "name": "fitViewport",
              "title": "Bộ hàm tiện ích SceneIR bắt buộc",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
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
              "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-toviewportpoint",
              "groupId": "fastgeneralchemistry-graphics-drivers",
              "name": "toViewportPoint",
              "title": "Bộ hàm tiện ích SceneIR bắt buộc",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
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
              "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-niceticks",
              "groupId": "fastgeneralchemistry-graphics-drivers",
              "name": "niceTicks",
              "title": "Bộ hàm tiện ích SceneIR bắt buộc",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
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
              "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-getscenelatexlabels",
              "groupId": "fastgeneralchemistry-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "Bộ hàm tiện ích SceneIR bắt buộc",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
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
                    "name": "anchor",
                    "type": "'start' | 'middle' | 'end' | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "color",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-hittestscene",
              "groupId": "fastgeneralchemistry-graphics-drivers",
              "name": "hitTestScene",
              "title": "Bộ hàm tiện ích SceneIR bắt buộc",
              "kind": "function",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
                "parameters": [],
                "returnType": "readonly HitTestResult[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly HitTestResult[]",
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
              "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-rendersvg",
              "groupId": "fastgeneralchemistry-graphics-drivers",
              "name": "renderSvg",
              "title": "SvgDriver & renderSvg(scene, options?)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/svg",
              "exportSubpaths": [
                "fastgeneralchemistry/svg"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Driver xuất SceneIR thành chuỗi SVG sạch chuẩn XML (có <g data-layer=\"...\">, không chứa script inline).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/svg) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/svg",
                  "purpose": "Subpath export fastgeneralchemistry/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function renderSvg(scene: SceneIR, options?: SvgRenderOptions): string",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\nimport { SvgDriver, renderSvg } from 'fastgeneralchemistry/svg';\n\nconst scene = buildGalvaniCellScene({ anodeCouple: 'Zn2+/Zn', cathodeCouple: 'Cu2+/Cu' }, { theme: 'cinema-dark' });\nconst driver = new SvgDriver({ responsive: true, title: 'Pin Galvani Zn-Cu' });\nconst svg = driver.render(scene);\nconst rawLen = renderSvg(scene).length;\n\nreturn {\n  scene,\n  svg,\n  metrics: [\n    { label: 'Độ dài chuỗi SVG', value: String(rawLen), unit: 'chars' },\n    { label: 'Chứa data-layer', value: String(svg.includes('data-layer=')) },\n    { label: 'An toàn (không script)', value: String(!svg.includes('<script')) },\n  ],\n  result: { svgLength: svg.length, theme: scene.theme },\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeneralchemistry-svgdriver",
              "groupId": "fastgeneralchemistry-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver & renderSvg(scene, options?)",
              "kind": "class",
              "subpath": "fastgeneralchemistry/svg",
              "exportSubpaths": [
                "fastgeneralchemistry/svg"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Driver xuất SceneIR thành chuỗi SVG sạch chuẩn XML (có <g data-layer=\"...\">, không chứa script inline).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/svg) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/svg",
                  "purpose": "Subpath export fastgeneralchemistry/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function renderSvg(scene: SceneIR, options?: SvgRenderOptions): string",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\nimport { SvgDriver, renderSvg } from 'fastgeneralchemistry/svg';\n\nconst scene = buildGalvaniCellScene({ anodeCouple: 'Zn2+/Zn', cathodeCouple: 'Cu2+/Cu' }, { theme: 'cinema-dark' });\nconst driver = new SvgDriver({ responsive: true, title: 'Pin Galvani Zn-Cu' });\nconst svg = driver.render(scene);\nconst rawLen = renderSvg(scene).length;\n\nreturn {\n  scene,\n  svg,\n  metrics: [\n    { label: 'Độ dài chuỗi SVG', value: String(rawLen), unit: 'chars' },\n    { label: 'Chứa data-layer', value: String(svg.includes('data-layer=')) },\n    { label: 'An toàn (không script)', value: String(!svg.includes('<script')) },\n  ],\n  result: { svgLength: svg.length, theme: scene.theme },\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "fastgeneralchemistry-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastgeneralchemistry-encodejson",
              "groupId": "fastgeneralchemistry-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson(target, pretty?) & decodeJson(json)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/serialization",
              "exportSubpaths": [
                "fastgeneralchemistry/serialization"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Tuần tự hóa dữ liệu kèm phong bì chuẩn schemaVersion 2.0, tự bảo toàn kiểu BigInt (BigRat) và số đặc biệt NaN/Infinity.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/serialization) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/serialization",
                  "purpose": "Subpath export fastgeneralchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function encodeJson<T>(target: T, pretty?: boolean): string; function decodeJson<T>(json: string): Readonly<T>;",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { computeOxidationStates } from 'fastgeneralchemistry';\nimport { encodeJson, decodeJson } from 'fastgeneralchemistry/serialization';\n\nconst fe3o4 = computeOxidationStates('Fe3O4');\nconst encoded = encodeJson({ feOxidation: fe3o4.exactStates.Fe, limit: Number.POSITIVE_INFINITY }, true);\nconst decoded = decodeJson(encoded);\n\nreturn {\n  metrics: [\n    { label: 'Fe exact num (bigint)', value: `${decoded.feOxidation.num.toString()}/${decoded.feOxidation.den.toString()}` },\n    { label: 'Infinity bảo toàn', value: String(decoded.limit === Number.POSITIVE_INFINITY) },\n  ],\n  result: { decoded, encodedPreviewLength: encoded.length },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-decodejsonenvelope",
              "groupId": "fastgeneralchemistry-graphics-tables-io",
              "name": "decodeJsonEnvelope",
              "title": "decodeJsonEnvelope (fastgeneralchemistry/serialization)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/serialization",
              "exportSubpaths": [
                "fastgeneralchemistry/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "format",
                "targetObject": "JsonEnvelope"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgeneralchemistry/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/serialization) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/serialization",
                  "purpose": "Subpath export fastgeneralchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJsonEnvelope } from 'fastgeneralchemistry/serialization';",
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
                    "type": "'fastgeneralchemistry'"
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { decodeJsonEnvelope } from 'fastgeneralchemistry/serialization';\n\nreturn { exported: typeof decodeJsonEnvelope, from: 'fastgeneralchemistry/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SerializedEnvelope<T> (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-decodejson",
              "groupId": "fastgeneralchemistry-graphics-tables-io",
              "name": "decodeJson",
              "title": "encodeJson(target, pretty?) & decodeJson(json)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/serialization",
              "exportSubpaths": [
                "fastgeneralchemistry/serialization"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Tuần tự hóa dữ liệu kèm phong bì chuẩn schemaVersion 2.0, tự bảo toàn kiểu BigInt (BigRat) và số đặc biệt NaN/Infinity.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/serialization) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/serialization",
                  "purpose": "Subpath export fastgeneralchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function encodeJson<T>(target: T, pretty?: boolean): string; function decodeJson<T>(json: string): Readonly<T>;",
                "parameters": [],
                "returnType": "Readonly<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<T>",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { computeOxidationStates } from 'fastgeneralchemistry';\nimport { encodeJson, decodeJson } from 'fastgeneralchemistry/serialization';\n\nconst fe3o4 = computeOxidationStates('Fe3O4');\nconst encoded = encodeJson({ feOxidation: fe3o4.exactStates.Fe, limit: Number.POSITIVE_INFINITY }, true);\nconst decoded = decodeJson(encoded);\n\nreturn {\n  metrics: [\n    { label: 'Fe exact num (bigint)', value: `${decoded.feOxidation.num.toString()}/${decoded.feOxidation.den.toString()}` },\n    { label: 'Infinity bảo toàn', value: String(decoded.limit === Number.POSITIVE_INFINITY) },\n  ],\n  result: { decoded, encodedPreviewLength: encoded.length },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Readonly<T> (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-totable",
              "groupId": "fastgeneralchemistry-graphics-tables-io",
              "name": "toTable",
              "title": "toTable(rows, options?) & toCsv(table)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/serialization",
              "exportSubpaths": [
                "fastgeneralchemistry/serialization"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "toTable"
              },
              "summary": "Đóng gói mảng kết quả hóa học thành TableData bất biến và xuất chuỗi CSV chuẩn RFC 4180.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/serialization) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/serialization",
                  "purpose": "Subpath export fastgeneralchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function toTable(rows, options?): TableData; function toCsv(table: TableData): string;",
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
              "exampleCode": "import { listElements } from 'fastgeneralchemistry';\nimport { toTable, toCsv } from 'fastgeneralchemistry/serialization';\n\nconst halogens = listElements({ group: 17 }).map((e) => ({\n  Z: e.atomicNumber,\n  symbol: e.symbol,\n  name: e.nameVi,\n  mass: e.atomicMass,\n  chi: e.electronegativity,\n}));\nconst table = toTable(halogens, { title: 'Nhóm VIIA — Halogen' });\nconst csv = toCsv(table);\n\nreturn {\n  table,\n  metrics: [\n    { label: 'Số dòng', value: String(table.rows.length) },\n    { label: 'Độ dài CSV', value: String(csv.length), unit: 'bytes' },\n  ],\n  result: { csv },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-tocsv",
              "groupId": "fastgeneralchemistry-graphics-tables-io",
              "name": "toCsv",
              "title": "toTable(rows, options?) & toCsv(table)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/serialization",
              "exportSubpaths": [
                "fastgeneralchemistry/serialization"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Đóng gói mảng kết quả hóa học thành TableData bất biến và xuất chuỗi CSV chuẩn RFC 4180.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/serialization) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/serialization",
                  "purpose": "Subpath export fastgeneralchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function toTable(rows, options?): TableData; function toCsv(table: TableData): string;",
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
              "exampleCode": "import { listElements } from 'fastgeneralchemistry';\nimport { toTable, toCsv } from 'fastgeneralchemistry/serialization';\n\nconst halogens = listElements({ group: 17 }).map((e) => ({\n  Z: e.atomicNumber,\n  symbol: e.symbol,\n  name: e.nameVi,\n  mass: e.atomicMass,\n  chi: e.electronegativity,\n}));\nconst table = toTable(halogens, { title: 'Nhóm VIIA — Halogen' });\nconst csv = toCsv(table);\n\nreturn {\n  table,\n  metrics: [\n    { label: 'Số dòng', value: String(table.rows.length) },\n    { label: 'Độ dài CSV', value: String(csv.length), unit: 'bytes' },\n  ],\n  result: { csv },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        }
      ]
    },
    {
      "id": "fastgeneralchemistry-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastgeneralchemistry-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastgeneralchemistry-version",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "VERSION",
              "title": "VERSION & VERSION_DATE",
              "kind": "const",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Hằng số phiên bản SemVer (2.0.0) và ngày phát hành chuẩn của gói fastgeneralchemistry.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const VERSION: \"2.0.0\"; export const VERSION_DATE: \"2026-12-12\";",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastgeneralchemistry';\n\nreturn {\n  metrics: [\n    { label: 'Phiên bản', value: VERSION },\n    { label: 'Ngày phát hành', value: VERSION_DATE },\n  ],\n  result: { VERSION, VERSION_DATE },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-version-date",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION & VERSION_DATE",
              "kind": "const",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Hằng số phiên bản SemVer (2.0.0) và ngày phát hành chuẩn của gói fastgeneralchemistry.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const VERSION: \"2.0.0\"; export const VERSION_DATE: \"2026-12-12\";",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastgeneralchemistry';\n\nreturn {\n  metrics: [\n    { label: 'Phiên bản', value: VERSION },\n    { label: 'Ngày phát hành', value: VERSION_DATE },\n  ],\n  result: { VERSION, VERSION_DATE },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-requireversion",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion(minVersion)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Kiểm tra gói hiện tại có đạt yêu cầu phiên bản SemVer tối thiểu hay không (fail-fast).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function requireVersion(minVersion: string): boolean",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, requireVersion } from 'fastgeneralchemistry';\n\nconst ok = requireVersion('2.0.0');\nreturn {\n  metrics: [\n    { label: 'Current VERSION', value: VERSION },\n    { label: 'Satisfies >= 2.0.0', value: String(ok) },\n  ],\n  result: { version: VERSION, satisfies: ok },\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeneralchemistry-configureglobal",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "configureGlobal",
              "title": "configureGlobal & getGlobalSetup",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Đọc, cập nhật và đặt lại thiết lập toàn cục bất biến (locale, theme, precision, tolerance).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function configureGlobal(options: GlobalSetupOptions): GlobalSetup",
                "parameters": [],
                "returnType": "GlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleId"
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup, resetGlobalSetup } from 'fastgeneralchemistry';\n\nconst updated = configureGlobal({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });\nconst current = getGlobalSetup();\nconst restored = resetGlobalSetup();\n\nreturn {\n  metrics: [\n    { label: 'Theme cập nhật', value: updated.theme },\n    { label: 'Precision', value: String(current.precision) },\n    { label: 'Sau khi reset', value: restored.theme },\n  ],\n  result: { updated, restored },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetup (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-getglobalsetup",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "getGlobalSetup",
              "title": "configureGlobal & getGlobalSetup",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Đọc, cập nhật và đặt lại thiết lập toàn cục bất biến (locale, theme, precision, tolerance).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function configureGlobal(options: GlobalSetupOptions): GlobalSetup",
                "parameters": [],
                "returnType": "GlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleId"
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup, resetGlobalSetup } from 'fastgeneralchemistry';\n\nconst updated = configureGlobal({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });\nconst current = getGlobalSetup();\nconst restored = resetGlobalSetup();\n\nreturn {\n  metrics: [\n    { label: 'Theme cập nhật', value: updated.theme },\n    { label: 'Precision', value: String(current.precision) },\n    { label: 'Sau khi reset', value: restored.theme },\n  ],\n  result: { updated, restored },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetup (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-resetglobalsetup",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "resetGlobalSetup",
              "title": "configureGlobal & getGlobalSetup",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "resetGlobalSetup"
              },
              "summary": "Đọc, cập nhật và đặt lại thiết lập toàn cục bất biến (locale, theme, precision, tolerance).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function configureGlobal(options: GlobalSetupOptions): GlobalSetup",
                "parameters": [],
                "returnType": "GlobalSetup"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleId"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup, resetGlobalSetup } from 'fastgeneralchemistry';\n\nconst updated = configureGlobal({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });\nconst current = getGlobalSetup();\nconst restored = resetGlobalSetup();\n\nreturn {\n  metrics: [\n    { label: 'Theme cập nhật', value: updated.theme },\n    { label: 'Precision', value: String(current.precision) },\n    { label: 'Sau khi reset', value: restored.theme },\n  ],\n  result: { updated, restored },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetup (metrics) bất biến."
            },
            {
              "id": "fastgeneralchemistry-createcontext",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "createContext",
              "title": "createContext(options?) & defaultContext",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Khởi tạo ngữ cảnh tính toán hóa lý bất biến (nhiệt độ T, áp suất P, độ chính xác, theme).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createContext(options?: ContextOptions): FastGeneralChemistryContext",
                "parameters": [],
                "returnType": "FastGeneralChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastGeneralChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'context'"
                  },
                  {
                    "name": "locale",
                    "type": "LocaleId"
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
                    "name": "temperatureK",
                    "type": "number"
                  },
                  {
                    "name": "pressureBar",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext, defaultContext } from 'fastgeneralchemistry';\n\nconst labCtx = createContext({ temperatureK: 310.15, pressureBar: 1.0, theme: 'sgk-vietnam', precision: 4 });\nreturn {\n  metrics: [\n    { label: 'Default T₀', value: String(defaultContext.temperatureK), unit: 'K' },\n    { label: 'Custom T', value: String(labCtx.temperatureK), unit: 'K' },\n    { label: 'Frozen', value: String(Object.isFrozen(labCtx)) },\n  ],\n  result: { defaultContext, labCtx },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastGeneralChemistryContext (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-defaultcontext",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "defaultContext",
              "title": "createContext(options?) & defaultContext",
              "kind": "const",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Khởi tạo ngữ cảnh tính toán hóa lý bất biến (nhiệt độ T, áp suất P, độ chính xác, theme).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function createContext(options?: ContextOptions): FastGeneralChemistryContext",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext, defaultContext } from 'fastgeneralchemistry';\n\nconst labCtx = createContext({ temperatureK: 310.15, pressureBar: 1.0, theme: 'sgk-vietnam', precision: 4 });\nreturn {\n  metrics: [\n    { label: 'Default T₀', value: String(defaultContext.temperatureK), unit: 'K' },\n    { label: 'Custom T', value: String(labCtx.temperatureK), unit: 'K' },\n    { label: 'Frozen', value: String(Object.isFrozen(labCtx)) },\n  ],\n  result: { defaultContext, labCtx },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-chemistry-constants",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "CHEMISTRY_CONSTANTS",
              "title": "CHEMISTRY_CONSTANTS",
              "kind": "const",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "CHEMISTRY_CONSTANTS"
              },
              "summary": "Bộ hằng số hóa lý chuẩn SI & GDPT 2018 (N_A, R, F = 96485 C/mol, T₀ = 298.15 K, V_m = 24.79 L/mol).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const CHEMISTRY_CONSTANTS: Readonly<{ N_A, R, F, T_0, V_M_25C_1BAR, K_W_298, ... }>",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { CHEMISTRY_CONSTANTS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.entries(CHEMISTRY_CONSTANTS).map(([symbol, value]) => ({\n  symbol,\n  value,\n}));\nreturn {\n  metrics: [\n    { label: 'Faraday F', value: CHEMISTRY_CONSTANTS.F.toFixed(2), unit: 'C/mol' },\n    { label: 'Khí lý tưởng R', value: CHEMISTRY_CONSTANTS.R.toFixed(4), unit: 'J/(mol·K)' },\n    { label: 'V_m (25°C, 1 bar)', value: String(CHEMISTRY_CONSTANTS.V_M_25C_1BAR), unit: 'L/mol' },\n    { label: 'Nernst 298 K', value: String(CHEMISTRY_CONSTANTS.NERNST_298), unit: 'V' },\n  ],\n  table: toTable(rows, { title: 'Hằng số Hóa lý Chuẩn' }),\n  result: CHEMISTRY_CONSTANTS,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-standard-enthalpies",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "STANDARD_ENTHALPIES",
              "title": "Bảng tra cứu Nhiệt tạo thành, E_b, Ka/Kb & E°",
              "kind": "const",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "STANDARD_ENTHALPIES"
              },
              "summary": "Kho dữ liệu chuẩn ΔfH°₂₉₈, năng lượng liên kết Eb, hằng số Ka/Kb và dãy thế điện cực chuẩn E°.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.values(STANDARD_POTENTIALS).slice(0, 12).map((e) => ({\n  couple: e.couple,\n  e0Volt: e.e0Volt,\n  electrons: e.electrons,\n  halfReaction: e.halfReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Số chất ΔfH°₂₉₈', value: String(Object.keys(STANDARD_ENTHALPIES).length) },\n    { label: 'Số liên kết Eb', value: String(Object.keys(BOND_ENERGIES).length) },\n    { label: 'Số acid/base Ka/Kb', value: String(Object.keys(ACID_BASE_CONSTANTS).length) },\n    { label: 'Số cặp E°', value: String(Object.keys(STANDARD_POTENTIALS).length) },\n  ],\n  table: toTable(rows, { title: 'Dãy thế điện cực chuẩn E° (298.15 K)' }),\n  result: { enthalpies: Object.keys(STANDARD_ENTHALPIES).length, potentials: Object.keys(STANDARD_POTENTIALS).length },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-bond-energies",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "BOND_ENERGIES",
              "title": "Bảng tra cứu Nhiệt tạo thành, E_b, Ka/Kb & E°",
              "kind": "const",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "BOND_ENERGIES"
              },
              "summary": "Kho dữ liệu chuẩn ΔfH°₂₉₈, năng lượng liên kết Eb, hằng số Ka/Kb và dãy thế điện cực chuẩn E°.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.values(STANDARD_POTENTIALS).slice(0, 12).map((e) => ({\n  couple: e.couple,\n  e0Volt: e.e0Volt,\n  electrons: e.electrons,\n  halfReaction: e.halfReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Số chất ΔfH°₂₉₈', value: String(Object.keys(STANDARD_ENTHALPIES).length) },\n    { label: 'Số liên kết Eb', value: String(Object.keys(BOND_ENERGIES).length) },\n    { label: 'Số acid/base Ka/Kb', value: String(Object.keys(ACID_BASE_CONSTANTS).length) },\n    { label: 'Số cặp E°', value: String(Object.keys(STANDARD_POTENTIALS).length) },\n  ],\n  table: toTable(rows, { title: 'Dãy thế điện cực chuẩn E° (298.15 K)' }),\n  result: { enthalpies: Object.keys(STANDARD_ENTHALPIES).length, potentials: Object.keys(STANDARD_POTENTIALS).length },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-acid-base-constants",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "ACID_BASE_CONSTANTS",
              "title": "Bảng tra cứu Nhiệt tạo thành, E_b, Ka/Kb & E°",
              "kind": "const",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "ACID_BASE_CONSTANTS"
              },
              "summary": "Kho dữ liệu chuẩn ΔfH°₂₉₈, năng lượng liên kết Eb, hằng số Ka/Kb và dãy thế điện cực chuẩn E°.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.values(STANDARD_POTENTIALS).slice(0, 12).map((e) => ({\n  couple: e.couple,\n  e0Volt: e.e0Volt,\n  electrons: e.electrons,\n  halfReaction: e.halfReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Số chất ΔfH°₂₉₈', value: String(Object.keys(STANDARD_ENTHALPIES).length) },\n    { label: 'Số liên kết Eb', value: String(Object.keys(BOND_ENERGIES).length) },\n    { label: 'Số acid/base Ka/Kb', value: String(Object.keys(ACID_BASE_CONSTANTS).length) },\n    { label: 'Số cặp E°', value: String(Object.keys(STANDARD_POTENTIALS).length) },\n  ],\n  table: toTable(rows, { title: 'Dãy thế điện cực chuẩn E° (298.15 K)' }),\n  result: { enthalpies: Object.keys(STANDARD_ENTHALPIES).length, potentials: Object.keys(STANDARD_POTENTIALS).length },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-standard-potentials",
              "groupId": "fastgeneralchemistry-sdk-config",
              "name": "STANDARD_POTENTIALS",
              "title": "Bảng tra cứu Nhiệt tạo thành, E_b, Ka/Kb & E°",
              "kind": "const",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "sdk",
                "targetObject": "STANDARD_POTENTIALS"
              },
              "summary": "Kho dữ liệu chuẩn ΔfH°₂₉₈, năng lượng liên kết Eb, hằng số Ka/Kb và dãy thế điện cực chuẩn E°.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.values(STANDARD_POTENTIALS).slice(0, 12).map((e) => ({\n  couple: e.couple,\n  e0Volt: e.e0Volt,\n  electrons: e.electrons,\n  halfReaction: e.halfReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Số chất ΔfH°₂₉₈', value: String(Object.keys(STANDARD_ENTHALPIES).length) },\n    { label: 'Số liên kết Eb', value: String(Object.keys(BOND_ENERGIES).length) },\n    { label: 'Số acid/base Ka/Kb', value: String(Object.keys(ACID_BASE_CONSTANTS).length) },\n    { label: 'Số cặp E°', value: String(Object.keys(STANDARD_POTENTIALS).length) },\n  ],\n  table: toTable(rows, { title: 'Dãy thế điện cực chuẩn E° (298.15 K)' }),\n  result: { enthalpies: Object.keys(STANDARD_ENTHALPIES).length, potentials: Object.keys(STANDARD_POTENTIALS).length },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        },
        {
          "id": "fastgeneralchemistry-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastgeneralchemistry-isthemeid",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "isThemeId",
              "title": "getTheme(id), resolveTheme(id?) & isThemeId(val)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "ThemeId"
              },
              "summary": "Truy xuất ThemeSpec bất biến theo mã ThemeId và kiểm tra type guard isThemeId.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function getTheme(id: ThemeId): ThemeSpec; function resolveTheme(id?: ThemeId): ThemeSpec;",
                "parameters": [],
                "returnType": "value is ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "value is ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { getTheme, resolveTheme, isThemeId } from 'fastgeneralchemistry/themes';\nimport { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst blueprint = getTheme('blueprint-cad');\nconst fallback = resolveTheme();\nconst scene = buildBohrAtomScene('Cu', { theme: blueprint.id });\n\nreturn {\n  scene,\n  swatches: [fallback, blueprint],\n  metrics: [\n    { label: 'isThemeId(\"blueprint-cad\")', value: String(isThemeId('blueprint-cad')) },\n    { label: 'isThemeId(\"fake\")', value: String(isThemeId('fake')) },\n    { label: 'Mặc định', value: fallback.id },\n  ],\n  result: { blueprint, fallback },\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-relativeluminance",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "relativeLuminance",
              "title": "contrastRatio(fg, bg) & isWcagAA(fg, bg)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Tính độ chói tương đối và tỷ lệ tương phản màu theo tiêu chuẩn WCAG 2.1 (đạt AA >= 4.5).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function contrastRatio(foregroundHex: string, backgroundHex: string): number",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio, relativeLuminance, isWcagAA, getTheme } from 'fastgeneralchemistry/themes';\n\nconst sgk = getTheme('sgk-vietnam');\nconst chalk = getTheme('chalkboard-atelier');\nconst r1 = contrastRatio(sgk.slots.ink, sgk.slots.canvas);\nconst r2 = contrastRatio(chalk.slots.ink, chalk.slots.canvas);\n\nreturn {\n  swatches: [sgk, chalk],\n  metrics: [\n    { label: 'SGK Việt Nam contrast', value: `${r1}:1 (AA: ${isWcagAA(sgk.slots.ink, sgk.slots.canvas)})` },\n    { label: 'Chalkboard contrast', value: `${r2}:1 (AA: ${isWcagAA(chalk.slots.ink, chalk.slots.canvas)})` },\n    { label: 'Luminance #0F172A', value: relativeLuminance('#0F172A').toFixed(4) },\n  ],\n  result: { sgkRatio: r1, chalkRatio: r2 },\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-contrastratio",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio(fg, bg) & isWcagAA(fg, bg)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Tính độ chói tương đối và tỷ lệ tương phản màu theo tiêu chuẩn WCAG 2.1 (đạt AA >= 4.5).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function contrastRatio(foregroundHex: string, backgroundHex: string): number",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio, relativeLuminance, isWcagAA, getTheme } from 'fastgeneralchemistry/themes';\n\nconst sgk = getTheme('sgk-vietnam');\nconst chalk = getTheme('chalkboard-atelier');\nconst r1 = contrastRatio(sgk.slots.ink, sgk.slots.canvas);\nconst r2 = contrastRatio(chalk.slots.ink, chalk.slots.canvas);\n\nreturn {\n  swatches: [sgk, chalk],\n  metrics: [\n    { label: 'SGK Việt Nam contrast', value: `${r1}:1 (AA: ${isWcagAA(sgk.slots.ink, sgk.slots.canvas)})` },\n    { label: 'Chalkboard contrast', value: `${r2}:1 (AA: ${isWcagAA(chalk.slots.ink, chalk.slots.canvas)})` },\n    { label: 'Luminance #0F172A', value: relativeLuminance('#0F172A').toFixed(4) },\n  ],\n  result: { sgkRatio: r1, chalkRatio: r2 },\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-iswcagaa",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "isWcagAA",
              "title": "contrastRatio(fg, bg) & isWcagAA(fg, bg)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Tính độ chói tương đối và tỷ lệ tương phản màu theo tiêu chuẩn WCAG 2.1 (đạt AA >= 4.5).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function contrastRatio(foregroundHex: string, backgroundHex: string): number",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { contrastRatio, relativeLuminance, isWcagAA, getTheme } from 'fastgeneralchemistry/themes';\n\nconst sgk = getTheme('sgk-vietnam');\nconst chalk = getTheme('chalkboard-atelier');\nconst r1 = contrastRatio(sgk.slots.ink, sgk.slots.canvas);\nconst r2 = contrastRatio(chalk.slots.ink, chalk.slots.canvas);\n\nreturn {\n  swatches: [sgk, chalk],\n  metrics: [\n    { label: 'SGK Việt Nam contrast', value: `${r1}:1 (AA: ${isWcagAA(sgk.slots.ink, sgk.slots.canvas)})` },\n    { label: 'Chalkboard contrast', value: `${r2}:1 (AA: ${isWcagAA(chalk.slots.ink, chalk.slots.canvas)})` },\n    { label: 'Luminance #0F172A', value: relativeLuminance('#0F172A').toFixed(4) },\n  ],\n  result: { sgkRatio: r1, chalkRatio: r2 },\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeneralchemistry-gettheme",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "getTheme",
              "title": "getTheme(id), resolveTheme(id?) & isThemeId(val)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Truy xuất ThemeSpec bất biến theo mã ThemeId và kiểm tra type guard isThemeId.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function getTheme(id: ThemeId): ThemeSpec; function resolveTheme(id?: ThemeId): ThemeSpec;",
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
              "exampleCode": "import { getTheme, resolveTheme, isThemeId } from 'fastgeneralchemistry/themes';\nimport { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst blueprint = getTheme('blueprint-cad');\nconst fallback = resolveTheme();\nconst scene = buildBohrAtomScene('Cu', { theme: blueprint.id });\n\nreturn {\n  scene,\n  swatches: [fallback, blueprint],\n  metrics: [\n    { label: 'isThemeId(\"blueprint-cad\")', value: String(isThemeId('blueprint-cad')) },\n    { label: 'isThemeId(\"fake\")', value: String(isThemeId('fake')) },\n    { label: 'Mặc định', value: fallback.id },\n  ],\n  result: { blueprint, fallback },\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-definetheme",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (fastgeneralchemistry/themes)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Đăng ký hoặc mở rộng một ThemeSpec tùy biến bất biến theo id.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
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
              "exampleCode": "import { defineTheme, getTheme } from 'fastgeneralchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-resolvetheme",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "resolveTheme",
              "title": "getTheme(id), resolveTheme(id?) & isThemeId(val)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Truy xuất ThemeSpec bất biến theo mã ThemeId và kiểm tra type guard isThemeId.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "function getTheme(id: ThemeId): ThemeSpec; function resolveTheme(id?: ThemeId): ThemeSpec;",
                "parameters": []
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { getTheme, resolveTheme, isThemeId } from 'fastgeneralchemistry/themes';\nimport { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst blueprint = getTheme('blueprint-cad');\nconst fallback = resolveTheme();\nconst scene = buildBohrAtomScene('Cu', { theme: blueprint.id });\n\nreturn {\n  scene,\n  swatches: [fallback, blueprint],\n  metrics: [\n    { label: 'isThemeId(\"blueprint-cad\")', value: String(isThemeId('blueprint-cad')) },\n    { label: 'isThemeId(\"fake\")', value: String(isThemeId('fake')) },\n    { label: 'Mặc định', value: fallback.id },\n  ],\n  result: { blueprint, fallback },\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-withtheme",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (fastgeneralchemistry/themes)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Thực thi callback trong phạm vi một theme chỉ định và tự khôi phục stack sau khi xong.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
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
              "exampleCode": "import { withTheme } from 'fastgeneralchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-resolvecontrastsafecolor",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastgeneralchemistry/themes)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Chọn màu chữ/nét đạt ngưỡng tương phản WCAG (>= 4.5) trên nền cho trước.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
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
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastgeneralchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-tothemecssvars",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastgeneralchemistry/themes)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Chuyển đổi ThemeSpec thành bản đồ CSS custom properties (--fc-*) bất biến.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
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
              "exampleCode": "import { toThemeCssVars } from 'fastgeneralchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-listthemes",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "listThemes",
              "title": "12 ThemeId Chuẩn (./themes)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "listThemes"
              },
              "summary": "Danh sách đầy đủ 12 ThemeId thống nhất ánh xạ 1-1 sang Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const THEME_IDS: readonly ThemeId[]; export function listThemes(): readonly ThemeSpec[];",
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
              "exampleCode": "import { listThemes, contrastRatio } from 'fastgeneralchemistry/themes';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst all = listThemes();\nconst rows = all.map((t) => ({\n  id: t.id,\n  name: t.meta.name,\n  mode: t.meta.mode,\n  printSafe: t.meta.printSafe ? 'Có' : 'Không',\n  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),\n}));\n\nreturn {\n  swatches: all,\n  metrics: [\n    { label: 'Tổng số Theme', value: String(all.length) },\n    { label: 'Theme sáng', value: String(all.filter((t) => t.meta.mode === 'light').length) },\n    { label: 'Theme tối', value: String(all.filter((t) => t.meta.mode === 'dark').length) },\n  ],\n  table: toTable(rows, { title: 'Bảng kiểm định 12 Theme chuẩn WCAG AA' }),\n  result: { count: all.length, ids: all.map((t) => t.id) },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-theme-ids",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "THEME_IDS",
              "title": "12 ThemeId Chuẩn (./themes)",
              "kind": "const",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Danh sách đầy đủ 12 ThemeId thống nhất ánh xạ 1-1 sang Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const THEME_IDS: readonly ThemeId[]; export function listThemes(): readonly ThemeSpec[];",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { listThemes, contrastRatio } from 'fastgeneralchemistry/themes';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst all = listThemes();\nconst rows = all.map((t) => ({\n  id: t.id,\n  name: t.meta.name,\n  mode: t.meta.mode,\n  printSafe: t.meta.printSafe ? 'Có' : 'Không',\n  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),\n}));\n\nreturn {\n  swatches: all,\n  metrics: [\n    { label: 'Tổng số Theme', value: String(all.length) },\n    { label: 'Theme sáng', value: String(all.filter((t) => t.meta.mode === 'light').length) },\n    { label: 'Theme tối', value: String(all.filter((t) => t.meta.mode === 'dark').length) },\n  ],\n  table: toTable(rows, { title: 'Bảng kiểm định 12 Theme chuẩn WCAG AA' }),\n  result: { count: all.length, ids: all.map((t) => t.id) },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-themes",
              "groupId": "fastgeneralchemistry-sdk-themes",
              "name": "THEMES",
              "title": "12 ThemeId Chuẩn (./themes)",
              "kind": "const",
              "subpath": "fastgeneralchemistry/themes",
              "exportSubpaths": [
                "fastgeneralchemistry/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "readonly constant"
              },
              "summary": "Danh sách đầy đủ 12 ThemeId thống nhất ánh xạ 1-1 sang Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/themes) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/themes",
                  "purpose": "Subpath export fastgeneralchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const THEME_IDS: readonly ThemeId[]; export function listThemes(): readonly ThemeSpec[];",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { listThemes, contrastRatio } from 'fastgeneralchemistry/themes';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst all = listThemes();\nconst rows = all.map((t) => ({\n  id: t.id,\n  name: t.meta.name,\n  mode: t.meta.mode,\n  printSafe: t.meta.printSafe ? 'Có' : 'Không',\n  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),\n}));\n\nreturn {\n  swatches: all,\n  metrics: [\n    { label: 'Tổng số Theme', value: String(all.length) },\n    { label: 'Theme sáng', value: String(all.filter((t) => t.meta.mode === 'light').length) },\n    { label: 'Theme tối', value: String(all.filter((t) => t.meta.mode === 'dark').length) },\n  ],\n  table: toTable(rows, { title: 'Bảng kiểm định 12 Theme chuẩn WCAG AA' }),\n  result: { count: all.length, ids: all.map((t) => t.id) },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        },
        {
          "id": "fastgeneralchemistry-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "fastgeneralchemistry-isfastgeneralchemistryerrorcode",
              "groupId": "fastgeneralchemistry-sdk-errors",
              "name": "isFastGeneralChemistryErrorCode",
              "title": "isFastGeneralChemistryErrorCode (fastgeneralchemistry/errors)",
              "kind": "function",
              "subpath": "fastgeneralchemistry/errors",
              "exportSubpaths": [
                "fastgeneralchemistry/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "error",
                "targetObject": "value is ErrorCode"
              },
              "summary": "Kiểm tra một chuỗi bất kỳ có thuộc 12 mã lỗi chuẩn của fastgeneralchemistry hay không.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/errors) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/errors",
                  "purpose": "Subpath export fastgeneralchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isFastGeneralChemistryErrorCode(value: unknown): value is FastGeneralChemistryErrorCode",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastGeneralChemistryErrorCode } from 'fastgeneralchemistry/errors';\n\nreturn {\n  validOption: isFastGeneralChemistryErrorCode('INVALID_OPTION'),\n  unknownCode: isFastGeneralChemistryErrorCode('RANDOM_ERR'),\n};",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgeneralchemistry-isfastgeneralchemistryerror",
              "groupId": "fastgeneralchemistry-sdk-errors",
              "name": "isFastGeneralChemistryError",
              "title": "FastGeneralChemistryError & Type Guards",
              "kind": "function",
              "subpath": "fastgeneralchemistry/errors",
              "exportSubpaths": [
                "fastgeneralchemistry/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "error",
                "targetObject": "value is FastGeneralChemistryError"
              },
              "summary": "Lớp lỗi bất biến có định dạng thông báo \"[CODE] operation: message\" kèm trường details đã đóng băng.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/errors) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/errors",
                  "purpose": "Subpath export fastgeneralchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "class FastGeneralChemistryError extends Error { readonly code: ErrorCode; readonly operation: string; readonly details?: ErrorDetails }",
                "parameters": [],
                "returnType": "value is FastGeneralChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastGeneralChemistryError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { getElementData } from 'fastgeneralchemistry';\nimport { FastGeneralChemistryError, createError, isFastGeneralChemistryError } from 'fastgeneralchemistry/errors';\n\nlet caught = null;\ntry {\n  getElementData(999);\n} catch (err) {\n  if (isFastGeneralChemistryError(err)) {\n    caught = { code: err.code, operation: err.operation, message: err.message, details: err.details };\n  }\n}\nconst manual = createError('PARSE_ERROR', 'demo', 'Công thức rỗng');\n\nreturn {\n  metrics: [\n    { label: 'Bắt lỗi getElementData(999)', value: caught.code },\n    { label: 'Operation', value: caught.operation },\n    { label: 'Manual instanceof', value: String(manual instanceof FastGeneralChemistryError) },\n  ],\n  result: { caught, manualMessage: manual.message },\n};",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgeneralchemistry-createerror",
              "groupId": "fastgeneralchemistry-sdk-errors",
              "name": "createError",
              "title": "FastGeneralChemistryError & Type Guards",
              "kind": "function",
              "subpath": "fastgeneralchemistry/errors",
              "exportSubpaths": [
                "fastgeneralchemistry/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "error",
                "targetObject": "Error"
              },
              "summary": "Lớp lỗi bất biến có định dạng thông báo \"[CODE] operation: message\" kèm trường details đã đóng băng.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/errors) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/errors",
                  "purpose": "Subpath export fastgeneralchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "class FastGeneralChemistryError extends Error { readonly code: ErrorCode; readonly operation: string; readonly details?: ErrorDetails }",
                "parameters": [],
                "returnType": "FastGeneralChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastGeneralChemistryError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { getElementData } from 'fastgeneralchemistry';\nimport { FastGeneralChemistryError, createError, isFastGeneralChemistryError } from 'fastgeneralchemistry/errors';\n\nlet caught = null;\ntry {\n  getElementData(999);\n} catch (err) {\n  if (isFastGeneralChemistryError(err)) {\n    caught = { code: err.code, operation: err.operation, message: err.message, details: err.details };\n  }\n}\nconst manual = createError('PARSE_ERROR', 'demo', 'Công thức rỗng');\n\nreturn {\n  metrics: [\n    { label: 'Bắt lỗi getElementData(999)', value: caught.code },\n    { label: 'Operation', value: caught.operation },\n    { label: 'Manual instanceof', value: String(manual instanceof FastGeneralChemistryError) },\n  ],\n  result: { caught, manualMessage: manual.message },\n};",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgeneralchemistry-fastgeneralchemistry-error-codes",
              "groupId": "fastgeneralchemistry-sdk-errors",
              "name": "FASTGENERALCHEMISTRY_ERROR_CODES",
              "title": "12 ErrorCode Chuẩn",
              "kind": "const",
              "subpath": "fastgeneralchemistry/errors",
              "exportSubpaths": [
                "fastgeneralchemistry/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "error",
                "targetObject": "FASTGENERALCHEMISTRY_ERROR_CODES"
              },
              "summary": "Danh sách đúng 12 mã lỗi chuẩn của hệ sinh thái js-compute-packages (INVALID_OPTION .. IO_ERROR).",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/errors) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/errors",
                  "purpose": "Subpath export fastgeneralchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "export const FASTGENERALCHEMISTRY_ERROR_CODES: readonly ErrorCode[]",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTGENERALCHEMISTRY_ERROR_CODES, isFastGeneralChemistryErrorCode } from 'fastgeneralchemistry/errors';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = FASTGENERALCHEMISTRY_ERROR_CODES.map((code, idx) => ({\n  index: idx + 1,\n  code,\n  valid: isFastGeneralChemistryErrorCode(code),\n}));\n\nreturn {\n  metrics: [\n    { label: 'Tổng số ErrorCode', value: String(FASTGENERALCHEMISTRY_ERROR_CODES.length) },\n    { label: 'Check INVALID_ID', value: String(isFastGeneralChemistryErrorCode('INVALID_ID')) },\n  ],\n  table: toTable(rows, { title: '12 Mã lỗi chuẩn của fastgeneralchemistry' }),\n  result: FASTGENERALCHEMISTRY_ERROR_CODES,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-fastgeneralchemistryerror",
              "groupId": "fastgeneralchemistry-sdk-errors",
              "name": "FastGeneralChemistryError",
              "title": "FastGeneralChemistryError & Type Guards",
              "kind": "class",
              "subpath": "fastgeneralchemistry/errors",
              "exportSubpaths": [
                "fastgeneralchemistry/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "error",
                "targetObject": "FastGeneralChemistryError"
              },
              "summary": "Lớp lỗi bất biến có định dạng thông báo \"[CODE] operation: message\" kèm trường details đã đóng băng.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/errors) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/errors",
                  "purpose": "Subpath export fastgeneralchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "class FastGeneralChemistryError extends Error { readonly code: ErrorCode; readonly operation: string; readonly details?: ErrorDetails }",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { getElementData } from 'fastgeneralchemistry';\nimport { FastGeneralChemistryError, createError, isFastGeneralChemistryError } from 'fastgeneralchemistry/errors';\n\nlet caught = null;\ntry {\n  getElementData(999);\n} catch (err) {\n  if (isFastGeneralChemistryError(err)) {\n    caught = { code: err.code, operation: err.operation, message: err.message, details: err.details };\n  }\n}\nconst manual = createError('PARSE_ERROR', 'demo', 'Công thức rỗng');\n\nreturn {\n  metrics: [\n    { label: 'Bắt lỗi getElementData(999)', value: caught.code },\n    { label: 'Operation', value: caught.operation },\n    { label: 'Manual instanceof', value: String(manual instanceof FastGeneralChemistryError) },\n  ],\n  result: { caught, manualMessage: manual.message },\n};",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        },
        {
          "id": "fastgeneralchemistry-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "fastgeneralchemistry-canvasrenderoptions",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastgeneralchemistry/canvas)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/canvas",
              "exportSubpaths": [
                "fastgeneralchemistry/canvas",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/canvas) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/canvas",
                  "purpose": "Subpath export fastgeneralchemistry/canvas"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'fastgeneralchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastgeneralchemistry/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastgeneralchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-canvasrendersummary",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastgeneralchemistry/canvas)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/canvas",
              "exportSubpaths": [
                "fastgeneralchemistry/canvas",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/canvas) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/canvas",
                  "purpose": "Subpath export fastgeneralchemistry/canvas"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'fastgeneralchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastgeneralchemistry/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastgeneralchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-canvaslike",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (fastgeneralchemistry/canvas)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/canvas",
              "exportSubpaths": [
                "fastgeneralchemistry/canvas",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/canvas) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/canvas",
                  "purpose": "Subpath export fastgeneralchemistry/canvas"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'fastgeneralchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastgeneralchemistry/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastgeneralchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-canvas2dcontextlike",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastgeneralchemistry/canvas)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/canvas",
              "exportSubpaths": [
                "fastgeneralchemistry/canvas",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/canvas) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/canvas",
                  "purpose": "Subpath export fastgeneralchemistry/canvas"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'fastgeneralchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastgeneralchemistry/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastgeneralchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-renderoptions",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (fastgeneralchemistry/canvas)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/canvas",
              "exportSubpaths": [
                "fastgeneralchemistry/canvas",
                "fastgeneralchemistry/svg",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/canvas) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/canvas",
                  "purpose": "Subpath export fastgeneralchemistry/canvas"
                },
                {
                  "name": "fastgeneralchemistry/svg",
                  "purpose": "Subpath export fastgeneralchemistry/svg"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderOptions } from 'fastgeneralchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastgeneralchemistry/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastgeneralchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-packageid",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "PackageId",
              "title": "PackageId (fastgeneralchemistry/ir)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PackageId } from 'fastgeneralchemistry/ir';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastgeneralchemistry/ir';\n\nreturn { exported: typeof PackageId, from: 'fastgeneralchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-sceneir",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SceneIR",
              "title": "Hợp đồng đồ họa & giao diện (./types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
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
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-sceneviewport",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (fastgeneralchemistry/ir)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneViewport } from 'fastgeneralchemistry/ir';",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastgeneralchemistry/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastgeneralchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-scenelayer",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SceneLayer",
              "title": "Hợp đồng đồ họa & giao diện (./types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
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
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-scenelayerbase",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (fastgeneralchemistry/ir)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayerBase } from 'fastgeneralchemistry/ir';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastgeneralchemistry/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastgeneralchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-scenemetadatavalue",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (fastgeneralchemistry/ir)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneMetadataValue } from 'fastgeneralchemistry/ir';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastgeneralchemistry/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastgeneralchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-scenebuilder",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (fastgeneralchemistry/ir)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/ir",
              "exportSubpaths": [
                "fastgeneralchemistry/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/ir) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/ir",
                  "purpose": "Subpath export fastgeneralchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilder } from 'fastgeneralchemistry/ir';",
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
                    "type": "'arc'"
                  },
                  {
                    "name": "kind",
                    "type": "'text'"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilder } from 'fastgeneralchemistry/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastgeneralchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-svgrenderoptions",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastgeneralchemistry/svg)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/svg",
              "exportSubpaths": [
                "fastgeneralchemistry/svg",
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/svg) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/svg",
                  "purpose": "Subpath export fastgeneralchemistry/svg"
                },
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'fastgeneralchemistry/svg';",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastgeneralchemistry/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastgeneralchemistry/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-identifier",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "Identifier",
              "title": "Identifier (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof Identifier, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-localeid",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "LocaleId",
              "title": "LocaleId (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "LocaleId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LocaleId } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "LocaleId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LocaleId",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LocaleId } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof LocaleId, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LocaleId (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-angleunit",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "AngleUnit",
              "title": "AngleUnit (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "AngleUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AngleUnit } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "AngleUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AngleUnit } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AngleUnit (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-baseentity",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "BaseEntity",
              "title": "Hợp đồng kiểu lõi (./types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Các kiểu nền tảng dùng chung toàn hệ sinh thái js-compute-packages: thực thể có id, số học hữu tỷ BigRat và cấu hình.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "interface BaseEntity<K> { readonly kind: K; readonly id: Identifier } | interface BigRat { readonly num: bigint; readonly den: bigint }",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-payload",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "Payload",
              "title": "Payload (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof Payload, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-mathvalue",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "MathValue",
              "title": "Hợp đồng kiểu lõi (./types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Các kiểu nền tảng dùng chung toàn hệ sinh thái js-compute-packages: thực thể có id, số học hữu tỷ BigRat và cấu hình.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "interface BaseEntity<K> { readonly kind: K; readonly id: Identifier } | interface BigRat { readonly num: bigint; readonly den: bigint }",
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
                    "name": "unit",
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
              "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeneralchemistry-bigrat",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "BigRat",
              "title": "Hợp đồng kiểu lõi (./types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Các kiểu nền tảng dùng chung toàn hệ sinh thái js-compute-packages: thực thể có id, số học hữu tỷ BigRat và cấu hình.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "interface BaseEntity<K> { readonly kind: K; readonly id: Identifier } | interface BigRat { readonly num: bigint; readonly den: bigint }",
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
              "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
            },
            {
              "id": "fastgeneralchemistry-globalsetupoptions",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "Hợp đồng kiểu lõi (./types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Các kiểu nền tảng dùng chung toàn hệ sinh thái js-compute-packages: thực thể có id, số học hữu tỷ BigRat và cấu hình.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "interface BaseEntity<K> { readonly kind: K; readonly id: Identifier } | interface BigRat { readonly num: bigint; readonly den: bigint }",
                "parameters": [],
                "returnType": "GlobalSetupOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetupOptions",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleId | undefined",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-globalsetup",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "GlobalSetup",
              "title": "GlobalSetup (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "GlobalSetup"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetup } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "GlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleId"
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetup } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof GlobalSetup, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetup (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-fastgeneralchemistrycontext",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "FastGeneralChemistryContext",
              "title": "FastGeneralChemistryContext (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "FastGeneralChemistryContext"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastGeneralChemistryContext } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "FastGeneralChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastGeneralChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'context'"
                  },
                  {
                    "name": "locale",
                    "type": "LocaleId"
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
                    "name": "temperatureK",
                    "type": "number"
                  },
                  {
                    "name": "pressureBar",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastGeneralChemistryContext } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof FastGeneralChemistryContext, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastGeneralChemistryContext (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-contextoptions",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ContextOptions",
              "title": "ContextOptions (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ContextOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextOptions } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ContextOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextOptions",
                "fields": [
                  {
                    "name": "temperatureK",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "pressureBar",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextOptions } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ContextOptions, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextOptions (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-errorcode",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ErrorCode",
              "title": "ErrorCode (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgeneralchemistry-errordetails",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import { ErrorDetails } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgeneralchemistry-themeid",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ThemeId, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-thememeta",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'fastgeneralchemistry/types';",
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
                    "type": "'textbook' | 'editorial' | 'technical' | 'cinema'"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMeta } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-themeslots",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import { ThemeSlots } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-themespec",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ThemeSpec",
              "title": "Hợp đồng đồ họa & giao diện (./types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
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
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeneralchemistry-point2d",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "Point2D",
              "title": "Point2D (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "Point2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Point2D } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point2D } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof Point2D, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point2D (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-bounds2d",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "Bounds2D",
              "title": "Bounds2D (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "Bounds2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds2D } from 'fastgeneralchemistry/types';",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds2D } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof Bounds2D, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds2D (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-viewportpadding",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ViewportPadding",
              "title": "ViewportPadding (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ViewportPadding"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ViewportPadding } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ViewportPadding"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ViewportPadding",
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
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ViewportPadding } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ViewportPadding, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ViewportPadding (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-viewport",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "Viewport",
              "title": "Viewport (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "Viewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'fastgeneralchemistry/types';",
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
                    "type": "Bounds2D"
                  },
                  {
                    "name": "padding",
                    "type": "ViewportPadding"
                  },
                  {
                    "name": "scaleX",
                    "type": "number"
                  },
                  {
                    "name": "scaleY",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof Viewport, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-latexlabel",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "LatexLabel",
              "title": "LatexLabel (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "LatexLabel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabel } from 'fastgeneralchemistry/types';",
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
                    "name": "anchor",
                    "type": "'start' | 'middle' | 'end' | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "color",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatexLabel } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatexLabel (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-sceneprimitive",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ScenePrimitive",
              "title": "Hợp đồng đồ họa & giao diện (./types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ScenePrimitive"
              },
              "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-scenebuilderoptions",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SceneBuilderOptions",
              "title": "SceneBuilderOptions (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SceneBuilderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilderOptions } from 'fastgeneralchemistry/types';",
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
                    "name": "padding",
                    "type": "Partial<ViewportPadding> | undefined",
                    "optional": true
                  },
                  {
                    "name": "bounds",
                    "type": "Bounds2D | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilderOptions } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof SceneBuilderOptions, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeneralchemistry-hittestresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "HitTestResult",
              "title": "HitTestResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "HitTestResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestResult } from 'fastgeneralchemistry/types';",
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
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-tablecolumn",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "TableColumn",
              "title": "TableColumn (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "TableColumn"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableColumn } from 'fastgeneralchemistry/types';",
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
                    "name": "align",
                    "type": "'left' | 'center' | 'right' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { TableColumn } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof TableColumn, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-tabledata",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "TableData",
              "title": "TableData (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "TableData"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableData } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import { TableData } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof TableData, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeneralchemistry-serializedenvelope",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SerializedEnvelope",
              "title": "SerializedEnvelope (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SerializedEnvelope"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SerializedEnvelope } from 'fastgeneralchemistry/types';",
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
                    "type": "'fastgeneralchemistry'"
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SerializedEnvelope } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof SerializedEnvelope, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SerializedEnvelope (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-elementblock",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElementBlock",
              "title": "ElementBlock (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElementBlock"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElementBlock } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ElementBlock"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElementBlock",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElementBlock } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ElementBlock, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElementBlock (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-elementcategory",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElementCategory",
              "title": "ElementCategory (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElementCategory"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElementCategory } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ElementCategory"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElementCategory",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElementCategory } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ElementCategory, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElementCategory (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-elementgroupfamily",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElementGroupFamily",
              "title": "ElementGroupFamily (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElementGroupFamily"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElementGroupFamily } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ElementGroupFamily"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElementGroupFamily",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElementGroupFamily } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ElementGroupFamily, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElementGroupFamily (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-elementrecord",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElementRecord",
              "title": "ElementRecord (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElementRecord"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElementRecord } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ElementRecord"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElementRecord",
                "fields": [
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "nameVi",
                    "type": "string"
                  },
                  {
                    "name": "nameEn",
                    "type": "string"
                  },
                  {
                    "name": "atomicMass",
                    "type": "number"
                  },
                  {
                    "name": "electronegativity",
                    "type": "number | null"
                  },
                  {
                    "name": "atomicRadiusPm",
                    "type": "number"
                  },
                  {
                    "name": "firstIonizationKjMol",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "group",
                    "type": "number"
                  },
                  {
                    "name": "groupLabel",
                    "type": "ElementGroupFamily"
                  },
                  {
                    "name": "block",
                    "type": "ElementBlock"
                  },
                  {
                    "name": "category",
                    "type": "ElementCategory"
                  },
                  {
                    "name": "commonOxidationStates",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElementRecord } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ElementRecord, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElementRecord (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-elemententity",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElementEntity",
              "title": "Hợp đồng thực thể & kết quả Hóa học Đại cương",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElementEntity"
              },
              "summary": "Tập hợp đầy đủ 8 kiểu Entity và hơn 15 kiểu Payload kết quả tính toán bất biến của hóa học đại cương.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "type DomainEntity = ElementEntity | ElectronConfigEntity | MoleculeEntity | ChemicalEquationEntity | ReactionThermodynamicsEntity | AqueousSolutionEntity | ElectrochemicalCellEntity | ElectrolyticCellEntity",
                "parameters": [],
                "returnType": "ElementEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElementEntity",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElementEntity (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-spinarrow",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SpinArrow",
              "title": "SpinArrow (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SpinArrow"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SpinArrow } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "SpinArrow"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SpinArrow",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SpinArrow } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof SpinArrow, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpinArrow (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-subshelloccupancy",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SubshellOccupancy",
              "title": "SubshellOccupancy (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SubshellOccupancy"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SubshellOccupancy } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "SubshellOccupancy"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SubshellOccupancy",
                "fields": [
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "l",
                    "type": "number"
                  },
                  {
                    "name": "subshell",
                    "type": "string"
                  },
                  {
                    "name": "capacity",
                    "type": "number"
                  },
                  {
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "orbitals",
                    "type": "readonly (readonly SpinArrow[])[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SubshellOccupancy } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof SubshellOccupancy, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SubshellOccupancy (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-electronconfigentity",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElectronConfigEntity",
              "title": "ElectronConfigEntity (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElectronConfigEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElectronConfigEntity } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ElectronConfigEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectronConfigEntity",
                "fields": [
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "totalElectrons",
                    "type": "number"
                  },
                  {
                    "name": "isException",
                    "type": "boolean"
                  },
                  {
                    "name": "fullNotation",
                    "type": "string"
                  },
                  {
                    "name": "condensedNotation",
                    "type": "string"
                  },
                  {
                    "name": "shells",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "shellLabels",
                    "type": "readonly {"
                  },
                  {
                    "name": "shell",
                    "type": "string"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "subshells",
                    "type": "readonly SubshellOccupancy[]"
                  },
                  {
                    "name": "valenceElectrons",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectronConfigEntity } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ElectronConfigEntity, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectronConfigEntity (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-bondorder",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "BondOrder",
              "title": "BondOrder (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "BondOrder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BondOrder } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "BondOrder"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BondOrder",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BondOrder } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof BondOrder, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BondOrder (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-moleculebond",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "MoleculeBond",
              "title": "MoleculeBond (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "MoleculeBond"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MoleculeBond } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "MoleculeBond"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MoleculeBond",
                "fields": [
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
                    "type": "BondOrder"
                  },
                  {
                    "name": "isCoordinate",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MoleculeBond } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof MoleculeBond, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MoleculeBond (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-moleculeatom",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "MoleculeAtom",
              "title": "MoleculeAtom (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "MoleculeAtom"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MoleculeAtom } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "MoleculeAtom"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MoleculeAtom",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  },
                  {
                    "name": "atomicMass",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MoleculeAtom } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof MoleculeAtom, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MoleculeAtom (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-moleculeentity",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "MoleculeEntity",
              "title": "Hợp đồng thực thể & kết quả Hóa học Đại cương",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "MoleculeEntity"
              },
              "summary": "Tập hợp đầy đủ 8 kiểu Entity và hơn 15 kiểu Payload kết quả tính toán bất biến của hóa học đại cương.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "type DomainEntity = ElementEntity | ElectronConfigEntity | MoleculeEntity | ChemicalEquationEntity | ReactionThermodynamicsEntity | AqueousSolutionEntity | ElectrochemicalCellEntity | ElectrolyticCellEntity",
                "parameters": [],
                "returnType": "MoleculeEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MoleculeEntity",
                "fields": [
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "composition",
                    "type": "readonly MoleculeAtom[]"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "massPercent",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "bonds",
                    "type": "readonly MoleculeBond[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MoleculeEntity (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-equationspecies",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "EquationSpecies",
              "title": "EquationSpecies (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "EquationSpecies"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EquationSpecies } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "EquationSpecies"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EquationSpecies",
                "fields": [
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "coefficient",
                    "type": "number"
                  },
                  {
                    "name": "state",
                    "type": "'s' | 'l' | 'g' | 'aq' | undefined",
                    "optional": true
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EquationSpecies } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof EquationSpecies, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EquationSpecies (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-chemicalequationentity",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ChemicalEquationEntity",
              "title": "ChemicalEquationEntity (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ChemicalEquationEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ChemicalEquationEntity } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ChemicalEquationEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ChemicalEquationEntity",
                "fields": [
                  {
                    "name": "reactants",
                    "type": "readonly EquationSpecies[]"
                  },
                  {
                    "name": "products",
                    "type": "readonly EquationSpecies[]"
                  },
                  {
                    "name": "reversible",
                    "type": "boolean"
                  },
                  {
                    "name": "balanced",
                    "type": "boolean"
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ChemicalEquationEntity } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ChemicalEquationEntity, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChemicalEquationEntity (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-reactionthermodynamicsentity",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ReactionThermodynamicsEntity",
              "title": "ReactionThermodynamicsEntity (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ReactionThermodynamicsEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ReactionThermodynamicsEntity } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ReactionThermodynamicsEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReactionThermodynamicsEntity",
                "fields": [
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "deltaH298Kj",
                    "type": "number"
                  },
                  {
                    "name": "activationEnergyKj",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "catalyzedEaKj",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "deltaS298J",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "reactionType",
                    "type": "'exothermic' | 'endothermic' | 'thermoneutral'"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionThermodynamicsEntity } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ReactionThermodynamicsEntity, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionThermodynamicsEntity (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-solutekind",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "SoluteKind",
              "title": "SoluteKind (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "SoluteKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SoluteKind } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "SoluteKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SoluteKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SoluteKind } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof SoluteKind, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SoluteKind (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-aqueoussolutionentity",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "AqueousSolutionEntity",
              "title": "AqueousSolutionEntity (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "AqueousSolutionEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AqueousSolutionEntity } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "AqueousSolutionEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AqueousSolutionEntity",
                "fields": [
                  {
                    "name": "soluteFormula",
                    "type": "string"
                  },
                  {
                    "name": "soluteKind",
                    "type": "SoluteKind"
                  },
                  {
                    "name": "molarity",
                    "type": "number"
                  },
                  {
                    "name": "volumeL",
                    "type": "number"
                  },
                  {
                    "name": "ka",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kb",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "conjugateMolarity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "temperatureK",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AqueousSolutionEntity } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof AqueousSolutionEntity, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AqueousSolutionEntity (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-electrodehalfcell",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElectrodeHalfCell",
              "title": "ElectrodeHalfCell (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElectrodeHalfCell"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElectrodeHalfCell } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ElectrodeHalfCell"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectrodeHalfCell",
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
                    "name": "e0Volt",
                    "type": "number"
                  },
                  {
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "concentrationM",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectrodeHalfCell } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ElectrodeHalfCell, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectrodeHalfCell (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-electrochemicalcellentity",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElectrochemicalCellEntity",
              "title": "ElectrochemicalCellEntity (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElectrochemicalCellEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElectrochemicalCellEntity } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ElectrochemicalCellEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectrochemicalCellEntity",
                "fields": [
                  {
                    "name": "anode",
                    "type": "ElectrodeHalfCell"
                  },
                  {
                    "name": "cathode",
                    "type": "ElectrodeHalfCell"
                  },
                  {
                    "name": "temperatureK",
                    "type": "number"
                  },
                  {
                    "name": "cellNotation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectrochemicalCellEntity } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ElectrochemicalCellEntity, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectrochemicalCellEntity (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-electrolyticcellentity",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElectrolyticCellEntity",
              "title": "ElectrolyticCellEntity (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElectrolyticCellEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElectrolyticCellEntity } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ElectrolyticCellEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectrolyticCellEntity",
                "fields": [
                  {
                    "name": "mode",
                    "type": "'molten' | 'aqueous'"
                  },
                  {
                    "name": "electrolyte",
                    "type": "string"
                  },
                  {
                    "name": "molarity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "volumeL",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "electrodeType",
                    "type": "'inert' | 'active'"
                  },
                  {
                    "name": "anodeMaterial",
                    "type": "string"
                  },
                  {
                    "name": "cathodeMaterial",
                    "type": "string"
                  },
                  {
                    "name": "currentA",
                    "type": "number"
                  },
                  {
                    "name": "timeSeconds",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectrolyticCellEntity } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ElectrolyticCellEntity, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectrolyticCellEntity (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-unitkind",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "UnitKind",
              "title": "UnitKind (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "UnitKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { UnitKind } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "UnitKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "UnitKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { UnitKind } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof UnitKind, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: UnitKind (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-unitconversionresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "UnitConversionResult",
              "title": "UnitConversionResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "UnitConversionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { UnitConversionResult } from 'fastgeneralchemistry/types';",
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
                    "type": "UnitKind"
                  },
                  {
                    "name": "to",
                    "type": "UnitKind"
                  },
                  {
                    "name": "value",
                    "type": "number"
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { UnitConversionResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof UnitConversionResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: UnitConversionResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-periodiclocationresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "PeriodicLocationResult",
              "title": "PeriodicLocationResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "PeriodicLocationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PeriodicLocationResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "PeriodicLocationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PeriodicLocationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'periodic-location'"
                  },
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "nameVi",
                    "type": "string"
                  },
                  {
                    "name": "cell",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "group",
                    "type": "number"
                  },
                  {
                    "name": "groupLabel",
                    "type": "ElementGroupFamily"
                  },
                  {
                    "name": "block",
                    "type": "ElementBlock"
                  },
                  {
                    "name": "category",
                    "type": "ElementCategory"
                  },
                  {
                    "name": "metallicType",
                    "type": "'metal' | 'nonmetal' | 'metalloid' | 'noble-gas'"
                  },
                  {
                    "name": "highestOxidationState",
                    "type": "number | null"
                  },
                  {
                    "name": "highestOxideFormula",
                    "type": "string | null"
                  },
                  {
                    "name": "highestHydroxideFormula",
                    "type": "string | null"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PeriodicLocationResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof PeriodicLocationResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PeriodicLocationResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-periodictrendcomparison",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "PeriodicTrendComparison",
              "title": "PeriodicTrendComparison (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "PeriodicTrendComparison"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PeriodicTrendComparison } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "PeriodicTrendComparison"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PeriodicTrendComparison",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'periodic-trend-comparison'"
                  },
                  {
                    "name": "elements",
                    "type": "readonly {"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "group",
                    "type": "number"
                  },
                  {
                    "name": "atomicRadiusPm",
                    "type": "number"
                  },
                  {
                    "name": "electronegativity",
                    "type": "number | null"
                  },
                  {
                    "name": "firstIonizationKjMol",
                    "type": "number"
                  },
                  {
                    "name": "oxideCharacter",
                    "type": "'basic' | 'amphoteric' | 'acidic' | 'neutral'"
                  },
                  {
                    "name": "radiusOrderAscending",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "electronegativityOrderAscending",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "ionizationOrderAscending",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "metallicCharacterOrderAscending",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PeriodicTrendComparison } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof PeriodicTrendComparison, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PeriodicTrendComparison (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-bondclassification",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "BondClassification",
              "title": "BondClassification (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "BondClassification"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BondClassification } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "BondClassification"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BondClassification",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BondClassification } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof BondClassification, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BondClassification (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-chemicalbondanalysis",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ChemicalBondAnalysis",
              "title": "ChemicalBondAnalysis (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ChemicalBondAnalysis"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ChemicalBondAnalysis } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ChemicalBondAnalysis"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ChemicalBondAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'bond-analysis'"
                  },
                  {
                    "name": "elementA",
                    "type": "string"
                  },
                  {
                    "name": "elementB",
                    "type": "string"
                  },
                  {
                    "name": "chiA",
                    "type": "number"
                  },
                  {
                    "name": "chiB",
                    "type": "number"
                  },
                  {
                    "name": "deltaChi",
                    "type": "number"
                  },
                  {
                    "name": "classification",
                    "type": "BondClassification"
                  },
                  {
                    "name": "ionicCharacterPercent",
                    "type": "number"
                  },
                  {
                    "name": "partialPositive",
                    "type": "string | null"
                  },
                  {
                    "name": "partialNegative",
                    "type": "string | null"
                  },
                  {
                    "name": "coordinateBondPossible",
                    "type": "boolean"
                  },
                  {
                    "name": "explanation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ChemicalBondAnalysis } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ChemicalBondAnalysis, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChemicalBondAnalysis (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-hybridizationtype",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "HybridizationType",
              "title": "HybridizationType (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "HybridizationType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HybridizationType } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "HybridizationType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HybridizationType",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HybridizationType } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof HybridizationType, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HybridizationType (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-vseprgeometry",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "VseprGeometry",
              "title": "VseprGeometry (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "VseprGeometry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VseprGeometry } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "VseprGeometry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "VseprGeometry",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VseprGeometry } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof VseprGeometry, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: VseprGeometry (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-lewisvseprresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "LewisVseprResult",
              "title": "LewisVseprResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "LewisVseprResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LewisVseprResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "LewisVseprResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LewisVseprResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'lewis-vsepr'"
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
                    "name": "surroundingAtoms",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "totalValenceElectrons",
                    "type": "number"
                  },
                  {
                    "name": "bondingPairs",
                    "type": "number"
                  },
                  {
                    "name": "lonePairsOnCentral",
                    "type": "number"
                  },
                  {
                    "name": "stericNumber",
                    "type": "number"
                  },
                  {
                    "name": "axNotation",
                    "type": "string"
                  },
                  {
                    "name": "hybridization",
                    "type": "HybridizationType"
                  },
                  {
                    "name": "electronGeometry",
                    "type": "VseprGeometry"
                  },
                  {
                    "name": "molecularGeometry",
                    "type": "VseprGeometry"
                  },
                  {
                    "name": "idealBondAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "followsOctet",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LewisVseprResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof LewisVseprResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LewisVseprResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-intermolecularforceentry",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "IntermolecularForceEntry",
              "title": "IntermolecularForceEntry (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "IntermolecularForceEntry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntermolecularForceEntry } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "IntermolecularForceEntry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IntermolecularForceEntry",
                "fields": [
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "isPolar",
                    "type": "boolean"
                  },
                  {
                    "name": "hasIntermolecularHBond",
                    "type": "boolean"
                  },
                  {
                    "name": "hasIntramolecularHBond",
                    "type": "boolean"
                  },
                  {
                    "name": "dominantForce",
                    "type": "'hydrogen-bond' | 'dipole-dipole' | 'london-dispersion'"
                  },
                  {
                    "name": "relativeBoilingRank",
                    "type": "number"
                  },
                  {
                    "name": "estimatedBoilingPointC",
                    "type": "number"
                  },
                  {
                    "name": "waterSolubility",
                    "type": "'high' | 'moderate' | 'low'"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IntermolecularForceEntry } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof IntermolecularForceEntry, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IntermolecularForceEntry (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-intermolecularanalysisresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "IntermolecularAnalysisResult",
              "title": "IntermolecularAnalysisResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "IntermolecularAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntermolecularAnalysisResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "IntermolecularAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IntermolecularAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'intermolecular-analysis'"
                  },
                  {
                    "name": "entries",
                    "type": "readonly IntermolecularForceEntry[]"
                  },
                  {
                    "name": "boilingPointOrderAscending",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "explanation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IntermolecularAnalysisResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof IntermolecularAnalysisResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IntermolecularAnalysisResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-oxidationstateresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "OxidationStateResult",
              "title": "OxidationStateResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "OxidationStateResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { OxidationStateResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "OxidationStateResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "OxidationStateResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'oxidation-states'"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "totalCharge",
                    "type": "number"
                  },
                  {
                    "name": "states",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "exactStates",
                    "type": "Readonly<Record<string, BigRat>>"
                  },
                  {
                    "name": "breakdown",
                    "type": "readonly {"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  },
                  {
                    "name": "oxidationState",
                    "type": "number"
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OxidationStateResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof OxidationStateResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OxidationStateResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-redoxhalfreaction",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "RedoxHalfReaction",
              "title": "RedoxHalfReaction (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "RedoxHalfReaction"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RedoxHalfReaction } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "RedoxHalfReaction"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RedoxHalfReaction",
                "fields": [
                  {
                    "name": "element",
                    "type": "string"
                  },
                  {
                    "name": "fromState",
                    "type": "number"
                  },
                  {
                    "name": "toState",
                    "type": "number"
                  },
                  {
                    "name": "electronsTransferred",
                    "type": "number"
                  },
                  {
                    "name": "role",
                    "type": "'oxidation' | 'reduction'"
                  },
                  {
                    "name": "factor",
                    "type": "number"
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RedoxHalfReaction } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof RedoxHalfReaction, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RedoxHalfReaction (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-balancedredoxresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "BalancedRedoxResult",
              "title": "Hợp đồng thực thể & kết quả Hóa học Đại cương",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "BalancedRedoxResult"
              },
              "summary": "Tập hợp đầy đủ 8 kiểu Entity và hơn 15 kiểu Payload kết quả tính toán bất biến của hóa học đại cương.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "type DomainEntity = ElementEntity | ElectronConfigEntity | MoleculeEntity | ChemicalEquationEntity | ReactionThermodynamicsEntity | AqueousSolutionEntity | ElectrochemicalCellEntity | ElectrolyticCellEntity",
                "parameters": [],
                "returnType": "BalancedRedoxResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BalancedRedoxResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'balanced-redox'"
                  },
                  {
                    "name": "inputEquation",
                    "type": "string"
                  },
                  {
                    "name": "balancedEquation",
                    "type": "string"
                  },
                  {
                    "name": "medium",
                    "type": "'neutral' | 'acidic' | 'basic'"
                  },
                  {
                    "name": "isRedox",
                    "type": "boolean"
                  },
                  {
                    "name": "isDisproportionation",
                    "type": "boolean"
                  },
                  {
                    "name": "reducingAgent",
                    "type": "string | null"
                  },
                  {
                    "name": "oxidizingAgent",
                    "type": "string | null"
                  },
                  {
                    "name": "totalElectronsTransferred",
                    "type": "number"
                  },
                  {
                    "name": "halfReactions",
                    "type": "readonly RedoxHalfReaction[]"
                  },
                  {
                    "name": "reactants",
                    "type": "readonly EquationSpecies[]"
                  },
                  {
                    "name": "products",
                    "type": "readonly EquationSpecies[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BalancedRedoxResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-enthalpyreactionresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "EnthalpyReactionResult",
              "title": "EnthalpyReactionResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "EnthalpyReactionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EnthalpyReactionResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "EnthalpyReactionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EnthalpyReactionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'reaction-enthalpy'"
                  },
                  {
                    "name": "method",
                    "type": "'formation' | 'bond-energy' | 'hess'"
                  },
                  {
                    "name": "deltaH298Kj",
                    "type": "number"
                  },
                  {
                    "name": "reactionType",
                    "type": "'exothermic' | 'endothermic' | 'thermoneutral'"
                  },
                  {
                    "name": "molesReacted",
                    "type": "number"
                  },
                  {
                    "name": "heatTransferredKj",
                    "type": "number"
                  },
                  {
                    "name": "formulaDisplay",
                    "type": "string"
                  },
                  {
                    "name": "steps",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EnthalpyReactionResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof EnthalpyReactionResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnthalpyReactionResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-reactionrateresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ReactionRateResult",
              "title": "ReactionRateResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ReactionRateResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ReactionRateResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ReactionRateResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReactionRateResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'reaction-rate'"
                  },
                  {
                    "name": "mode",
                    "type": "'average' | 'rate-law' | 'vant-hoff' | 'arrhenius'"
                  },
                  {
                    "name": "rate",
                    "type": "MathValue"
                  },
                  {
                    "name": "rateRatio",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "rateConstant",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "orderTotal",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "factorNotes",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionRateResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ReactionRateResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionRateResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-icerow",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "IceRow",
              "title": "IceRow (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "IceRow"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IceRow } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "IceRow"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IceRow",
                "fields": [
                  {
                    "name": "species",
                    "type": "string"
                  },
                  {
                    "name": "side",
                    "type": "'reactant' | 'product'"
                  },
                  {
                    "name": "coefficient",
                    "type": "number"
                  },
                  {
                    "name": "initial",
                    "type": "number"
                  },
                  {
                    "name": "change",
                    "type": "number"
                  },
                  {
                    "name": "equilibrium",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IceRow } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof IceRow, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IceRow (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-chemicalequilibriumresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ChemicalEquilibriumResult",
              "title": "ChemicalEquilibriumResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ChemicalEquilibriumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ChemicalEquilibriumResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ChemicalEquilibriumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ChemicalEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'chemical-equilibrium'"
                  },
                  {
                    "name": "kc",
                    "type": "number"
                  },
                  {
                    "name": "kp",
                    "type": "number"
                  },
                  {
                    "name": "deltaN",
                    "type": "number"
                  },
                  {
                    "name": "reactionQuotientQ",
                    "type": "number"
                  },
                  {
                    "name": "direction",
                    "type": "'forward' | 'reverse' | 'at-equilibrium'"
                  },
                  {
                    "name": "extentX",
                    "type": "number"
                  },
                  {
                    "name": "yieldPercent",
                    "type": "number"
                  },
                  {
                    "name": "iceTable",
                    "type": "readonly IceRow[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ChemicalEquilibriumResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ChemicalEquilibriumResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChemicalEquilibriumResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-lechatelierresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "LeChatelierResult",
              "title": "LeChatelierResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "LeChatelierResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LeChatelierResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "LeChatelierResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LeChatelierResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'le-chatelier'"
                  },
                  {
                    "name": "disturbance",
                    "type": "string"
                  },
                  {
                    "name": "shift",
                    "type": "'forward' | 'reverse' | 'no-shift'"
                  },
                  {
                    "name": "kChanged",
                    "type": "boolean"
                  },
                  {
                    "name": "explanation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LeChatelierResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof LeChatelierResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LeChatelierResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-aqueousphresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "AqueousPhResult",
              "title": "AqueousPhResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "AqueousPhResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AqueousPhResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "AqueousPhResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AqueousPhResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'aqueous-ph'"
                  },
                  {
                    "name": "pH",
                    "type": "number"
                  },
                  {
                    "name": "pOH",
                    "type": "number"
                  },
                  {
                    "name": "hPlusM",
                    "type": "number"
                  },
                  {
                    "name": "ohMinusM",
                    "type": "number"
                  },
                  {
                    "name": "regime",
                    "type": "'acidic' | 'neutral' | 'basic'"
                  },
                  {
                    "name": "ionizationPercent",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "bufferNote",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "methodUsed",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AqueousPhResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof AqueousPhResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AqueousPhResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-titrationpoint",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "TitrationPoint",
              "title": "TitrationPoint (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "TitrationPoint"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TitrationPoint } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "TitrationPoint"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TitrationPoint",
                "fields": [
                  {
                    "name": "volumeAddedMl",
                    "type": "number"
                  },
                  {
                    "name": "pH",
                    "type": "number"
                  },
                  {
                    "name": "region",
                    "type": "'initial' | 'buffer' | 'half-equivalence' | 'equivalence' | 'excess'"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TitrationPoint } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof TitrationPoint, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TitrationPoint (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-titrationcurveresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "TitrationCurveResult",
              "title": "TitrationCurveResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "TitrationCurveResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TitrationCurveResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "TitrationCurveResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TitrationCurveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'titration-curve'"
                  },
                  {
                    "name": "analyte",
                    "type": "string"
                  },
                  {
                    "name": "titrant",
                    "type": "string"
                  },
                  {
                    "name": "equivalenceVolumeMl",
                    "type": "number"
                  },
                  {
                    "name": "equivalencePh",
                    "type": "number"
                  },
                  {
                    "name": "halfEquivalenceVolumeMl",
                    "type": "number"
                  },
                  {
                    "name": "halfEquivalencePh",
                    "type": "number | null"
                  },
                  {
                    "name": "recommendedIndicator",
                    "type": "string"
                  },
                  {
                    "name": "points",
                    "type": "readonly TitrationPoint[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TitrationCurveResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof TitrationCurveResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TitrationCurveResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-redoxspontaneityresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "RedoxSpontaneityResult",
              "title": "RedoxSpontaneityResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "RedoxSpontaneityResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RedoxSpontaneityResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "RedoxSpontaneityResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RedoxSpontaneityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'redox-spontaneity'"
                  },
                  {
                    "name": "oxidizingCouple",
                    "type": "string"
                  },
                  {
                    "name": "reducingCouple",
                    "type": "string"
                  },
                  {
                    "name": "e0CellVolt",
                    "type": "number"
                  },
                  {
                    "name": "deltaG0Kj",
                    "type": "number"
                  },
                  {
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumConstantK",
                    "type": "number"
                  },
                  {
                    "name": "spontaneous",
                    "type": "boolean"
                  },
                  {
                    "name": "reactionDisplay",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RedoxSpontaneityResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof RedoxSpontaneityResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RedoxSpontaneityResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-galvanicellresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "GalvaniCellResult",
              "title": "Hợp đồng thực thể & kết quả Hóa học Đại cương",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "GalvaniCellResult"
              },
              "summary": "Tập hợp đầy đủ 8 kiểu Entity và hơn 15 kiểu Payload kết quả tính toán bất biến của hóa học đại cương.",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "type DomainEntity = ElementEntity | ElectronConfigEntity | MoleculeEntity | ChemicalEquationEntity | ReactionThermodynamicsEntity | AqueousSolutionEntity | ElectrochemicalCellEntity | ElectrolyticCellEntity",
                "parameters": [],
                "returnType": "GalvaniCellResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GalvaniCellResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'galvani-cell'"
                  },
                  {
                    "name": "presetName",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "anodeCouple",
                    "type": "string"
                  },
                  {
                    "name": "cathodeCouple",
                    "type": "string"
                  },
                  {
                    "name": "anodeReaction",
                    "type": "string"
                  },
                  {
                    "name": "cathodeReaction",
                    "type": "string"
                  },
                  {
                    "name": "overallReaction",
                    "type": "string"
                  },
                  {
                    "name": "cellNotation",
                    "type": "string"
                  },
                  {
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "e0CellVolt",
                    "type": "number"
                  },
                  {
                    "name": "eCellVolt",
                    "type": "number"
                  },
                  {
                    "name": "reactionQuotientQ",
                    "type": "number"
                  },
                  {
                    "name": "deltaG0Kj",
                    "type": "number"
                  },
                  {
                    "name": "electronFlow",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GalvaniCellResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-electrolysisresult",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ElectrolysisResult",
              "title": "ElectrolysisResult (fastgeneralchemistry/types)",
              "kind": "type",
              "subpath": "fastgeneralchemistry/types",
              "exportSubpaths": [
                "fastgeneralchemistry/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ElectrolysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry/types) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry/types",
                  "purpose": "Subpath export fastgeneralchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElectrolysisResult } from 'fastgeneralchemistry/types';",
                "parameters": [],
                "returnType": "ElectrolysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'electrolysis'"
                  },
                  {
                    "name": "mode",
                    "type": "'molten' | 'aqueous'"
                  },
                  {
                    "name": "electrolyte",
                    "type": "string"
                  },
                  {
                    "name": "electrodeType",
                    "type": "'inert' | 'active'"
                  },
                  {
                    "name": "chargeCoulombs",
                    "type": "number"
                  },
                  {
                    "name": "faradayMolesElectrons",
                    "type": "number"
                  },
                  {
                    "name": "cathodeHalfReaction",
                    "type": "string"
                  },
                  {
                    "name": "anodeHalfReaction",
                    "type": "string"
                  },
                  {
                    "name": "overallEquation",
                    "type": "string"
                  },
                  {
                    "name": "metalDepositedFormula",
                    "type": "string | null"
                  },
                  {
                    "name": "metalMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "gasAtCathode",
                    "type": "{"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "moles",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectrolysisResult } from 'fastgeneralchemistry/types';\n\nreturn { exported: typeof ElectrolysisResult, from: 'fastgeneralchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectrolysisResult (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-parsedformula",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ParsedFormula",
              "title": "ParsedFormula (fastgeneralchemistry)",
              "kind": "type",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ParsedFormula"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ParsedFormula } from 'fastgeneralchemistry';",
                "parameters": [],
                "returnType": "ParsedFormula"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ParsedFormula",
                "fields": [
                  {
                    "name": "baseFormula",
                    "type": "string"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "counts",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ParsedFormula } from 'fastgeneralchemistry';\n\nreturn { exported: typeof ParsedFormula, from: 'fastgeneralchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ParsedFormula (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-standardpotentialentry",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "StandardPotentialEntry",
              "title": "StandardPotentialEntry (fastgeneralchemistry)",
              "kind": "type",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "StandardPotentialEntry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { StandardPotentialEntry } from 'fastgeneralchemistry';",
                "parameters": [],
                "returnType": "StandardPotentialEntry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "StandardPotentialEntry",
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
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "e0Volt",
                    "type": "number"
                  },
                  {
                    "name": "halfReaction",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { StandardPotentialEntry } from 'fastgeneralchemistry';\n\nreturn { exported: typeof StandardPotentialEntry, from: 'fastgeneralchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StandardPotentialEntry (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-enthalpyinput",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "EnthalpyInput",
              "title": "EnthalpyInput (fastgeneralchemistry)",
              "kind": "type",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "EnthalpyInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EnthalpyInput } from 'fastgeneralchemistry';",
                "parameters": [],
                "returnType": "EnthalpyInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EnthalpyInput",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EnthalpyInput } from 'fastgeneralchemistry';\n\nreturn { exported: typeof EnthalpyInput, from: 'fastgeneralchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnthalpyInput (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-reactionrateinput",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ReactionRateInput",
              "title": "ReactionRateInput (fastgeneralchemistry)",
              "kind": "type",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ReactionRateInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ReactionRateInput } from 'fastgeneralchemistry';",
                "parameters": [],
                "returnType": "ReactionRateInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReactionRateInput",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionRateInput } from 'fastgeneralchemistry';\n\nreturn { exported: typeof ReactionRateInput, from: 'fastgeneralchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionRateInput (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-equilibriumspeciesspec",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "EquilibriumSpeciesSpec",
              "title": "EquilibriumSpeciesSpec (fastgeneralchemistry)",
              "kind": "type",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "EquilibriumSpeciesSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EquilibriumSpeciesSpec } from 'fastgeneralchemistry';",
                "parameters": [],
                "returnType": "EquilibriumSpeciesSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EquilibriumSpeciesSpec",
                "fields": [
                  {
                    "name": "species",
                    "type": "string"
                  },
                  {
                    "name": "coefficient",
                    "type": "number"
                  },
                  {
                    "name": "initialM",
                    "type": "number"
                  },
                  {
                    "name": "isGas",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EquilibriumSpeciesSpec } from 'fastgeneralchemistry';\n\nreturn { exported: typeof EquilibriumSpeciesSpec, from: 'fastgeneralchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EquilibriumSpeciesSpec (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-chemicalequilibriuminput",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "ChemicalEquilibriumInput",
              "title": "ChemicalEquilibriumInput (fastgeneralchemistry)",
              "kind": "type",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "ChemicalEquilibriumInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ChemicalEquilibriumInput } from 'fastgeneralchemistry';",
                "parameters": [],
                "returnType": "ChemicalEquilibriumInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ChemicalEquilibriumInput",
                "fields": [
                  {
                    "name": "reactants",
                    "type": "readonly EquilibriumSpeciesSpec[]"
                  },
                  {
                    "name": "products",
                    "type": "readonly EquilibriumSpeciesSpec[]"
                  },
                  {
                    "name": "kc",
                    "type": "number"
                  },
                  {
                    "name": "temperatureK",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ChemicalEquilibriumInput } from 'fastgeneralchemistry';\n\nreturn { exported: typeof ChemicalEquilibriumInput, from: 'fastgeneralchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChemicalEquilibriumInput (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-aqueousphinput",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "AqueousPhInput",
              "title": "AqueousPhInput (fastgeneralchemistry)",
              "kind": "type",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "AqueousPhInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AqueousPhInput } from 'fastgeneralchemistry';",
                "parameters": [],
                "returnType": "AqueousPhInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AqueousPhInput",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AqueousPhInput } from 'fastgeneralchemistry';\n\nreturn { exported: typeof AqueousPhInput, from: 'fastgeneralchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AqueousPhInput (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-batterypresetid",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "BatteryPresetId",
              "title": "BatteryPresetId (fastgeneralchemistry)",
              "kind": "type",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "type",
                "targetObject": "BatteryPresetId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeneralchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastgeneralchemistry) của fastgeneralchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Subpath export fastgeneralchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BatteryPresetId } from 'fastgeneralchemistry';",
                "parameters": [],
                "returnType": "BatteryPresetId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BatteryPresetId",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BatteryPresetId } from 'fastgeneralchemistry';\n\nreturn { exported: typeof BatteryPresetId, from: 'fastgeneralchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BatteryPresetId (json) bất biến."
            },
            {
              "id": "fastgeneralchemistry-canvas2dlike",
              "groupId": "fastgeneralchemistry-sdk-types",
              "name": "Canvas2DLike",
              "title": "Hợp đồng đồ họa & giao diện (./types)",
              "kind": "function",
              "subpath": "fastgeneralchemistry",
              "exportSubpaths": [
                "fastgeneralchemistry"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "compute",
                "targetObject": "Canvas2DLike"
              },
              "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
              "definition": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
              "modules": [
                {
                  "name": "fastgeneralchemistry",
                  "purpose": "Core & Drivers API"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastgeneralchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (json) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastgeneralchemistry-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastgeneralchemistry-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastgeneralchemistry-internal-scene-ir-ts",
              "groupId": "fastgeneralchemistry-internal-modules",
              "name": "internal/scene-ir.ts",
              "title": "Module nội bộ scene-ir.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-ir.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgeneralchemistry.",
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
              "id": "fastgeneralchemistry-internal-utils-freeze-ts",
              "groupId": "fastgeneralchemistry-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgeneralchemistry.",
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
              "id": "fastgeneralchemistry-internal-validation-index-ts",
              "groupId": "fastgeneralchemistry-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgeneralchemistry.",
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
