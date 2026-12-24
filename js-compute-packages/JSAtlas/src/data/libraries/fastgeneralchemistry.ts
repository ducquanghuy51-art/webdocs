import type { JsLibrary } from '../../types/atlas';

export const fastgeneralchemistryLibrary: JsLibrary = {
  "id": "fastgeneralchemistry",
  "name": "FastGeneralChemistry",
  "packageName": "fastgeneralchemistry",
  "version": "2.0.0",
  "description": "Cấu tạo nguyên tử, bảng tuần hoàn, liên kết hóa học, oxi hóa–khử, nhiệt động học, động hóa học, cân bằng, pH & điện hóa học kèm SceneIR.",
  "stats": {
    "computeCount": 29,
    "sceneBuilderCount": 11,
    "typeCount": 94,
    "internalCount": 3,
    "visualExampleCount": 27,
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
              "importSource": "package",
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
                "signature": "createElement(id: Identifier, atomicNumberOrSymbol: number | string, meta?: Readonly<Record<string, unknown>> | undefined): ElementEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "atomicNumberOrSymbol",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ElementEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ElementEntity",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"element\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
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
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id",
                    "atomicNumber",
                    "symbol",
                    "nameVi",
                    "nameEn",
                    "atomicMass",
                    "electronegativity",
                    "atomicRadiusPm",
                    "firstIonizationKjMol",
                    "period",
                    "group",
                    "groupLabel",
                    "block",
                    "category",
                    "commonOxidationStates"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createElement } from 'fastgeneralchemistry';\nimport { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst cl = createElement('el_chlorine', 'Cl');\nconst scene = buildBohrAtomScene(cl.atomicNumber);\nreturn {\n  scene,\n  metrics: [\n    { label: 'Ký hiệu', value: cl.symbol },\n    { label: 'Z', value: String(cl.atomicNumber) },\n    { label: 'Độ âm điện', value: String(cl.electronegativity) },\n    { label: 'Nhóm', value: cl.groupLabel },\n  ],\n  result: cl,\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "getElementData(identifier: number | string): ElementRecord",
                "parameters": [
                  {
                    "name": "identifier",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  }
                ],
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "atomicNumber",
                    "symbol",
                    "nameVi",
                    "nameEn",
                    "atomicMass",
                    "electronegativity",
                    "atomicRadiusPm",
                    "firstIonizationKjMol",
                    "period",
                    "group",
                    "groupLabel",
                    "block",
                    "category",
                    "commonOxidationStates"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { getElementData } from 'fastgeneralchemistry';\nreturn getElementData('Cu');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ElementRecord."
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
              "importSource": "package",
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
                "signature": "listElements(filter?: { readonly period?: number | undefined; readonly group?: number | undefined; readonly block?: ElementBlock | undefined; readonly category?: ElementCategory | undefined; }): readonly ElementRecord[]",
                "parameters": [
                  {
                    "name": "filter",
                    "type": "{ readonly period?: number | undefined; readonly group?: number | undefined; readonly block?: ElementBlock | undefined; readonly category?: ElementCategory | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "readonly ElementRecord[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly ElementRecord[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { listElements } from 'fastgeneralchemistry';\nreturn listElements({ period: 3 }).map((e) => e.symbol);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ElementRecord[]."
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
              "importSource": "package",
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
                "signature": "locateInPeriodicTable(atomicNumberOrSymbol: number | string): PeriodicLocationResult",
                "parameters": [
                  {
                    "name": "atomicNumberOrSymbol",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PeriodicLocationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PeriodicLocationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"periodic-location\""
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
                    "type": "\"metalloid\" | \"noble-gas\" | \"metal\" | \"nonmetal\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "atomicNumber",
                    "symbol",
                    "nameVi",
                    "cell",
                    "period",
                    "group",
                    "groupLabel",
                    "block",
                    "category",
                    "metallicType",
                    "highestOxidationState",
                    "highestOxideFormula",
                    "highestHydroxideFormula",
                    "oxideAcidBaseCharacter"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { locateInPeriodicTable } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst items = ['Na', 'Al', 'Si', 'P', 'S', 'Cl'].map((s) => locateInPeriodicTable(s));\nconst rows = items.map((x) => ({\n  symbol: x.symbol,\n  Z: x.cell,\n  period: x.period,\n  group: x.groupLabel,\n  block: x.block,\n  oxide: x.highestOxideFormula ?? '-',\n  hydroxide: x.highestHydroxideFormula ?? '-',\n  character: x.oxideAcidBaseCharacter,\n}));\n\nreturn {\n  metrics: [\n    { label: 'S (ô / chu kỳ / nhóm)', value: `${items[4].cell} / ${items[4].period} / ${items[4].groupLabel}` },\n    { label: 'Oxide cao nhất của S', value: items[4].highestOxideFormula },\n    { label: 'Hydroxide cao nhất', value: items[4].highestHydroxideFormula },\n  ],\n  table: toTable(rows, { title: 'Oxide & Hydroxide cao nhất của các nguyên tố Chu kỳ 3' }),\n  result: items,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PeriodicLocationResult."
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
              "importSource": "package",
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
                "signature": "comparePeriodicTrends(identifiers: readonly (number | string)[]): PeriodicTrendComparison",
                "parameters": [
                  {
                    "name": "identifiers",
                    "type": "readonly (number | string)[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PeriodicTrendComparison"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PeriodicTrendComparison",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"periodic-trend-comparison\""
                  },
                  {
                    "name": "elements",
                    "type": "readonly { readonly symbol: string; readonly atomicNumber: number; readonly period: number; readonly group: number; readonly atomicRadiusPm: number; readonly electronegativity: number | null; readonly firstIonizationKjMol: number; readonly oxideCharacter: \"neutral\" | \"basic\" | \"amphoteric\" | \"acidic\"; }[]"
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
                  },
                  {
                    "name": "nonmetallicCharacterOrderAscending",
                    "type": "readonly string[]"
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
                    "elements",
                    "radiusOrderAscending",
                    "electronegativityOrderAscending",
                    "ionizationOrderAscending",
                    "metallicCharacterOrderAscending",
                    "nonmetallicCharacterOrderAscending",
                    "summary"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { comparePeriodicTrends } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst cmp = comparePeriodicTrends(['Na', 'Mg', 'Al', 'P', 'Cl']);\nreturn {\n  metrics: [\n    { label: 'Bán kính tăng dần', value: cmp.radiusOrderAscending.join(' < ') },\n    { label: 'Độ âm điện tăng dần', value: cmp.electronegativityOrderAscending.join(' < ') },\n    { label: 'Tính kim loại tăng dần', value: cmp.metallicCharacterOrderAscending.join(' < ') },\n  ],\n  table: toTable(cmp.elements, { title: 'So sánh thông số tuần hoàn (Na → Cl)' }),\n  result: cmp,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PeriodicTrendComparison."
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
              "importSource": "package",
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
                "signature": "createElectronConfig(id: Identifier, atomicNumberOrSymbol: number | string, charge?: number): ElectronConfigEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "atomicNumberOrSymbol",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "charge",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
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
                    "type": "readonly { readonly shell: string; readonly n: number; readonly electrons: number; }[]"
                  },
                  {
                    "name": "subshells",
                    "type": "readonly SubshellOccupancy[]"
                  },
                  {
                    "name": "valenceElectrons",
                    "type": "number"
                  },
                  {
                    "name": "outermostElectrons",
                    "type": "number"
                  },
                  {
                    "name": "unpairedElectrons",
                    "type": "number"
                  },
                  {
                    "name": "lastSubshell",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "atomicNumber",
                    "symbol",
                    "charge",
                    "totalElectrons",
                    "isException",
                    "fullNotation",
                    "condensedNotation",
                    "shells",
                    "shellLabels",
                    "subshells",
                    "valenceElectrons",
                    "outermostElectrons",
                    "unpairedElectrons",
                    "lastSubshell",
                    "magneticProperty",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createElectronConfig } from 'fastgeneralchemistry';\nimport { buildOrbitalBoxScene } from 'fastgeneralchemistry/ir';\n\nconst fe3 = createElectronConfig('ec_fe3_plus', 'Fe', 3);\nconst scene = buildOrbitalBoxScene('Fe', { charge: 3 });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Cấu hình Fe³⁺', value: fe3.condensedNotation },\n    { label: 'Tổng số e', value: String(fe3.totalElectrons) },\n    { label: 'e độc thân', value: String(fe3.unpairedElectrons) },\n    { label: 'Từ tính', value: fe3.magneticProperty },\n  ],\n  result: fe3,\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "computeElectronConfiguration(atomicNumberOrSymbol: number | string, charge?: number): ElectronConfigEntity",
                "parameters": [
                  {
                    "name": "atomicNumberOrSymbol",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "charge",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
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
                    "type": "readonly { readonly shell: string; readonly n: number; readonly electrons: number; }[]"
                  },
                  {
                    "name": "subshells",
                    "type": "readonly SubshellOccupancy[]"
                  },
                  {
                    "name": "valenceElectrons",
                    "type": "number"
                  },
                  {
                    "name": "outermostElectrons",
                    "type": "number"
                  },
                  {
                    "name": "unpairedElectrons",
                    "type": "number"
                  },
                  {
                    "name": "lastSubshell",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "atomicNumber",
                    "symbol",
                    "charge",
                    "totalElectrons",
                    "isException",
                    "fullNotation",
                    "condensedNotation",
                    "shells",
                    "shellLabels",
                    "subshells",
                    "valenceElectrons",
                    "outermostElectrons",
                    "unpairedElectrons",
                    "lastSubshell",
                    "magneticProperty",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeElectronConfiguration } from 'fastgeneralchemistry';\nimport { buildOrbitalBoxScene } from 'fastgeneralchemistry/ir';\n\nconst cr = computeElectronConfiguration(24);\nconst scene = buildOrbitalBoxScene(24);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Cấu hình thu gọn Cr', value: cr.condensedNotation },\n    { label: 'Ngoại lệ bán bão hòa', value: String(cr.isException) },\n    { label: 'Số e độc thân', value: String(cr.unpairedElectrons) },\n    { label: 'Phân bố lớp', value: cr.shells.join(' / ') },\n  ],\n  result: cr,\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "createMolecule(id: Identifier, formula: string, options?: { readonly name?: string | undefined; readonly bonds?: readonly MoleculeBond[] | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): MoleculeEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "formula",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly name?: string | undefined; readonly bonds?: readonly MoleculeBond[] | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MoleculeEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"molecule\""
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
                    "charge",
                    "composition",
                    "molarMass",
                    "massPercent",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMolecule } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst glucose = createMolecule('mol_glucose', 'C6H12O6', { name: 'Glucose' });\nconst rows = glucose.composition.map((a) => ({\n  symbol: a.symbol,\n  count: a.count,\n  atomicMass: a.atomicMass,\n  massPercent: glucose.massPercent[a.symbol],\n}));\n\nreturn {\n  metrics: [\n    { label: 'Công thức', value: glucose.formula },\n    { label: 'Phân tử khối M', value: glucose.molarMass.toFixed(3), unit: 'g/mol' },\n    { label: '%C', value: String(glucose.massPercent.C), unit: '%' },\n    { label: '%O', value: String(glucose.massPercent.O), unit: '%' },\n  ],\n  table: toTable(rows, { title: 'Thành phần khối lượng Glucose (C6H12O6)' }),\n  result: glucose,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MoleculeEntity."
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
              "importSource": "package",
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
                "signature": "parseChemicalFormula(rawFormula: string): ParsedFormula",
                "parameters": [
                  {
                    "name": "rawFormula",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "baseFormula",
                    "charge",
                    "counts"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { parseChemicalFormula } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst hydrate = parseChemicalFormula('CuSO4·5H2O');\nconst permanganate = parseChemicalFormula('MnO4-');\nconst dichromate = parseChemicalFormula('Cr2O7^2-');\n\nconst rows = Object.entries(hydrate.counts).map(([element, atoms]) => ({ element, atoms }));\nreturn {\n  metrics: [\n    { label: 'CuSO4·5H2O (số O)', value: String(hydrate.counts.O) },\n    { label: 'Điện tích MnO4-', value: String(permanganate.charge) },\n    { label: 'Điện tích Cr2O7^2-', value: String(dichromate.charge) },\n  ],\n  table: toTable(rows, { title: 'Thành phần nguyên tử trong CuSO4·5H2O' }),\n  result: { hydrate, permanganate, dichromate },\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ParsedFormula."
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
              "importSource": "package",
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
                "signature": "classifyChemicalBond(elementA: number | string, elementB: number | string, options?: { readonly isCoordinate?: boolean | undefined; }): ChemicalBondAnalysis",
                "parameters": [
                  {
                    "name": "elementA",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "elementB",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly isCoordinate?: boolean | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ChemicalBondAnalysis"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ChemicalBondAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"bond-analysis\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "elementA",
                    "elementB",
                    "chiA",
                    "chiB",
                    "deltaChi",
                    "classification",
                    "ionicCharacterPercent",
                    "partialPositive",
                    "partialNegative",
                    "coordinateBondPossible",
                    "explanation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { classifyChemicalBond } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst pairs = [\n  classifyChemicalBond('Na', 'Cl'),\n  classifyChemicalBond('H', 'Cl'),\n  classifyChemicalBond('C', 'H'),\n  classifyChemicalBond('N', 'H', { isCoordinate: true }),\n];\nconst rows = pairs.map((b) => ({\n  bond: `${b.elementA}-${b.elementB}`,\n  deltaChi: b.deltaChi,\n  type: b.classification,\n  ionicPct: b.ionicCharacterPercent,\n  negativeEnd: b.partialNegative ?? '-',\n}));\n\nreturn {\n  metrics: [\n    { label: 'Na–Cl (Δχ)', value: `${pairs[0].deltaChi} (${pairs[0].classification})` },\n    { label: 'H–Cl (Δχ)', value: `${pairs[1].deltaChi} (${pairs[1].classification})` },\n    { label: 'C–H (Δχ)', value: `${pairs[2].deltaChi} (${pairs[2].classification})` },\n  ],\n  table: toTable(rows, { title: 'Phân loại liên kết theo hiệu độ âm điện Δχ' }),\n  result: pairs,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ChemicalBondAnalysis."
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
              "importSource": "package",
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
                "signature": "analyzeLewisAndVsepr(formula: string): LewisVseprResult",
                "parameters": [
                  {
                    "name": "formula",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "LewisVseprResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LewisVseprResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lewis-vsepr\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "formula",
                    "centralAtom",
                    "surroundingAtoms",
                    "totalValenceElectrons",
                    "bondingPairs",
                    "lonePairsOnCentral",
                    "stericNumber",
                    "axNotation",
                    "hybridization",
                    "electronGeometry",
                    "molecularGeometry",
                    "idealBondAngleDeg",
                    "followsOctet",
                    "octetNote",
                    "isPolar",
                    "bondOrders",
                    "lewisAscii"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeLewisAndVsepr } from 'fastgeneralchemistry';\nimport { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\n\nconst nh3 = analyzeLewisAndVsepr('NH3');\nconst scene = buildMoleculeGeometryScene('NH3');\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Ký hiệu VSEPR', value: nh3.axNotation },\n    { label: 'Hình học phân tử', value: nh3.molecularGeometry },\n    { label: 'Lai hóa', value: nh3.hybridization },\n    { label: 'Góc liên kết', value: `${nh3.idealBondAngleDeg}°` },\n  ],\n  result: nh3,\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "analyzeIntermolecularForces(formulas: readonly string[]): IntermolecularAnalysisResult",
                "parameters": [
                  {
                    "name": "formulas",
                    "type": "readonly string[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "IntermolecularAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IntermolecularAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"intermolecular-analysis\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "entries",
                    "boilingPointOrderAscending",
                    "explanation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeIntermolecularForces } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst res = analyzeIntermolecularForces(['CH4', 'H2S', 'NH3', 'HF', 'H2O']);\nconst rows = res.entries.map((e) => ({\n  formula: e.formula,\n  M: e.molarMass,\n  hBond: e.hasIntermolecularHBond ? 'Có' : 'Không',\n  force: e.dominantForce,\n  bpC: e.estimatedBoilingPointC,\n  solubility: e.waterSolubility,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Thứ tự t°_s tăng dần', value: res.boilingPointOrderAscending.join(' < ') },\n  ],\n  table: toTable(rows, { title: 'So sánh liên kết Hydrogen & Van der Waals' }),\n  result: res,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IntermolecularAnalysisResult."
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
              "importSource": "package",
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
                "signature": "createChemicalEquation(id: Identifier, spec: { readonly reactants: readonly { readonly formula: string; readonly coefficient?: number | undefined; readonly state?: 's' | 'l' | 'g' | 'aq' | undefined; }[]; readonly products: readonly { readonly formula: string; readonly coefficient?: number | undefined; readonly state?: 's' | 'l' | 'g' | 'aq' | undefined; }[]; readonly reversible?: boolean | undefined; }): ChemicalEquationEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "spec",
                    "type": "{ readonly reactants: readonly { readonly formula: string; readonly coefficient?: number | undefined; readonly state?: 's' | 'l' | 'g' | 'aq' | undefined; }[]; readonly products: readonly { readonly formula: string; readonly coefficient?: number | undefined; readonly state?: 's' | 'l' | 'g' | 'aq' | undefined; }[]; readonly reversible?: boolean | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ChemicalEquationEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"chemical-equation\""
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
                    "reactants",
                    "products",
                    "reversible",
                    "balanced",
                    "display",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createChemicalEquation } from 'fastgeneralchemistry';\n\nconst haber = createChemicalEquation('eq_haber', {\n  reactants: [\n    { formula: 'N2', coefficient: 1, state: 'g' },\n    { formula: 'H2', coefficient: 3, state: 'g' },\n  ],\n  products: [{ formula: 'NH3', coefficient: 2, state: 'g' }],\n  reversible: true,\n});\n\nreturn {\n  metrics: [\n    { label: 'Phương trình', value: haber.display },\n    { label: 'Đã cân bằng', value: String(haber.balanced) },\n    { label: 'Thuận nghịch', value: String(haber.reversible) },\n  ],\n  result: haber,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ChemicalEquationEntity."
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
              "importSource": "package",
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
                "signature": "computeOxidationStates(formula: string, overrideCharge?: number): OxidationStateResult",
                "parameters": [
                  {
                    "name": "formula",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "overrideCharge",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "OxidationStateResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "OxidationStateResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"oxidation-states\""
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
                    "type": "readonly { readonly symbol: string; readonly count: number; readonly oxidationState: number; readonly display: string; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "formula",
                    "totalCharge",
                    "states",
                    "exactStates",
                    "breakdown"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeOxidationStates } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst samples = ['KMnO4', 'K2Cr2O7', 'NH4NO3', 'FeS2', 'Fe3O4'].map((f) => computeOxidationStates(f));\nconst rows = samples.flatMap((s) =>\n  s.breakdown.map((b) => ({\n    formula: s.formula,\n    element: b.symbol,\n    atoms: b.count,\n    oxidationState: b.display,\n  })),\n);\n\nreturn {\n  metrics: [\n    { label: 'Mn trong KMnO4', value: '+7' },\n    { label: 'Cr trong K2Cr2O7', value: '+6' },\n    { label: 'Fe trong Fe3O4', value: '+8/3 (≈ 2.67)' },\n  ],\n  table: toTable(rows, { title: 'Bảng số oxi hóa các hợp chất điển hình' }),\n  result: samples,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả OxidationStateResult."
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
              "importSource": "package",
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
                "signature": "balanceRedoxEquation(equation: string, options?: { readonly medium?: 'neutral' | 'acidic' | 'basic' | undefined; }): BalancedRedoxResult",
                "parameters": [
                  {
                    "name": "equation",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly medium?: 'neutral' | 'acidic' | 'basic' | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "BalancedRedoxResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BalancedRedoxResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"balanced-redox\""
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
                    "type": "\"neutral\" | \"basic\" | \"acidic\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "inputEquation",
                    "balancedEquation",
                    "medium",
                    "isRedox",
                    "isDisproportionation",
                    "reducingAgent",
                    "oxidizingAgent",
                    "totalElectronsTransferred",
                    "halfReactions",
                    "reactants",
                    "products"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { balanceRedoxEquation } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst r1 = balanceRedoxEquation('Cu + HNO3 -> Cu(NO3)2 + NO + H2O');\nconst r2 = balanceRedoxEquation('MnO4- + Fe2+ -> Mn2+ + Fe3+', { medium: 'acidic' });\nconst r3 = balanceRedoxEquation('Cl2 + NaOH -> NaCl + NaClO + H2O');\n\nconst rows = [r1, r2, r3].map((r) => ({\n  balanced: r.balancedEquation,\n  reductant: r.reducingAgent ?? '-',\n  oxidant: r.oxidizingAgent ?? '-',\n  electrons: r.totalElectronsTransferred,\n  disprop: r.isDisproportionation ? 'Tự oxh–khử' : 'Thường',\n}));\n\nreturn {\n  metrics: [\n    { label: 'Cu + HNO3', value: r1.balancedEquation },\n    { label: 'Ion môi trường acid', value: r2.balancedEquation },\n    { label: 'Tự oxi hóa–khử', value: r3.balancedEquation },\n  ],\n  table: toTable(rows, { title: 'Kết quả cân bằng oxi hóa–khử tự động' }),\n  result: { r1, r2, r3 },\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả BalancedRedoxResult."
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
              "importSource": "package",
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
                "signature": "createReactionThermodynamics(id: Identifier, spec: { readonly equation: string; readonly deltaH298Kj: number; readonly activationEnergyKj?: number | undefined; readonly catalyzedEaKj?: number | undefined; readonly deltaS298J?: number | undefined; }): ReactionThermodynamicsEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "spec",
                    "type": "{ readonly equation: string; readonly deltaH298Kj: number; readonly activationEnergyKj?: number | undefined; readonly catalyzedEaKj?: number | undefined; readonly deltaS298J?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ReactionThermodynamicsEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                    "type": "\"exothermic\" | \"endothermic\" | \"thermoneutral\""
                  },
                  {
                    "name": "kind",
                    "type": "\"reaction-thermodynamics\""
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
                    "equation",
                    "deltaH298Kj",
                    "reactionType",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createReactionThermodynamics } from 'fastgeneralchemistry';\nimport { buildEnergyProfileScene } from 'fastgeneralchemistry/ir';\n\nconst rxn = createReactionThermodynamics('thermo_haber', {\n  equation: 'N2(g) + 3H2(g) ⇌ 2NH3(g)',\n  deltaH298Kj: -91.8,\n  activationEnergyKj: 230,\n  catalyzedEaKj: 95,\n});\nconst scene = buildEnergyProfileScene({\n  title: rxn.equation,\n  deltaHKj: rxn.deltaH298Kj,\n  eaUncatalyzedKj: rxn.activationEnergyKj,\n  eaCatalyzedKj: rxn.catalyzedEaKj,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'ΔrH°₂₉₈', value: String(rxn.deltaH298Kj), unit: 'kJ' },\n    { label: 'Loại phản ứng', value: rxn.reactionType },\n    { label: 'Ea (không xt)', value: String(rxn.activationEnergyKj), unit: 'kJ/mol' },\n    { label: 'Ea (có xúc tác Fe)', value: String(rxn.catalyzedEaKj), unit: 'kJ/mol' },\n  ],\n  result: rxn,\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "computeReactionEnthalpy(input: EnthalpyInput): EnthalpyReactionResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "EnthalpyInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "EnthalpyReactionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EnthalpyReactionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-enthalpy\""
                  },
                  {
                    "name": "method",
                    "type": "\"formation\" | \"bond-energy\" | \"hess\""
                  },
                  {
                    "name": "deltaH298Kj",
                    "type": "number"
                  },
                  {
                    "name": "reactionType",
                    "type": "\"exothermic\" | \"endothermic\" | \"thermoneutral\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "method",
                    "deltaH298Kj",
                    "reactionType",
                    "molesReacted",
                    "heatTransferredKj",
                    "formulaDisplay",
                    "steps"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeReactionEnthalpy } from 'fastgeneralchemistry';\nimport { buildEnergyProfileScene } from 'fastgeneralchemistry/ir';\n\nconst combustion = computeReactionEnthalpy({\n  method: 'formation',\n  reactants: [\n    { species: 'CH4(g)', coefficient: 1 },\n    { species: 'O2(g)', coefficient: 2 },\n  ],\n  products: [\n    { species: 'CO2(g)', coefficient: 1 },\n    { species: 'H2O(l)', coefficient: 2 },\n  ],\n  molesReacted: 0.5,\n});\n\nconst scene = buildEnergyProfileScene({\n  title: 'Đốt cháy methane: CH4 + 2O2 → CO2 + 2H2O',\n  reactantsLabel: 'CH4 + 2O2',\n  productsLabel: 'CO2 + 2H2O',\n  deltaHKj: combustion.deltaH298Kj,\n  eaUncatalyzedKj: 150,\n  eaCatalyzedKj: 85,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'ΔrH°₂₉₈', value: String(combustion.deltaH298Kj), unit: 'kJ' },\n    { label: 'Loại phản ứng', value: combustion.reactionType },\n    { label: 'Nhiệt lượng (0.5 mol)', value: String(combustion.heatTransferredKj), unit: 'kJ' },\n  ],\n  result: combustion,\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "computeReactionRate(input: ReactionRateInput): ReactionRateResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ReactionRateInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ReactionRateResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ReactionRateResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-rate\""
                  },
                  {
                    "name": "mode",
                    "type": "\"average\" | \"rate-law\" | \"vant-hoff\" | \"arrhenius\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode",
                    "rate",
                    "factorNotes"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeReactionRate } from 'fastgeneralchemistry';\n\nconst law = computeReactionRate({\n  mode: 'rate-law',\n  rateConstantK: 0.25,\n  reactants: [\n    { name: 'NO', concentrationM: 0.4, order: 2 },\n    { name: 'O2', concentrationM: 0.5, order: 1 },\n  ],\n});\nconst vantHoff = computeReactionRate({ mode: 'vant-hoff', rateAtT1: 0.02, gamma: 2.5, t1C: 20, t2C: 50 });\nconst arrhenius = computeReactionRate({ mode: 'arrhenius', activationEnergyKj: 60, temperature1K: 300, temperature2K: 320, k1: 0.1 });\n\nreturn {\n  metrics: [\n    { label: 'Tốc độ tức thời v', value: law.rate.display },\n    { label: 'Van’t Hoff (20→50°C)', value: vantHoff.rate.display },\n    { label: 'Arrhenius k₂/k₁', value: String(arrhenius.rateRatio) },\n  ],\n  result: { law, vantHoff, arrhenius },\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ReactionRateResult."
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
              "importSource": "package",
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
                "signature": "computeChemicalEquilibrium(input: ChemicalEquilibriumInput): ChemicalEquilibriumResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ChemicalEquilibriumInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ChemicalEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ChemicalEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"chemical-equilibrium\""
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
                    "type": "\"forward\" | \"reverse\" | \"at-equilibrium\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "kc",
                    "kp",
                    "deltaN",
                    "reactionQuotientQ",
                    "direction",
                    "extentX",
                    "yieldPercent",
                    "iceTable"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeChemicalEquilibrium } from 'fastgeneralchemistry';\nimport { buildKineticsEquilibriumScene } from 'fastgeneralchemistry/ir';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst eq = computeChemicalEquilibrium({\n  reactants: [\n    { species: 'H2', coefficient: 1, initialM: 1.0 },\n    { species: 'I2', coefficient: 1, initialM: 1.0 },\n  ],\n  products: [{ species: 'HI', coefficient: 2, initialM: 0 }],\n  kc: 64,\n  temperatureK: 700,\n});\n\nconst scene = buildKineticsEquilibriumScene({\n  reactantLabel: 'H2 / I2',\n  productLabel: 'HI',\n  initialReactantM: 1.0,\n  equilibriumReactantM: eq.iceTable[0].equilibrium,\n  equilibriumProductM: eq.iceTable[2].equilibrium,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Chiều diễn biến', value: eq.direction },\n    { label: 'Mức độ phản ứng x', value: String(eq.extentX), unit: 'M' },\n    { label: 'Hiệu suất H', value: String(eq.yieldPercent), unit: '%' },\n    { label: 'Kp (bar)', value: String(eq.kp) },\n  ],\n  table: toTable(eq.iceTable, { title: 'Bảng ICE (Ban đầu – Phản ứng – Cân bằng)' }),\n  result: eq,\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "predictLeChatelierShift(spec: { readonly deltaHKj: number; readonly deltaNGas: number; readonly disturbance: 'increase-reactant' | 'decrease-reactant' | 'increase-product' | 'decrease-product' | 'increase-pressure' | 'decrease-pressure' | 'increase-temperature' | 'decrease-temperature' | 'add-catalyst'; }): LeChatelierResult",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly deltaHKj: number; readonly deltaNGas: number; readonly disturbance: 'increase-reactant' | 'decrease-reactant' | 'increase-product' | 'decrease-product' | 'increase-pressure' | 'decrease-pressure' | 'increase-temperature' | 'decrease-temperature' | 'add-catalyst'; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "LeChatelierResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LeChatelierResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"le-chatelier\""
                  },
                  {
                    "name": "disturbance",
                    "type": "string"
                  },
                  {
                    "name": "shift",
                    "type": "\"forward\" | \"reverse\" | \"no-shift\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "disturbance",
                    "shift",
                    "kChanged",
                    "explanation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { predictLeChatelierShift } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst cases = ['increase-pressure', 'increase-temperature', 'decrease-temperature', 'add-catalyst'].map((d) =>\n  predictLeChatelierShift({ deltaHKj: -92, deltaNGas: -2, disturbance: d }),\n);\n\nreturn {\n  metrics: [\n    { label: 'Tăng áp suất (Haber)', value: cases[0].shift },\n    { label: 'Tăng nhiệt độ', value: cases[1].shift },\n    { label: 'Thêm xúc tác Fe', value: cases[3].shift },\n  ],\n  table: toTable(cases, { title: 'Nguyên lý Le Chatelier cho tổng hợp NH3 (ΔrH = -92 kJ, Δn = -2)' }),\n  result: cases,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LeChatelierResult."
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
              "importSource": "package",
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
                "signature": "createAqueousSolution(id: Identifier, spec: { readonly soluteFormula: string; readonly soluteKind: SoluteKind; readonly molarity: number; readonly volumeL?: number | undefined; readonly ka?: number | undefined; readonly kb?: number | undefined; readonly conjugateMolarity?: number | undefined; readonly temperatureK?: number | undefined; }): AqueousSolutionEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "spec",
                    "type": "{ readonly soluteFormula: string; readonly soluteKind: SoluteKind; readonly molarity: number; readonly volumeL?: number | undefined; readonly ka?: number | undefined; readonly kb?: number | undefined; readonly conjugateMolarity?: number | undefined; readonly temperatureK?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AqueousSolutionEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"aqueous-solution\""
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
                    "soluteFormula",
                    "soluteKind",
                    "molarity",
                    "volumeL",
                    "temperatureK",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createAqueousSolution, computeAqueousPh } from 'fastgeneralchemistry';\n\nconst sol = createAqueousSolution('sol_acetic', {\n  soluteFormula: 'CH3COOH',\n  soluteKind: 'weak-acid',\n  molarity: 0.1,\n  volumeL: 0.25,\n  ka: 1.75e-5,\n});\nconst ph = computeAqueousPh({ mode: 'weak-acid', concentrationM: sol.molarity, ka: sol.ka });\n\nreturn {\n  metrics: [\n    { label: 'Chất tan', value: sol.soluteFormula },\n    { label: 'Nồng độ C_M', value: String(sol.molarity), unit: 'M' },\n    { label: 'pH tính được', value: String(ph.pH) },\n    { label: 'Độ điện li α', value: String(ph.ionizationPercent), unit: '%' },\n  ],\n  result: { sol, ph },\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AqueousSolutionEntity."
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
              "importSource": "package",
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
                "signature": "computeAqueousPh(input: AqueousPhInput): AqueousPhResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "AqueousPhInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AqueousPhResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AqueousPhResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"aqueous-ph\""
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
                    "type": "\"neutral\" | \"basic\" | \"acidic\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "pH",
                    "pOH",
                    "hPlusM",
                    "ohMinusM",
                    "regime",
                    "methodUsed"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeAqueousPh } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst strong = computeAqueousPh({ mode: 'strong-acid', concentrationM: 0.01 });\nconst weak = computeAqueousPh({ mode: 'weak-acid', concentrationM: 0.1, formula: 'CH3COOH' });\nconst buf = computeAqueousPh({ mode: 'buffer', acidMolarity: 0.15, conjugateBaseMolarity: 0.25, formula: 'CH3COOH' });\nconst mix = computeAqueousPh({ mode: 'mix-strong', acidConcentrationM: 0.1, acidVolumeL: 0.1, baseConcentrationM: 0.15, baseVolumeL: 0.1 });\n\nconst rows = [\n  { sample: 'HCl 0.01 M', pH: strong.pH, pOH: strong.pOH, regime: strong.regime },\n  { sample: 'CH3COOH 0.1 M', pH: weak.pH, pOH: weak.pOH, regime: weak.regime },\n  { sample: 'Đệm CH3COOH/CH3COO⁻', pH: buf.pH, pOH: buf.pOH, regime: buf.regime },\n  { sample: 'Trộn HCl + NaOH dư', pH: mix.pH, pOH: mix.pOH, regime: mix.regime },\n];\n\nreturn {\n  metrics: [\n    { label: 'pH HCl 0.01 M', value: String(strong.pH) },\n    { label: 'pH CH3COOH 0.1 M', value: String(weak.pH) },\n    { label: 'pH Dung dịch đệm', value: String(buf.pH) },\n    { label: 'pH Hỗn hợp trộn', value: String(mix.pH) },\n  ],\n  table: toTable(rows, { title: 'Kết quả tính pH các hệ dung dịch nước (25°C)' }),\n  result: { strong, weak, buf, mix },\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AqueousPhResult."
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
              "importSource": "package",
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
                "signature": "computeTitrationCurve(spec: { readonly analyteFormula: string; readonly analyteKind: 'strong-acid' | 'weak-acid'; readonly analyteMolarity: number; readonly analyteVolumeMl: number; readonly ka?: number | undefined; readonly titrantFormula?: string | undefined; readonly titrantMolarity: number; readonly maxVolumeMl?: number | undefined; readonly steps?: number | undefined; }): TitrationCurveResult",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly analyteFormula: string; readonly analyteKind: 'strong-acid' | 'weak-acid'; readonly analyteMolarity: number; readonly analyteVolumeMl: number; readonly ka?: number | undefined; readonly titrantFormula?: string | undefined; readonly titrantMolarity: number; readonly maxVolumeMl?: number | undefined; readonly steps?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "TitrationCurveResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TitrationCurveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"titration-curve\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "analyte",
                    "titrant",
                    "equivalenceVolumeMl",
                    "equivalencePh",
                    "halfEquivalenceVolumeMl",
                    "halfEquivalencePh",
                    "recommendedIndicator",
                    "points"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeTitrationCurve } from 'fastgeneralchemistry';\nimport { buildTitrationCurveScene } from 'fastgeneralchemistry/ir';\n\nconst spec = {\n  analyteFormula: 'CH3COOH',\n  analyteKind: 'weak-acid',\n  analyteMolarity: 0.1,\n  analyteVolumeMl: 25,\n  titrantMolarity: 0.1,\n};\nconst curve = computeTitrationCurve(spec);\nconst scene = buildTitrationCurveScene(spec);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'V tương đương', value: String(curve.equivalenceVolumeMl), unit: 'mL' },\n    { label: 'pH điểm tương đương', value: String(curve.equivalencePh) },\n    { label: 'pH tại V/2 (= pKa)', value: String(curve.halfEquivalencePh) },\n    { label: 'Chỉ thị đề xuất', value: curve.recommendedIndicator },\n  ],\n  result: curve,\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "createElectrochemicalCell(id: Identifier, spec: { readonly leftCouple: string | { readonly couple: string; readonly concentrationM?: number | undefined; readonly e0Volt?: number | undefined; readonly electrons?: number | undefined; }; readonly rightCouple: string | { readonly couple: string; readonly concentrationM?: number | undefined; readonly e0Volt?: number | undefined; readonly electrons?: number | undefined; }; readonly temperatureK?: number | undefined; }): ElectrochemicalCellEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "spec",
                    "type": "{ readonly leftCouple: string | { readonly couple: string; readonly concentrationM?: number | undefined; readonly e0Volt?: number | undefined; readonly electrons?: number | undefined; }; readonly rightCouple: string | { readonly couple: string; readonly concentrationM?: number | undefined; readonly e0Volt?: number | undefined; readonly electrons?: number | undefined; }; readonly temperatureK?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ElectrochemicalCellEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"electrochemical-cell\""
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
                    "anode",
                    "cathode",
                    "temperatureK",
                    "cellNotation",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createElectrochemicalCell, computeGalvaniCell } from 'fastgeneralchemistry';\nimport { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\n\nconst cell = createElectrochemicalCell('cell_daniell', {\n  leftCouple: { couple: 'Zn2+/Zn', concentrationM: 0.1 },\n  rightCouple: { couple: 'Cu2+/Cu', concentrationM: 1.0 },\n});\nconst calc = computeGalvaniCell(cell);\nconst scene = buildGalvaniCellScene({\n  anodeCouple: cell.anode.couple,\n  cathodeCouple: cell.cathode.couple,\n  anodeConcentrationM: cell.anode.concentrationM,\n  cathodeConcentrationM: cell.cathode.concentrationM,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Sơ đồ pin', value: cell.cellNotation },\n    { label: 'E°_pin', value: calc.e0CellVolt.toFixed(2), unit: 'V' },\n    { label: 'E_pin (Nernst)', value: calc.eCellVolt.toFixed(4), unit: 'V' },\n  ],\n  result: { cell, calc },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "computeGalvaniCell(input: ElectrochemicalCellEntity | { readonly preset: BatteryPresetId; } | { readonly anodeCouple: string; readonly cathodeCouple: string; readonly anodeConcentrationM?: number | undefined; readonly cathodeConcentrationM?: number | undefined; readonly temperatureK?: number | undefined; }): GalvaniCellResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ElectrochemicalCellEntity | { readonly preset: BatteryPresetId; } | { readonly anodeCouple: string; readonly cathodeCouple: string; readonly anodeConcentrationM?: number | undefined; readonly cathodeConcentrationM?: number | undefined; readonly temperatureK?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "GalvaniCellResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GalvaniCellResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"galvani-cell\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "anodeCouple",
                    "cathodeCouple",
                    "anodeReaction",
                    "cathodeReaction",
                    "overallReaction",
                    "cellNotation",
                    "electrons",
                    "e0CellVolt",
                    "eCellVolt",
                    "reactionQuotientQ",
                    "deltaG0Kj",
                    "electronFlow"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeGalvaniCell } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst presets = ['zn-cu', 'fuel-cell-h2-o2', 'lead-acid', 'li-ion'].map((p) => computeGalvaniCell({ preset: p }));\nconst rows = presets.map((c) => ({\n  name: c.presetName,\n  e0Volt: c.e0CellVolt,\n  electrons: c.electrons,\n  overall: c.overallReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Pin Zn–Cu', value: `${presets[0].e0CellVolt} V` },\n    { label: 'Pin nhiên liệu H2–O2', value: `${presets[1].e0CellVolt} V` },\n    { label: 'Ắc quy chì', value: `${presets[2].e0CellVolt} V` },\n    { label: 'Pin Li-ion', value: `${presets[3].e0CellVolt} V` },\n  ],\n  table: toTable(rows, { title: 'So sánh 4 nguồn điện hóa học tiêu biểu' }),\n  result: presets,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GalvaniCellResult."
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
              "importSource": "package",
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
                "signature": "predictRedoxSpontaneity(oxidizingCoupleKey: string, reducingCoupleKey: string): RedoxSpontaneityResult",
                "parameters": [
                  {
                    "name": "oxidizingCoupleKey",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "reducingCoupleKey",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "RedoxSpontaneityResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RedoxSpontaneityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"redox-spontaneity\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "oxidizingCouple",
                    "reducingCouple",
                    "e0CellVolt",
                    "deltaG0Kj",
                    "electrons",
                    "equilibriumConstantK",
                    "spontaneous",
                    "reactionDisplay"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { predictRedoxSpontaneity } from 'fastgeneralchemistry';\n\nconst rxn = predictRedoxSpontaneity('Fe3+/Fe2+', 'Cu2+/Cu');\nreturn {\n  metrics: [\n    { label: 'Tự diễn biến', value: String(rxn.spontaneous) },\n    { label: 'E°_phản ứng', value: rxn.e0CellVolt.toFixed(2), unit: 'V' },\n    { label: 'ΔG°₂₉₈', value: rxn.deltaG0Kj.toFixed(2), unit: 'kJ' },\n    { label: 'Phản ứng', value: rxn.reactionDisplay },\n  ],\n  result: rxn,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RedoxSpontaneityResult."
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
              "importSource": "package",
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
                "signature": "createElectrolyticCell(id: Identifier, spec: { readonly mode: 'molten' | 'aqueous'; readonly electrolyte: string; readonly molarity?: number | undefined; readonly volumeL?: number | undefined; readonly electrodeType?: 'inert' | 'active' | undefined; readonly anodeMaterial?: string | undefined; readonly cathodeMaterial?: string | undefined; readonly currentA: number; readonly timeSeconds: number; readonly efficiency?: number | undefined; }): ElectrolyticCellEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "spec",
                    "type": "{ readonly mode: 'molten' | 'aqueous'; readonly electrolyte: string; readonly molarity?: number | undefined; readonly volumeL?: number | undefined; readonly electrodeType?: 'inert' | 'active' | undefined; readonly anodeMaterial?: string | undefined; readonly cathodeMaterial?: string | undefined; readonly currentA: number; readonly timeSeconds: number; readonly efficiency?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ElectrolyticCellEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ElectrolyticCellEntity",
                "fields": [
                  {
                    "name": "mode",
                    "type": "\"molten\" | \"aqueous\""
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
                    "type": "\"inert\" | \"active\""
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
                  },
                  {
                    "name": "kind",
                    "type": "\"electrolytic-cell\""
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
                    "mode",
                    "electrolyte",
                    "electrodeType",
                    "anodeMaterial",
                    "cathodeMaterial",
                    "currentA",
                    "timeSeconds",
                    "efficiency",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createElectrolyticCell, computeElectrolysis } from 'fastgeneralchemistry';\nimport { buildElectrolyticCellScene } from 'fastgeneralchemistry/ir';\n\nconst tank = createElectrolyticCell('tank_cuso4', {\n  mode: 'aqueous',\n  electrolyte: 'CuSO4',\n  electrodeType: 'inert',\n  currentA: 5,\n  timeSeconds: 1930,\n  volumeL: 1.0,\n});\nconst res = computeElectrolysis(tank);\nconst scene = buildElectrolyticCellScene(tank);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Kim loại bám catot', value: `${res.metalMassGrams.toFixed(3)} g ${res.metalDepositedFormula}` },\n    { label: 'Khí ở anot (25°C)', value: res.gasAtAnode ? `${res.gasAtAnode.volumeL25C.toFixed(3)} L ${res.gasAtAnode.formula}` : 'Không' },\n    { label: 'pH sau điện phân', value: String(res.finalPh) },\n  ],\n  result: { tank, res },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "computeElectrolysis(input: ElectrolyticCellEntity | { readonly mode: 'molten' | 'aqueous'; readonly electrolyte: string; readonly currentA: number; readonly timeSeconds: number; readonly electrodeType?: 'inert' | 'active' | undefined; readonly molarity?: number | undefined; readonly volumeL?: number | undefined; readonly efficiency?: number | undefined; }): ElectrolysisResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ElectrolyticCellEntity | { readonly mode: 'molten' | 'aqueous'; readonly electrolyte: string; readonly currentA: number; readonly timeSeconds: number; readonly electrodeType?: 'inert' | 'active' | undefined; readonly molarity?: number | undefined; readonly volumeL?: number | undefined; readonly efficiency?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ElectrolysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ElectrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"electrolysis\""
                  },
                  {
                    "name": "mode",
                    "type": "\"molten\" | \"aqueous\""
                  },
                  {
                    "name": "electrolyte",
                    "type": "string"
                  },
                  {
                    "name": "electrodeType",
                    "type": "\"inert\" | \"active\""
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
                    "type": "{ readonly formula: string; readonly moles: number; readonly volumeL25C: number; } | null"
                  },
                  {
                    "name": "gasAtAnode",
                    "type": "{ readonly formula: string; readonly moles: number; readonly volumeL25C: number; } | null"
                  },
                  {
                    "name": "finalPh",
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
                    "electrolyte",
                    "electrodeType",
                    "chargeCoulombs",
                    "faradayMolesElectrons",
                    "cathodeHalfReaction",
                    "anodeHalfReaction",
                    "overallEquation",
                    "metalDepositedFormula",
                    "metalMassGrams",
                    "gasAtCathode",
                    "gasAtAnode",
                    "finalPh",
                    "notes"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeElectrolysis } from 'fastgeneralchemistry';\nimport { buildElectrolyticCellScene } from 'fastgeneralchemistry/ir';\n\nconst spec = {\n  mode: 'aqueous',\n  electrolyte: 'NaCl',\n  currentA: 9.6485,\n  timeSeconds: 1000,\n  volumeL: 1.0,\n};\nconst res = computeElectrolysis(spec);\nconst scene = buildElectrolyticCellScene(spec);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số mol e trao đổi', value: res.faradayMolesElectrons.toFixed(4), unit: 'mol' },\n    { label: 'Khí H₂ (catot)', value: `${res.gasAtCathode.volumeL25C.toFixed(3)} L` },\n    { label: 'Khí Cl₂ (anot)', value: `${res.gasAtAnode.volumeL25C.toFixed(3)} L` },\n    { label: 'pH dung dịch NaOH', value: String(res.finalPh) },\n  ],\n  result: res,\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "package",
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
                "signature": "convertUnit(value: number, from: UnitKind, to: UnitKind, options?: { readonly molarMass?: number | undefined; }): UnitConversionResult",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "from",
                    "type": "UnitKind",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "UnitKind",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly molarMass?: number | undefined; }",
                    "required": false,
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "input",
                    "from",
                    "to",
                    "value",
                    "display"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { convertUnit } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst c1 = convertUnit(25, 'C', 'K');\nconst c2 = convertUnit(1, 'atm', 'bar');\nconst c3 = convertUnit(100, 'kJ', 'kcal');\nconst c4 = convertUnit(9.8, 'g', 'mol', { molarMass: 98.079 });\n\nconst rows = [c1, c2, c3, c4].map((c) => ({ from: c.from, input: c.input, to: c.to, value: c.value }));\nreturn {\n  metrics: [\n    { label: '25 °C → K', value: String(c1.value), unit: 'K' },\n    { label: '1 atm → bar', value: String(c2.value), unit: 'bar' },\n    { label: '100 kJ → kcal', value: String(c3.value), unit: 'kcal' },\n    { label: '9.8 g H2SO4', value: c4.value.toFixed(4), unit: 'mol' },\n  ],\n  table: toTable(rows, { title: 'Bảng kết quả quy đổi đơn vị' }),\n  result: [c1, c2, c3, c4],\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả UnitConversionResult."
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
              "importSource": "/ir",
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
                "signature": "axesLayer(viewport: Viewport, themeId?: ThemeId, options?: { readonly grid?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly xTicks?: readonly number[] | undefined; readonly yTicks?: readonly number[] | undefined; }): SceneLayer",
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
                    "type": "{ readonly grid?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly xTicks?: readonly number[] | undefined; readonly yTicks?: readonly number[] | undefined; }",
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
              "exampleCode": "import { fitViewport, axesLayer, buildScene } from 'fastgeneralchemistry/ir';\nconst viewport = fitViewport({ x: [0, 25], y: [0, 14] }, { width: 560, height: 320 });\nconst axes = axesLayer(viewport, 'nordic-textbook', { xLabel: 'V NaOH (mL)', yLabel: 'pH' });\nreturn buildScene([axes], { width: 560, height: 320 });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "legendLayer(items: readonly { readonly label: string; readonly color: string; readonly dash?: readonly number[] | undefined; }[], viewport: Viewport, themeId?: ThemeId, options?: { readonly xFraction?: number | undefined; readonly yFraction?: number | undefined; }): SceneLayer",
                "parameters": [
                  {
                    "name": "items",
                    "type": "readonly { readonly label: string; readonly color: string; readonly dash?: readonly number[] | undefined; }[]",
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
                  },
                  {
                    "name": "options",
                    "type": "{ readonly xFraction?: number | undefined; readonly yFraction?: number | undefined; }",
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
              "exampleCode": "import { fitViewport, legendLayer, buildScene } from 'fastgeneralchemistry/ir';\nconst viewport = fitViewport({ x: [0, 10], y: [0, 1] }, { width: 520, height: 300 });\nconst legend = legendLayer([{ label: '[N2O4]', color: '#1d4ed8' }, { label: '[NO2]', color: '#b45309' }], viewport, 'ams-classic');\nreturn buildScene([legend], { width: 520, height: 300 });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                    "type": "(bounds: Bounds2D, padding?: Partial<ViewportPadding> | undefined) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: SceneLayer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(prim: Omit<{ readonly kind: \"line\"; readonly id: string; readonly from: Point2D; readonly to: Point2D; readonly stroke?: string | undefined; readonly width?: number | undefined; readonly dash?: readonly number[] | undefined; readonly arrowEnd?: boolean | undefined; readonly arrowStart?: boolean | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(prim: Omit<{ readonly kind: \"polyline\"; readonly id: string; readonly points: readonly Point2D[]; readonly stroke?: string | undefined; readonly fill?: string | undefined; readonly width?: number | undefined; readonly dash?: readonly number[] | undefined; readonly closed?: boolean | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(prim: Omit<{ readonly kind: \"circle\"; readonly id: string; readonly center: Point2D; readonly radius: number; readonly stroke?: string | undefined; readonly fill?: string | undefined; readonly width?: number | undefined; readonly dash?: readonly number[] | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(prim: Omit<{ readonly kind: \"rect\"; readonly id: string; readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly rx?: number | undefined; readonly stroke?: string | undefined; readonly fill?: string | undefined; readonly strokeWidth?: number | undefined; readonly dash?: readonly number[] | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArc",
                    "type": "(prim: Omit<{ readonly kind: \"arc\"; readonly id: string; readonly center: Point2D; readonly radius: number; readonly startAngle: number; readonly endAngle: number; readonly stroke?: string | undefined; readonly width?: number | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(prim: Omit<{ readonly kind: \"text\"; readonly id: string; readonly at: Point2D; readonly text: string; readonly latex?: string | undefined; readonly color?: string | undefined; readonly fontSize?: number | undefined; readonly fontWeight?: \"normal\" | \"medium\" | \"semibold\" | \"bold\" | undefined; readonly anchor?: \"start\" | \"middle\" | \"end\" | undefined; readonly baseline?: \"middle\" | \"top\" | \"bottom\" | undefined; readonly fontFamily?: \"sans\" | \"mono\" | undefined; }, \"kind\">) => SceneBuilder"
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
              "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\nconst points = Array.from({ length: 41 }, (_, i) => [i * 0.5, Math.exp(-0.09 * i)]);\nconst scene = createSceneBuilder({ width: 580, height: 320, theme: 'sgk-vietnam', showAxes: true, grid: true })\n  .setViewport({ x: [0, 20], y: [0, 1.1] })\n  .addPolyline({ id: 'decay', points, stroke: '#0369a1', strokeWidth: 2.6 })\n  .addText({ id: 'rate', at: [8, 0.72], text: 'Phản ứng bậc 1', latex: '[A]_t = [A]_0 e^{-kt}' })\n  .build();\nreturn { scene, latex: getSceneLatexLabels(scene).map((label) => label.latex) };",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "buildScene(layers: readonly SceneLayer[], options?: SceneBuilderOptions): SceneIR",
                "parameters": [
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]",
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
              "exampleCode": "import { buildScene, fitViewport, axesLayer } from 'fastgeneralchemistry/ir';\nconst viewport = fitViewport({ x: [0, 20], y: [0, 1.1] }, { width: 580, height: 320 });\nconst axes = axesLayer(viewport, 'sgk-vietnam', { xLabel: 't (s)', yLabel: '[A] (M)' });\nreturn buildScene([axes], { width: 580, height: 320, bounds: { x: [0, 20], y: [0, 1.1] } });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "buildBohrAtomScene(atomicNumberOrSymbol: number | string, options?: { readonly charge?: number | undefined; readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "atomicNumberOrSymbol",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly charge?: number | undefined; readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildBohrAtomScene('Mg', { theme: 'sgk-vietnam' });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Nguyên tố', value: 'Mg (Z = 12)' },\n    { label: 'Số lớp SceneIR', value: String(scene.layers.length) },\n    { label: 'Các lớp', value: scene.layers.map((l) => l.id).join(' → ') },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "buildOrbitalBoxScene(atomicNumberOrSymbol: number | string, options?: { readonly charge?: number | undefined; readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "atomicNumberOrSymbol",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly charge?: number | undefined; readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { buildOrbitalBoxScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildOrbitalBoxScene('O', { theme: 'sgk-vietnam' });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Nguyên tố', value: 'O (Z = 8)' },\n    { label: 'Layers', value: scene.layers.map((l) => l.id).join(', ') },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "buildMoleculeGeometryScene(formula: string, options?: { readonly showHydrogenBond?: boolean | undefined; readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "formula",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly showHydrogenBond?: boolean | undefined; readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildMoleculeGeometryScene('H2O', { showHydrogenBond: true, theme: 'sgk-vietnam' });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Phân tử', value: 'H2O (chữ V, 104.5°)' },\n    { label: 'Liên kết Hydrogen', value: 'Đang hiển thị (δ⁺···δ⁻)' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "buildEnergyProfileScene(spec: { readonly title?: string | undefined; readonly reactantsLabel?: string | undefined; readonly productsLabel?: string | undefined; readonly deltaHKj: number; readonly eaUncatalyzedKj: number; readonly eaCatalyzedKj?: number | undefined; }, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly title?: string | undefined; readonly reactantsLabel?: string | undefined; readonly productsLabel?: string | undefined; readonly deltaHKj: number; readonly eaUncatalyzedKj: number; readonly eaCatalyzedKj?: number | undefined; }",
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
              "exampleCode": "import { buildEnergyProfileScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildEnergyProfileScene(\n  {\n    title: 'Phân hủy H2O2 (tỏa nhiệt, xúc tác MnO2)',\n    reactantsLabel: '2H2O2(aq)',\n    productsLabel: '2H2O(l) + O2(g)',\n    deltaHKj: -196,\n    eaUncatalyzedKj: 75,\n    eaCatalyzedKj: 49,\n  },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'ΔrH°₂₉₈', value: '-196 kJ (Tỏa nhiệt)' },\n    { label: 'Giảm Ea nhờ xúc tác', value: '75 → 49 kJ/mol' },\n  ],\n  result: { layers: scene.layers.map((l) => l.id), latexLabels: scene.latexLabels },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "buildKineticsEquilibriumScene(spec: { readonly reactantLabel: string; readonly productLabel: string; readonly initialReactantM: number; readonly equilibriumReactantM: number; readonly equilibriumProductM: number; readonly rateConstant?: number | undefined; readonly maxTime?: number | undefined; }, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly reactantLabel: string; readonly productLabel: string; readonly initialReactantM: number; readonly equilibriumReactantM: number; readonly equilibriumProductM: number; readonly rateConstant?: number | undefined; readonly maxTime?: number | undefined; }",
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
              "exampleCode": "import { buildKineticsEquilibriumScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildKineticsEquilibriumScene({\n  reactantLabel: 'N2O4',\n  productLabel: 'NO2',\n  initialReactantM: 1.0,\n  equilibriumReactantM: 0.35,\n  equilibriumProductM: 1.3,\n  rateConstant: 0.32,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: '[N2O4] cân bằng', value: '0.35 M' },\n    { label: '[NO2] cân bằng', value: '1.30 M' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label) },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "buildTitrationCurveScene(spec: { readonly analyteFormula: string; readonly analyteKind: 'strong-acid' | 'weak-acid'; readonly analyteMolarity: number; readonly analyteVolumeMl: number; readonly ka?: number | undefined; readonly titrantFormula?: string | undefined; readonly titrantMolarity: number; }, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly analyteFormula: string; readonly analyteKind: 'strong-acid' | 'weak-acid'; readonly analyteMolarity: number; readonly analyteVolumeMl: number; readonly ka?: number | undefined; readonly titrantFormula?: string | undefined; readonly titrantMolarity: number; }",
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
              "exampleCode": "import { buildTitrationCurveScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildTitrationCurveScene(\n  {\n    analyteFormula: 'HCl',\n    analyteKind: 'strong-acid',\n    analyteMolarity: 0.1,\n    analyteVolumeMl: 25,\n    titrantMolarity: 0.1,\n  },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Hệ chuẩn độ', value: '25 mL HCl 0.1 M + NaOH 0.1 M' },\n    { label: 'Điểm tương đương', value: 'V = 25 mL, pH = 7.00' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "buildGalvaniCellScene(spec?: { readonly anodeCouple?: string | undefined; readonly cathodeCouple?: string | undefined; readonly anodeConcentrationM?: number | undefined; readonly cathodeConcentrationM?: number | undefined; }, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly anodeCouple?: string | undefined; readonly cathodeCouple?: string | undefined; readonly anodeConcentrationM?: number | undefined; readonly cathodeConcentrationM?: number | undefined; }",
                    "required": false,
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
              "exampleCode": "import { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildGalvaniCellScene(\n  { anodeCouple: 'Fe2+/Fe', cathodeCouple: 'Ag+/Ag', anodeConcentrationM: 1.0, cathodeConcentrationM: 1.0 },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Cặp pin', value: 'Fe – Ag' },\n    { label: 'E°_pin', value: '1.24 V' },\n    { label: 'Số lớp trình chiếu', value: String(scene.layers.length) },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                "signature": "buildElectrolyticCellScene(spec: { readonly mode: 'molten' | 'aqueous'; readonly electrolyte: string; readonly currentA: number; readonly timeSeconds: number; readonly electrodeType?: 'inert' | 'active' | undefined; }, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly mode: 'molten' | 'aqueous'; readonly electrolyte: string; readonly currentA: number; readonly timeSeconds: number; readonly electrodeType?: 'inert' | 'active' | undefined; }",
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
              "exampleCode": "import { buildElectrolyticCellScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildElectrolyticCellScene(\n  { mode: 'aqueous', electrolyte: 'CuSO4', electrodeType: 'active', currentA: 3.5, timeSeconds: 3600 },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Ứng dụng', value: 'Mạ đồng / Tinh luyện đồng (dương cực tan)' },\n    { label: 'Dòng điện & thời gian', value: '3.5 A trong 3600 s' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/canvas",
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
              "exampleCode": "import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\nimport { renderCanvas } from 'fastgeneralchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildBohrAtomScene('Fe', { theme: 'blueprint-cad' });\nreturn { summary: renderCanvas(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/canvas",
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
              "exampleCode": "import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\nimport { CanvasDriver } from 'fastgeneralchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildBohrAtomScene('Na');\nconst driver = new CanvasDriver({ scale: 2, background: '#ffffff' });\nreturn { summary: driver.render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/ir",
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
                "signature": "fitViewport(bounds: Bounds2D, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<ViewportPadding> | undefined; }): Viewport",
                "parameters": [
                  {
                    "name": "bounds",
                    "type": "Bounds2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<ViewportPadding> | undefined; }",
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "width",
                    "height",
                    "bounds",
                    "padding",
                    "scaleX",
                    "scaleY"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport } from 'fastgeneralchemistry/ir';\nreturn fitViewport({ x: [0, 25], y: [0, 14] }, { width: 560, height: 320 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport."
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
              "importSource": "/ir",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastgeneralchemistry/ir';\nconst viewport = fitViewport({ x: [0, 25], y: [0, 14] }, { width: 560, height: 320 });\nreturn { equivalencePoint: toViewportPoint([12.5, 8.72], viewport) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Point2D."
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
              "importSource": "/ir",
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
              "exampleCode": "import { niceTicks } from 'fastgeneralchemistry/ir';\nreturn { ph: niceTicks(0, 14, 8), volumeMl: niceTicks(0, 25, 6) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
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
              "importSource": "/ir",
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
              "exampleCode": "import { buildEnergyProfileScene, getSceneLatexLabels, createSceneBuilder } from 'fastgeneralchemistry/ir';\nconst scene = createSceneBuilder({ width: 420, height: 260 })\n  .setViewport({ x: [0, 10], y: [0, 10] })\n  .addText({ id: 'kc', at: [5, 5], text: 'Hằng số cân bằng', latex: 'K_c = \\\\frac{[NO_2]^2}{[N_2O_4]}' })\n  .build();\nreturn { latex: getSceneLatexLabels(scene).map((label) => label.latex) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly LatexLabel[]."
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
              "importSource": "/ir",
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
                "signature": "hitTestScene(scene: SceneIR, point: Point2D, tolerancePx?: number): readonly HitTestResult[]",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "point",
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
              "exampleCode": "import { createSceneBuilder, hitTestScene, fitViewport, toViewportPoint } from 'fastgeneralchemistry/ir';\nconst bounds = { x: [0, 4], y: [0, 4] };\nconst scene = createSceneBuilder({ width: 400, height: 300 }).setViewport(bounds)\n  .addCircle({ id: 'electron', center: [2, 2], radius: 8, radiusInPixels: true })\n  .build();\nconst viewport = fitViewport(bounds, { width: 400, height: 300, padding: scene.viewport.padding });\nreturn hitTestScene(scene, toViewportPoint([2, 2], viewport), 12);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly HitTestResult[]."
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
              "importSource": "/svg",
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
              "exampleCode": "import { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\nimport { renderSvg } from 'fastgeneralchemistry/svg';\nconst scene = buildGalvaniCellScene({ anodeCouple: 'Zn2+/Zn', cathodeCouple: 'Cu2+/Cu' }, { theme: 'cinema-dark' });\nreturn renderSvg(scene, { title: 'Pin Galvani Zn–Cu' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/svg",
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
              "exampleCode": "import { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\nimport { SvgDriver } from 'fastgeneralchemistry/svg';\nconst scene = buildGalvaniCellScene({ anodeCouple: 'Zn2+/Zn', cathodeCouple: 'Cu2+/Cu' }, { theme: 'cinema-dark' });\nconst driver = new SvgDriver({ scale: 1.25, description: 'Sơ đồ pin điện hóa' });\nreturn driver.renderToString(scene);",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/serialization",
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
              "exampleCode": "import { getElementData } from 'fastgeneralchemistry';\nimport { encodeJson } from 'fastgeneralchemistry/serialization';\nreturn { json: encodeJson(getElementData('Na')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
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
                "signature": "decodeJsonEnvelope(json: string): SerializedEnvelope<T>",
                "parameters": [
                  {
                    "name": "json",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "SerializedEnvelope<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SerializedEnvelope<T>",
                "fields": [
                  {
                    "name": "schemaVersion",
                    "type": "\"2.0\""
                  },
                  {
                    "name": "package",
                    "type": "\"fastgeneralchemistry\""
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "schemaVersion",
                    "package",
                    "data"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { encodeJson, decodeJsonEnvelope } from 'fastgeneralchemistry/serialization';\nreturn decodeJsonEnvelope(encodeJson({ element: 'Fe', atomicNumber: 26 }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SerializedEnvelope<T>."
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
              "importSource": "/serialization",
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
              "exampleCode": "import { encodeJson, decodeJson } from 'fastgeneralchemistry/serialization';\nconst restored = decodeJson(encodeJson({ equation: '2H2 + O2 -> 2H2O', enthalpyKj: -571.6 }));\nreturn restored;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<T>."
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
              "importSource": "/serialization",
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
                "signature": "toTable(rows: readonly Readonly<Record<string, string | number | boolean | null>>[], options?: { readonly title?: string | undefined; readonly columns?: readonly TableColumn[] | undefined; }): TableData",
                "parameters": [
                  {
                    "name": "rows",
                    "type": "readonly Readonly<Record<string, string | number | boolean | null>>[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly title?: string | undefined; readonly columns?: readonly TableColumn[] | undefined; }",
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
              "exampleCode": "import { toTable } from 'fastgeneralchemistry/serialization';\nreturn toTable([{ acid: 'CH3COOH', pKa: 4.76 }, { acid: 'HF', pKa: 3.17 }], { title: 'Hằng số axit' });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TableData."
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
              "importSource": "/serialization",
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
              "exampleCode": "import { toTable, toCsv } from 'fastgeneralchemistry/serialization';\nconst table = toTable([{ couple: 'Zn2+/Zn', volts: -0.76 }, { couple: 'Cu2+/Cu', volts: 0.34 }], { title: 'Thế điện cực' });\nreturn { csv: toCsv(table) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION } from 'fastgeneralchemistry';\nreturn { version: VERSION, major: Number(VERSION.split('.')[0]) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION_DATE } from 'fastgeneralchemistry';\nreturn { released: VERSION_DATE, year: new Date(VERSION_DATE).getFullYear() };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-12\"."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION, requireVersion } from 'fastgeneralchemistry';\n\nconst ok = requireVersion('2.0.0');\nreturn {\n  metrics: [\n    { label: 'Current VERSION', value: VERSION },\n    { label: 'Satisfies >= 2.0.0', value: String(ok) },\n  ],\n  result: { version: VERSION, satisfies: ok },\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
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
                "signature": "configureGlobal(options: GlobalSetupOptions): GlobalSetup",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": true,
                    "description": ""
                  }
                ],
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
              "exampleCode": "import { configureGlobal, resetGlobalSetup } from 'fastgeneralchemistry';\nconst applied = configureGlobal({ theme: 'exam-universal', tolerance: 1e-6 });\nresetGlobalSetup();\nreturn applied;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GlobalSetup."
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
              "importSource": "package",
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
                "signature": "getGlobalSetup(): GlobalSetup",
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
              "exampleCode": "import { getGlobalSetup } from 'fastgeneralchemistry';\nconst { locale, theme, tolerance } = getGlobalSetup();\nreturn { locale, theme, tolerance };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GlobalSetup."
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
              "importSource": "package",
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
                "signature": "resetGlobalSetup(): GlobalSetup",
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
              "exampleCode": "import { configureGlobal, resetGlobalSetup } from 'fastgeneralchemistry';\nconfigureGlobal({ seed: 7 });\nreturn resetGlobalSetup();",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GlobalSetup."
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
              "importSource": "package",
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
                "signature": "createContext(options?: ContextOptions): FastGeneralChemistryContext",
                "parameters": [
                  {
                    "name": "options",
                    "type": "ContextOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastGeneralChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastGeneralChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"context\""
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
                    "temperatureK",
                    "pressureBar"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createContext } from 'fastgeneralchemistry';\nconst context = createContext();\nreturn { instance: context.constructor.name, isolated: createContext() !== context };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastGeneralChemistryContext."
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
              "importSource": "package",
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
                "signature": "const defaultContext: FastGeneralChemistryContext",
                "parameters": [],
                "returnType": "FastGeneralChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastGeneralChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"context\""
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
                    "temperatureK",
                    "pressureBar"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { defaultContext } from 'fastgeneralchemistry';\nreturn { instance: defaultContext.constructor.name, frozen: Object.isFrozen(defaultContext) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastGeneralChemistryContext."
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
              "importSource": "package",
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
                "signature": "const CHEMISTRY_CONSTANTS: Readonly<{ readonly N_A: 6.02214076e+23; readonly R: 8.314462618; readonly R_L_ATM: 0.082057366; readonly R_L_BAR: 0.083144626; readonly F: 96485.33212; readonly T_0: 298.15; readonly T_ICE: 273.15; readonly P_STD_BAR_PA: 100000; readonly P_ATM_PA: 101325; readonly V_M_25C_1BAR: 24.79; readonly V_M_0C_1ATM: 22.414; readonly K_W_298: 1e-14; readonly NERNST_298: 0.05916; readonly CAL_TO_J: 4.184; }>",
                "parameters": [],
                "returnType": "Readonly<{ readonly N_A: 6.02214076e+23; readonly R: 8.314462618; readonly R_L_ATM: 0.082057366; readonly R_L_BAR: 0.083144626; readonly F: 96485.33212; readonly T_0: 298.15; readonly T_ICE: 273.15; readonly P_STD_BAR_PA: 100000; readonly P_ATM_PA: 101325; readonly V_M_25C_1BAR: 24.79; readonly V_M_0C_1ATM: 22.414; readonly K_W_298: 1e-14; readonly NERNST_298: 0.05916; readonly CAL_TO_J: 4.184; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly N_A: 6.02214076e+23; readonly R: 8.314462618; readonly R_L_ATM: 0.082057366; readonly R_L_BAR: 0.083144626; readonly F: 96485.33212; readonly T_0: 298.15; readonly T_ICE: 273.15; readonly P_STD_BAR_PA: 100000; readonly P_ATM_PA: 101325; readonly V_M_25C_1BAR: 24.79; readonly V_M_0C_1ATM: 22.414; readonly K_W_298: 1e-14; readonly NERNST_298: 0.05916; readonly CAL_TO_J: 4.184; }>",
                "fields": [
                  {
                    "name": "N_A",
                    "type": "6.02214076e+23"
                  },
                  {
                    "name": "R",
                    "type": "8.314462618"
                  },
                  {
                    "name": "R_L_ATM",
                    "type": "0.082057366"
                  },
                  {
                    "name": "R_L_BAR",
                    "type": "0.083144626"
                  },
                  {
                    "name": "F",
                    "type": "96485.33212"
                  },
                  {
                    "name": "T_0",
                    "type": "298.15"
                  },
                  {
                    "name": "T_ICE",
                    "type": "273.15"
                  },
                  {
                    "name": "P_STD_BAR_PA",
                    "type": "100000"
                  },
                  {
                    "name": "P_ATM_PA",
                    "type": "101325"
                  },
                  {
                    "name": "V_M_25C_1BAR",
                    "type": "24.79"
                  },
                  {
                    "name": "V_M_0C_1ATM",
                    "type": "22.414"
                  },
                  {
                    "name": "K_W_298",
                    "type": "1e-14"
                  },
                  {
                    "name": "NERNST_298",
                    "type": "0.05916"
                  },
                  {
                    "name": "CAL_TO_J",
                    "type": "4.184"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "N_A",
                    "R",
                    "R_L_ATM",
                    "R_L_BAR",
                    "F",
                    "T_0",
                    "T_ICE",
                    "P_STD_BAR_PA",
                    "P_ATM_PA",
                    "V_M_25C_1BAR",
                    "V_M_0C_1ATM",
                    "K_W_298",
                    "NERNST_298",
                    "CAL_TO_J"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { CHEMISTRY_CONSTANTS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.entries(CHEMISTRY_CONSTANTS).map(([symbol, value]) => ({\n  symbol,\n  value,\n}));\nreturn {\n  metrics: [\n    { label: 'Faraday F', value: CHEMISTRY_CONSTANTS.F.toFixed(2), unit: 'C/mol' },\n    { label: 'Khí lý tưởng R', value: CHEMISTRY_CONSTANTS.R.toFixed(4), unit: 'J/(mol·K)' },\n    { label: 'V_m (25°C, 1 bar)', value: String(CHEMISTRY_CONSTANTS.V_M_25C_1BAR), unit: 'L/mol' },\n    { label: 'Nernst 298 K', value: String(CHEMISTRY_CONSTANTS.NERNST_298), unit: 'V' },\n  ],\n  table: toTable(rows, { title: 'Hằng số Hóa lý Chuẩn' }),\n  result: CHEMISTRY_CONSTANTS,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly N_A: 6.02214076e+23; readonly R: 8.314462618; readonly R_L_ATM: 0.082057366; readonly R_L_BAR: 0.083144626; readonly F: 96485.33212; readonly T_0: 298.15; readonly T_ICE: 273.15; readonly P_STD_BAR_PA: 100000; readonly P_ATM_PA: 101325; readonly V_M_25C_1BAR: 24.79; readonly V_M_0C_1ATM: 22.414; readonly K_W_298: 1e-14; readonly NERNST_298: 0.05916; readonly CAL_TO_J: 4.184; }>."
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
              "importSource": "package",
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
                "signature": "const STANDARD_ENTHALPIES: Readonly<Record<string, number>>",
                "parameters": [],
                "returnType": "Readonly<Record<string, number>>"
              },
              "outputContract": {
                "kind": "metrics",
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
              "exampleCode": "import { STANDARD_ENTHALPIES } from 'fastgeneralchemistry';\nreturn Object.entries(STANDARD_ENTHALPIES).slice(0, 5).map(([substance, value]) => ({ substance, value }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, number>>."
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
              "importSource": "package",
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
                "signature": "const BOND_ENERGIES: Readonly<Record<string, number>>",
                "parameters": [],
                "returnType": "Readonly<Record<string, number>>"
              },
              "outputContract": {
                "kind": "metrics",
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
              "exampleCode": "import { BOND_ENERGIES } from 'fastgeneralchemistry';\nreturn Object.entries(BOND_ENERGIES).slice(0, 5).map(([bond, value]) => ({ bond, value }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, number>>."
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
              "importSource": "package",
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
                "signature": "const ACID_BASE_CONSTANTS: Readonly<Record<string, { readonly kind: \"weak-acid\" | \"weak-base\"; readonly k: number; readonly pK: number; readonly name: string; }>>",
                "parameters": [],
                "returnType": "Readonly<Record<string, { readonly kind: \"weak-acid\" | \"weak-base\"; readonly k: number; readonly pK: number; readonly name: string; }>>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<Record<string, { readonly kind: \"weak-acid\" | \"weak-base\"; readonly k: number; readonly pK: number; readonly name: string; }>>",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { ACID_BASE_CONSTANTS } from 'fastgeneralchemistry';\nreturn Object.entries(ACID_BASE_CONSTANTS).slice(0, 5).map(([species, value]) => ({ species, value }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, { readonly kind: \"weak-acid\" | \"weak-base\"; readonly k: number; readonly pK: number; readonly name: string; }>>."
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
              "importSource": "package",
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
                "signature": "const STANDARD_POTENTIALS: Readonly<Record<string, StandardPotentialEntry>>",
                "parameters": [],
                "returnType": "Readonly<Record<string, StandardPotentialEntry>>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<Record<string, StandardPotentialEntry>>",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { STANDARD_POTENTIALS } from 'fastgeneralchemistry';\nreturn Object.entries(STANDARD_POTENTIALS).slice(0, 5).map(([couple, value]) => ({ couple, value }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, StandardPotentialEntry>>."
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
              "importSource": "/themes",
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
              "exampleCode": "import { isThemeId } from 'fastgeneralchemistry/themes';\nreturn ['sgk-vietnam', 'neon-lab'].filter((id) => isThemeId(id));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/themes",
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
              "exampleCode": "import { relativeLuminance } from 'fastgeneralchemistry/themes';\nreturn { white: relativeLuminance('#ffffff'), phenolphthalein: relativeLuminance('#db2777') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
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
              "exampleCode": "import { contrastRatio } from 'fastgeneralchemistry/themes';\nreturn contrastRatio('#0f172a', '#f8fafc');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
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
              "exampleCode": "import { isWcagAA } from 'fastgeneralchemistry/themes';\nreturn { body: isWcagAA('#1e293b', '#ffffff'), paleYellow: isWcagAA('#fde047', '#ffffff') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/themes",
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
              "exampleCode": "import { getTheme } from 'fastgeneralchemistry/themes';\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, mode: theme.meta.mode };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
              "exampleCode": "import { defineTheme, getTheme } from 'fastgeneralchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
                "signature": "resolveTheme(idOrSpec?: ThemeId | ThemeSpec | string | undefined, overrides?: Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']>; }): ThemeSpec",
                "parameters": [
                  {
                    "name": "idOrSpec",
                    "type": "ThemeId | ThemeSpec | string | undefined",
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
              "exampleCode": "import { resolveTheme } from 'fastgeneralchemistry/themes';\nconst theme = resolveTheme('ams-classic', { showBackground: false });\nreturn { id: theme.id, showBackground: theme.showBackground };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
              "exampleCode": "import { withTheme } from 'fastgeneralchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "/themes",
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
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastgeneralchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/themes",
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
              "exampleCode": "import { toThemeCssVars } from 'fastgeneralchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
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
              "importSource": "/themes",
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
              "exampleCode": "import { listThemes } from 'fastgeneralchemistry/themes';\nreturn listThemes().map((theme) => theme.meta.name);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeSpec[]."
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
              "importSource": "/themes",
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
              "exampleCode": "import { THEME_IDS } from 'fastgeneralchemistry/themes';\nreturn [...THEME_IDS];",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeId[]."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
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
              "exampleCode": "import { THEMES } from 'fastgeneralchemistry/themes';\nreturn Object.values(THEMES).map((theme) => ({ id: theme.id, ink: theme.slots.ink }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastGeneralChemistryErrorCode(value: unknown): boolean",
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
              "exampleCode": "import { isFastGeneralChemistryErrorCode } from 'fastgeneralchemistry/errors';\n\nreturn {\n  validOption: isFastGeneralChemistryErrorCode('INVALID_OPTION'),\n  unknownCode: isFastGeneralChemistryErrorCode('RANDOM_ERR'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "gchem",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastGeneralChemistryError(value: unknown): boolean",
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
              "exampleCode": "import { isFastGeneralChemistryError } from 'fastgeneralchemistry/errors';\nreturn { plain: isFastGeneralChemistryError(new Error('x')), nothing: isFastGeneralChemistryError(null) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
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
                "signature": "createError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails | undefined): FastGeneralChemistryError",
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
                    "type": "ErrorDetails | undefined",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastGeneralChemistryError"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastGeneralChemistryError",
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
              "exampleCode": "import { createError } from 'fastgeneralchemistry/errors';\nconst error = createError('PARSE_ERROR', 'demo', 'Công thức rỗng');\nreturn { code: error.code, operation: error.operation, message: error.message };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastGeneralChemistryError."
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
              "importSource": "/errors",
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
                "signature": "const FASTGENERALCHEMISTRY_ERROR_CODES: readonly ErrorCode[]",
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
              "exampleCode": "import { FASTGENERALCHEMISTRY_ERROR_CODES, isFastGeneralChemistryErrorCode } from 'fastgeneralchemistry/errors';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = FASTGENERALCHEMISTRY_ERROR_CODES.map((code, idx) => ({\n  index: idx + 1,\n  code,\n  valid: isFastGeneralChemistryErrorCode(code),\n}));\n\nreturn {\n  metrics: [\n    { label: 'Tổng số ErrorCode', value: String(FASTGENERALCHEMISTRY_ERROR_CODES.length) },\n    { label: 'Check INVALID_ID', value: String(isFastGeneralChemistryErrorCode('INVALID_ID')) },\n  ],\n  table: toTable(rows, { title: '12 Mã lỗi chuẩn của fastgeneralchemistry' }),\n  result: FASTGENERALCHEMISTRY_ERROR_CODES,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ErrorCode[]."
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
              "importSource": "/errors",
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
                "signature": "new FastGeneralChemistryError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails | undefined)",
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
                    "type": "ErrorDetails | undefined",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastGeneralChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastGeneralChemistryError",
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
              "exampleCode": "import { FastGeneralChemistryError } from 'fastgeneralchemistry/errors';\nconst error = new FastGeneralChemistryError('INVALID_INPUT', 'demo', 'Số mol phải dương', { field: 'n' });\nreturn { name: error.name, code: error.code, details: error.details };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastGeneralChemistryError."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasRenderOptions } from 'fastgeneralchemistry/canvas';",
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
              "exampleCode": "import type { CanvasRenderOptions } from 'fastgeneralchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasRenderSummary } from 'fastgeneralchemistry/canvas';",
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
              "exampleCode": "import type { CanvasRenderSummary } from 'fastgeneralchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasLike } from 'fastgeneralchemistry/canvas';",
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
              "exampleCode": "import type { CanvasLike } from 'fastgeneralchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { Canvas2DContextLike } from 'fastgeneralchemistry/canvas';",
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
                    "type": "\"center\" | \"start\" | \"end\" | \"left\" | \"right\""
                  },
                  {
                    "name": "textBaseline",
                    "type": "\"middle\" | \"top\" | \"bottom\" | \"hanging\" | \"alphabetic\" | \"ideographic\""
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Canvas2DContextLike } from 'fastgeneralchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { RenderOptions } from 'fastgeneralchemistry/canvas';",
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
              "exampleCode": "import type { RenderOptions } from 'fastgeneralchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { PackageId } from 'fastgeneralchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'fastgeneralchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneIR } from 'fastgeneralchemistry/ir';",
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
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneViewport } from 'fastgeneralchemistry/ir';",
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
              "exampleCode": "import type { SceneViewport } from 'fastgeneralchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneLayer } from 'fastgeneralchemistry/ir';",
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
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneLayerBase } from 'fastgeneralchemistry/ir';",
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
              "exampleCode": "import type { SceneLayerBase } from 'fastgeneralchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneMetadataValue } from 'fastgeneralchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'fastgeneralchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneBuilder } from 'fastgeneralchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "setViewport",
                    "type": "(bounds: Bounds2D, padding?: Partial<ViewportPadding> | undefined) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: SceneLayer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(prim: Omit<{ readonly kind: \"line\"; readonly id: string; readonly from: Point2D; readonly to: Point2D; readonly stroke?: string | undefined; readonly width?: number | undefined; readonly dash?: readonly number[] | undefined; readonly arrowEnd?: boolean | undefined; readonly arrowStart?: boolean | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(prim: Omit<{ readonly kind: \"polyline\"; readonly id: string; readonly points: readonly Point2D[]; readonly stroke?: string | undefined; readonly fill?: string | undefined; readonly width?: number | undefined; readonly dash?: readonly number[] | undefined; readonly closed?: boolean | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(prim: Omit<{ readonly kind: \"circle\"; readonly id: string; readonly center: Point2D; readonly radius: number; readonly stroke?: string | undefined; readonly fill?: string | undefined; readonly width?: number | undefined; readonly dash?: readonly number[] | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(prim: Omit<{ readonly kind: \"rect\"; readonly id: string; readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly rx?: number | undefined; readonly stroke?: string | undefined; readonly fill?: string | undefined; readonly strokeWidth?: number | undefined; readonly dash?: readonly number[] | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArc",
                    "type": "(prim: Omit<{ readonly kind: \"arc\"; readonly id: string; readonly center: Point2D; readonly radius: number; readonly startAngle: number; readonly endAngle: number; readonly stroke?: string | undefined; readonly width?: number | undefined; readonly opacity?: number | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(prim: Omit<{ readonly kind: \"text\"; readonly id: string; readonly at: Point2D; readonly text: string; readonly latex?: string | undefined; readonly color?: string | undefined; readonly fontSize?: number | undefined; readonly fontWeight?: \"normal\" | \"medium\" | \"semibold\" | \"bold\" | undefined; readonly anchor?: \"start\" | \"middle\" | \"end\" | undefined; readonly baseline?: \"middle\" | \"top\" | \"bottom\" | undefined; readonly fontFamily?: \"sans\" | \"mono\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilder } from 'fastgeneralchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/svg",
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
                "signature": "import type { SvgRenderOptions } from 'fastgeneralchemistry/svg';",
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
              "exampleCode": "import type { SvgRenderOptions } from 'fastgeneralchemistry/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Identifier } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LocaleId } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LocaleId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LocaleId } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { AngleUnit } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AngleUnit } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BaseEntity } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Payload } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import type { Payload } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MathValue } from 'fastgeneralchemistry/types';",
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
                    "name": "unit",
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
              "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BigRat } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GlobalSetupOptions } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GlobalSetup } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GlobalSetup } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { FastGeneralChemistryContext } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FastGeneralChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"context\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FastGeneralChemistryContext } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ContextOptions } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContextOptions } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ErrorCode } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorCode } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ErrorDetails } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import type { ErrorDetails } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeId } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeMeta } from 'fastgeneralchemistry/types';",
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
                    "type": "\"textbook\" | \"editorial\" | \"technical\" | \"cinema\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMeta } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeSlots } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import type { ThemeSlots } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeSpec } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Point2D } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Point2D } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Bounds2D } from 'fastgeneralchemistry/types';",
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
              "exampleCode": "import type { Bounds2D } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ViewportPadding } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ViewportPadding } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Viewport } from 'fastgeneralchemistry/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Viewport } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LatexLabel } from 'fastgeneralchemistry/types';",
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
                    "name": "anchor",
                    "type": "\"start\" | \"middle\" | \"end\" | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LatexLabel } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ScenePrimitive } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SceneBuilderOptions } from 'fastgeneralchemistry/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilderOptions } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HitTestResult } from 'fastgeneralchemistry/types';",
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
                    "type": "\"line\" | \"polyline\" | \"circle\" | \"rect\" | \"arc\" | \"text\""
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HitTestResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TableColumn } from 'fastgeneralchemistry/types';",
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
                    "name": "align",
                    "type": "\"center\" | \"left\" | \"right\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TableColumn } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TableData } from 'fastgeneralchemistry/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TableData } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SerializedEnvelope } from 'fastgeneralchemistry/types';",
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
                    "type": "\"fastgeneralchemistry\""
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SerializedEnvelope } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElementBlock } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElementBlock",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElementBlock } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElementCategory } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElementCategory",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElementCategory } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElementGroupFamily } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElementGroupFamily",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElementGroupFamily } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElementRecord } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElementRecord } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElementEntity } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElementEntity",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"element\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SpinArrow } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SpinArrow",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SpinArrow } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SubshellOccupancy } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SubshellOccupancy } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElectronConfigEntity } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "readonly { readonly shell: string; readonly n: number; readonly electrons: number; }[]"
                  },
                  {
                    "name": "subshells",
                    "type": "readonly SubshellOccupancy[]"
                  },
                  {
                    "name": "valenceElectrons",
                    "type": "number"
                  },
                  {
                    "name": "outermostElectrons",
                    "type": "number"
                  },
                  {
                    "name": "unpairedElectrons",
                    "type": "number"
                  },
                  {
                    "name": "lastSubshell",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectronConfigEntity } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BondOrder } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BondOrder",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BondOrder } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MoleculeBond } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MoleculeBond } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MoleculeAtom } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MoleculeAtom } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MoleculeEntity } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"molecule\""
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
              "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { EquationSpecies } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"s\" | \"g\" | \"l\" | \"aq\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EquationSpecies } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ChemicalEquationEntity } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"chemical-equation\""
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
              "exampleCode": "import type { ChemicalEquationEntity } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ReactionThermodynamicsEntity } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"exothermic\" | \"endothermic\" | \"thermoneutral\""
                  },
                  {
                    "name": "kind",
                    "type": "\"reaction-thermodynamics\""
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
              "exampleCode": "import type { ReactionThermodynamicsEntity } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SoluteKind } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SoluteKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SoluteKind } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { AqueousSolutionEntity } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"aqueous-solution\""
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
              "exampleCode": "import type { AqueousSolutionEntity } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElectrodeHalfCell } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectrodeHalfCell } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElectrochemicalCellEntity } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"electrochemical-cell\""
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
              "exampleCode": "import type { ElectrochemicalCellEntity } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElectrolyticCellEntity } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectrolyticCellEntity",
                "fields": [
                  {
                    "name": "mode",
                    "type": "\"molten\" | \"aqueous\""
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
                    "type": "\"inert\" | \"active\""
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
                  },
                  {
                    "name": "kind",
                    "type": "\"electrolytic-cell\""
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
              "exampleCode": "import type { ElectrolyticCellEntity } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { UnitKind } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "UnitKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { UnitKind } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { UnitConversionResult } from 'fastgeneralchemistry/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { UnitConversionResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PeriodicLocationResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PeriodicLocationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"periodic-location\""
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
                    "type": "\"metalloid\" | \"noble-gas\" | \"metal\" | \"nonmetal\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PeriodicLocationResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PeriodicTrendComparison } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PeriodicTrendComparison",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"periodic-trend-comparison\""
                  },
                  {
                    "name": "elements",
                    "type": "readonly { readonly symbol: string; readonly atomicNumber: number; readonly period: number; readonly group: number; readonly atomicRadiusPm: number; readonly electronegativity: number | null; readonly firstIonizationKjMol: number; readonly oxideCharacter: \"neutral\" | \"basic\" | \"amphoteric\" | \"acidic\"; }[]"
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
                  },
                  {
                    "name": "nonmetallicCharacterOrderAscending",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "summary",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PeriodicTrendComparison } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BondClassification } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BondClassification",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BondClassification } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ChemicalBondAnalysis } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ChemicalBondAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"bond-analysis\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ChemicalBondAnalysis } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HybridizationType } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HybridizationType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HybridizationType } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { VseprGeometry } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "VseprGeometry",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { VseprGeometry } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LewisVseprResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LewisVseprResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lewis-vsepr\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LewisVseprResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { IntermolecularForceEntry } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"hydrogen-bond\" | \"dipole-dipole\" | \"london-dispersion\""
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
                    "type": "\"high\" | \"moderate\" | \"low\""
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IntermolecularForceEntry } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { IntermolecularAnalysisResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IntermolecularAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"intermolecular-analysis\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IntermolecularAnalysisResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { OxidationStateResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OxidationStateResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"oxidation-states\""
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
                    "type": "readonly { readonly symbol: string; readonly count: number; readonly oxidationState: number; readonly display: string; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { OxidationStateResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RedoxHalfReaction } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"oxidation\" | \"reduction\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RedoxHalfReaction } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BalancedRedoxResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BalancedRedoxResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"balanced-redox\""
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
                    "type": "\"neutral\" | \"basic\" | \"acidic\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { EnthalpyReactionResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EnthalpyReactionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-enthalpy\""
                  },
                  {
                    "name": "method",
                    "type": "\"formation\" | \"bond-energy\" | \"hess\""
                  },
                  {
                    "name": "deltaH298Kj",
                    "type": "number"
                  },
                  {
                    "name": "reactionType",
                    "type": "\"exothermic\" | \"endothermic\" | \"thermoneutral\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EnthalpyReactionResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ReactionRateResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ReactionRateResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-rate\""
                  },
                  {
                    "name": "mode",
                    "type": "\"average\" | \"rate-law\" | \"vant-hoff\" | \"arrhenius\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ReactionRateResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { IceRow } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IceRow",
                "fields": [
                  {
                    "name": "species",
                    "type": "string"
                  },
                  {
                    "name": "side",
                    "type": "\"reactant\" | \"product\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IceRow } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ChemicalEquilibriumResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ChemicalEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"chemical-equilibrium\""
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
                    "type": "\"forward\" | \"reverse\" | \"at-equilibrium\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ChemicalEquilibriumResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LeChatelierResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LeChatelierResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"le-chatelier\""
                  },
                  {
                    "name": "disturbance",
                    "type": "string"
                  },
                  {
                    "name": "shift",
                    "type": "\"forward\" | \"reverse\" | \"no-shift\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LeChatelierResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { AqueousPhResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AqueousPhResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"aqueous-ph\""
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
                    "type": "\"neutral\" | \"basic\" | \"acidic\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AqueousPhResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TitrationPoint } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"buffer\" | \"initial\" | \"half-equivalence\" | \"equivalence\" | \"excess\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TitrationPoint } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TitrationCurveResult } from 'fastgeneralchemistry/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TitrationCurveResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RedoxSpontaneityResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RedoxSpontaneityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"redox-spontaneity\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RedoxSpontaneityResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GalvaniCellResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GalvaniCellResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"galvani-cell\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElectrolysisResult } from 'fastgeneralchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"electrolysis\""
                  },
                  {
                    "name": "mode",
                    "type": "\"molten\" | \"aqueous\""
                  },
                  {
                    "name": "electrolyte",
                    "type": "string"
                  },
                  {
                    "name": "electrodeType",
                    "type": "\"inert\" | \"active\""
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
                    "type": "{ readonly formula: string; readonly moles: number; readonly volumeL25C: number; } | null"
                  },
                  {
                    "name": "gasAtAnode",
                    "type": "{ readonly formula: string; readonly moles: number; readonly volumeL25C: number; } | null"
                  },
                  {
                    "name": "finalPh",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectrolysisResult } from 'fastgeneralchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ParsedFormula } from 'fastgeneralchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ParsedFormula } from 'fastgeneralchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { StandardPotentialEntry } from 'fastgeneralchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { StandardPotentialEntry } from 'fastgeneralchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { EnthalpyInput } from 'fastgeneralchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EnthalpyInput",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EnthalpyInput } from 'fastgeneralchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ReactionRateInput } from 'fastgeneralchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ReactionRateInput",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ReactionRateInput } from 'fastgeneralchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { EquilibriumSpeciesSpec } from 'fastgeneralchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EquilibriumSpeciesSpec } from 'fastgeneralchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ChemicalEquilibriumInput } from 'fastgeneralchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ChemicalEquilibriumInput } from 'fastgeneralchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { AqueousPhInput } from 'fastgeneralchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AqueousPhInput",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AqueousPhInput } from 'fastgeneralchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BatteryPresetId } from 'fastgeneralchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BatteryPresetId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BatteryPresetId } from 'fastgeneralchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
