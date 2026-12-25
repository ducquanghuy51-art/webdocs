import type { JsLibrary } from '../../types/atlas';

export const fastorganicchemistryLibrary: JsLibrary = {
  "id": "fastorganicchemistry",
  "name": "FastOrganicChemistry",
  "packageName": "fastorganicchemistry",
  "version": "2.0.0",
  "description": "Hóa học hữu cơ: Hiđrocacbon, Ancol–Phenol, Anđehit–Xeton, Axit–Este–Lipit, Cacbohiđrat, Amin–Amino axit–Peptit, Polime & Phổ IR/MS kèm SceneIR.",
  "stats": {
    "computeCount": 40,
    "sceneBuilderCount": 7,
    "typeCount": 116,
    "internalCount": 3,
    "visualExampleCount": 19,
    "handwrittenMweCount": 89,
    "exampleCount": 0
  },
  "capabilities": {
    "supported": [
      {
        "id": "oc-structure",
        "title": "Công thức phân tử, Đồng phân, Danh pháp IUPAC & Phổ IR/MS",
        "summary": "Tìm CTĐGN/CTPT từ dữ liệu đốt cháy, độ bất bão hòa, phân tích phổ IR/MS, đồng phân & danh pháp.",
        "apiIds": [],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "oc-reactions",
        "title": "Hiđrocacbon, Dẫn xuất, Este–Lipit, Cacbohiđrat, Amin & Polime",
        "summary": "Quy tắc Markovnikov, thế halogen, tổng hợp este, xà phòng hóa, phản ứng tráng bạc & trùng hợp.",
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
      "Vẽ cấu trúc phân tử 2D dạng khung xương/công thức cấu tạo chuẩn hóa trên SceneIR."
    ],
    "gaps": [
      "Chưa hỗ trợ phân tích phổ NMR 2D (COSY/HSQC/HMBC) hay tổng hợp ngược đa bước tự động."
    ],
    "roadmap": [
      "Bổ sung thêm sơ đồ cơ chế phản ứng (SN1/SN2/E1/E2) và cấu dạng ghế xiclohexan."
    ]
  },
  "examples": [],
  "majorGroups": [
    {
      "id": "fastorganicchemistry-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastorganicchemistry-ochem-general",
          "name": "Đại cương Hữu cơ, Danh pháp & Tinh chế",
          "description": "Công thức phân tử, đồng phân, danh pháp IUPAC và tách biệt tinh chế.",
          "items": [
            {
              "id": "fastorganicchemistry-classifyorganiccompound",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "classifyOrganicCompound",
              "title": "classifyOrganicCompound(entity)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "classifyOrganicCompound"
              },
              "summary": "Phân loại hợp chất hữu cơ theo nhóm chức, dãy đồng đẳng, độ bất bão hòa k và thống kê bậc carbon.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "classifyOrganicCompound(entity: OrganicMoleculeEntity | OrganicFormulaEntity): ClassificationResult",
                "parameters": [
                  {
                    "name": "entity",
                    "type": "OrganicMoleculeEntity | OrganicFormulaEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ClassificationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ClassificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"classification-result\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "primaryClass",
                    "type": "FunctionalGroupType | \"hydrocarbon-derivative\""
                  },
                  {
                    "name": "functionalGroups",
                    "type": "readonly FunctionalGroupType[]"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "piBondsAndRingsSummary",
                    "type": "string"
                  },
                  {
                    "name": "carbonDegrees",
                    "type": "Readonly<{ readonly primary: number; readonly secondary: number; readonly tertiary: number; readonly quaternary: number; }>"
                  },
                  {
                    "name": "homologousSeries",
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
                    "primaryClass",
                    "functionalGroups",
                    "degreeOfUnsaturation",
                    "piBondsAndRingsSummary",
                    "carbonDegrees",
                    "homologousSeries"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { classifyOrganicCompound, createPresetMolecule } from 'fastorganicchemistry';\nconst mol = createPresetMolecule('tol1', 'toluene');\nreturn classifyOrganicCompound(mol);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ClassificationResult."
            },
            {
              "id": "fastorganicchemistry-computedegreeofunsaturation",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "computeDegreeOfUnsaturation",
              "title": "computeDegreeOfUnsaturation(counts)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "DegreeOfUnsaturation"
              },
              "summary": "Tính độ bất bão hòa k = (2C + 2 + N - H - X) / 2 biểu thị tổng số liên kết π và vòng.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeDegreeOfUnsaturation(counts: ElementCounts): number",
                "parameters": [
                  {
                    "name": "counts",
                    "type": "ElementCounts",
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
              "exampleCode": "import { computeDegreeOfUnsaturation } from 'fastorganicchemistry';\nreturn {\n  benzene_C6H6: computeDegreeOfUnsaturation({ C: 6, H: 6 }),\n  styrene_C8H8: computeDegreeOfUnsaturation({ C: 8, H: 8 }),\n  ethylAcetate_C4H8O2: computeDegreeOfUnsaturation({ C: 4, H: 8, O: 2 }),\n  glycine_C2H5NO2: computeDegreeOfUnsaturation({ C: 2, H: 5, N: 1, O: 2 }),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
            },
            {
              "id": "fastorganicchemistry-createfunctionalgroup",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "createFunctionalGroup",
              "title": "createFunctionalGroup(id, groupType, position?)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "create",
                "targetObject": "FunctionalGroup"
              },
              "summary": "Khởi tạo thực thể nhóm chức kèm ký hiệu, hậu tố/tiền tố IUPAC và độ phân cực.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createFunctionalGroup(id: string, groupType: FunctionalGroupType, position?: number): FunctionalGroupEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "groupType",
                    "type": "FunctionalGroupType",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "position",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FunctionalGroupEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "FunctionalGroupEntity",
                "fields": [
                  {
                    "name": "groupType",
                    "type": "FunctionalGroupType"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "iupacSuffix",
                    "type": "string"
                  },
                  {
                    "name": "iupacPrefix",
                    "type": "string"
                  },
                  {
                    "name": "position",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "polarity",
                    "type": "\"nonpolar\" | \"polar\" | \"ionic\""
                  },
                  {
                    "name": "kind",
                    "type": "\"functional-group\""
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
                    "groupType",
                    "symbol",
                    "iupacSuffix",
                    "iupacPrefix",
                    "polarity",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createFunctionalGroup } from 'fastorganicchemistry';\nconst cooh = createFunctionalGroup('fgCOOH', 'carboxylic_acid', 1);\nreturn cooh;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FunctionalGroupEntity."
            },
            {
              "id": "fastorganicchemistry-createorganicformula",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "createOrganicFormula",
              "title": "createOrganicFormula(id, counts)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "create",
                "targetObject": "OrganicFormula"
              },
              "summary": "Khởi tạo thực thể công thức phân tử bất biến, tự kiểm tra hóa trị, tính phân tử khối và k.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createOrganicFormula(id: string, counts: ElementCounts, meta?: Readonly<Record<string, unknown>>): OrganicFormulaEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "counts",
                    "type": "ElementCounts",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>>",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "OrganicFormulaEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "OrganicFormulaEntity",
                "fields": [
                  {
                    "name": "counts",
                    "type": "FullElementCounts"
                  },
                  {
                    "name": "formulaString",
                    "type": "string"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"organic-formula\""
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
                    "counts",
                    "formulaString",
                    "molarMass",
                    "degreeOfUnsaturation",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createOrganicFormula } from 'fastorganicchemistry';\nconst f = createOrganicFormula('glucose', { C: 6, H: 12, O: 6 });\nreturn f;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả OrganicFormulaEntity."
            },
            {
              "id": "fastorganicchemistry-createorganicmolecule",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "createOrganicMolecule",
              "title": "createOrganicMolecule(id, spec)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "create",
                "targetObject": "OrganicMolecule"
              },
              "summary": "Khởi tạo đồ thị phân tử 2D tùy chỉnh với tọa độ nguyên tử, liên kết đơn/đôi/ba/thơm và nhóm chức.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createOrganicMolecule(id: string, spec: CreateOrganicMoleculeSpec): OrganicMoleculeEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "spec",
                    "type": "CreateOrganicMoleculeSpec",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "OrganicMoleculeEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "OrganicMoleculeEntity",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "iupacName",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "condensedFormula",
                    "type": "string"
                  },
                  {
                    "name": "atoms",
                    "type": "readonly MoleculeAtom[]"
                  },
                  {
                    "name": "bonds",
                    "type": "readonly MoleculeBond[]"
                  },
                  {
                    "name": "functionalGroups",
                    "type": "readonly FunctionalGroupType[]"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "aromaticRings",
                    "type": "readonly (readonly string[])[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"organic-molecule\""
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
                    "iupacName",
                    "formula",
                    "condensedFormula",
                    "atoms",
                    "bonds",
                    "functionalGroups",
                    "molarMass",
                    "degreeOfUnsaturation",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createOrganicMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst mol = createOrganicMolecule('vinylChloride', {\n  name: 'Vinyl chloride',\n  iupacName: 'chloroethene',\n  formula: 'C2H3Cl',\n  condensedFormula: 'CH2=CH-Cl',\n  atoms: [\n    { id: 'C1', element: 'C', label: 'CH2', x: -1.2, y: 0, carbonDegree: 1, highlightGroup: 'alkene' },\n    { id: 'C2', element: 'C', label: 'CH', x: 0, y: 0.7, carbonDegree: 2, highlightGroup: 'alkene' },\n    { id: 'Cl1', element: 'Cl', label: 'Cl', x: 1.2, y: 0, highlightGroup: 'haloalkane' },\n  ],\n  bonds: [\n    { id: 'b1', from: 'C1', to: 'C2', order: 2, highlight: true },\n    { id: 'b2', from: 'C2', to: 'Cl1', order: 1, highlight: true },\n  ],\n  functionalGroups: ['alkene', 'haloalkane'],\n  molarMass: 62.5,\n  degreeOfUnsaturation: 1,\n});\nconst scene = buildMoleculeScene(mol, { theme: 'sgk-vietnam' });\nreturn { molecule: mol, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-createpresetmolecule",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "createPresetMolecule",
              "title": "createPresetMolecule(id, preset)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "create",
                "targetObject": "PresetMolecule"
              },
              "summary": "Tạo nhanh 14 phân tử hữu cơ mẫu chuẩn hình học 120°/180° (benzene, phenol, ethyl-acetate, glycine, glucose...).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPresetMolecule(id: string, preset: PresetMoleculeName): OrganicMoleculeEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "preset",
                    "type": "PresetMoleculeName",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "OrganicMoleculeEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "OrganicMoleculeEntity",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "iupacName",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "condensedFormula",
                    "type": "string"
                  },
                  {
                    "name": "atoms",
                    "type": "readonly MoleculeAtom[]"
                  },
                  {
                    "name": "bonds",
                    "type": "readonly MoleculeBond[]"
                  },
                  {
                    "name": "functionalGroups",
                    "type": "readonly FunctionalGroupType[]"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "aromaticRings",
                    "type": "readonly (readonly string[])[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"organic-molecule\""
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
                    "iupacName",
                    "formula",
                    "condensedFormula",
                    "atoms",
                    "bonds",
                    "functionalGroups",
                    "molarMass",
                    "degreeOfUnsaturation",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst styrene = createPresetMolecule('styreneMol', 'styrene');\nconst scene = buildMoleculeScene(styrene, { theme: 'nordic-textbook' });\nreturn { name: styrene.name, formula: styrene.formula, k: styrene.degreeOfUnsaturation, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-createreactionscheme",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "createReactionScheme",
              "title": "createReactionScheme(id, title, steps)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "create",
                "targetObject": "ReactionScheme"
              },
              "summary": "Khởi tạo chuỗi chuyển hóa hữu cơ nhiều bước để xuất sơ đồ SceneIR đa lớp kèm nhãn KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createReactionScheme(id: string, title: string, steps: readonly ReactionSchemeStep[]): ReactionSchemeEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "title",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "steps",
                    "type": "readonly ReactionSchemeStep[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ReactionSchemeEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ReactionSchemeEntity",
                "fields": [
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "steps",
                    "type": "readonly ReactionSchemeStep[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"reaction-scheme\""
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
                    "title",
                    "steps",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createReactionScheme } from 'fastorganicchemistry';\nimport { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scheme = createReactionScheme('starchToEster', 'Chuỗi điều chế Ethyl Acetate từ Tinh bột', [\n  { id: 's1', reactant: '(C6H10O5)n', reagent: 'H2O, H+, t°', product: 'C6H12O6', reactionType: 'Thủy phân' },\n  { id: 's2', reactant: 'C6H12O6', reagent: 'Enzyme', product: 'C2H5OH', reactionType: 'Lên men' },\n  { id: 's3', reactant: 'C2H5OH', reagent: 'CH3COOH, H2SO4 đ', product: 'CH3COOC2H5', reactionType: 'Ester hóa' },\n]);\nconst scene = buildMechanismScene(scheme, { theme: 'sgk-vietnam' });\nreturn { title: scheme.title, stepCount: scheme.steps.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-determineempiricalformula",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "determineEmpiricalFormula",
              "title": "determineEmpiricalFormula(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "determineEmpiricalFormula"
              },
              "summary": "Thiết lập công thức đơn giản nhất từ phần trăm nguyên tố (% C, H, O, N) hoặc số liệu đốt cháy.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "determineEmpiricalFormula(input: ElementalAnalysisInput): EmpiricalFormulaResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ElementalAnalysisInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "EmpiricalFormulaResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EmpiricalFormulaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"empirical-formula-result\""
                  },
                  {
                    "name": "empiricalFormula",
                    "type": "string"
                  },
                  {
                    "name": "counts",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "exactRatios",
                    "type": "Readonly<Record<string, BigRat>>"
                  },
                  {
                    "name": "empiricalMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "elementalPercents",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "empiricalFormula",
                    "counts",
                    "exactRatios",
                    "empiricalMolarMass",
                    "elementalPercents"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { determineEmpiricalFormula } from 'fastorganicchemistry';\nreturn determineEmpiricalFormula({\n  mode: 'combustion',\n  sampleMassG: 3.0,\n  massCO2G: 4.4,\n  massH2OG: 1.8,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EmpiricalFormulaResult."
            },
            {
              "id": "fastorganicchemistry-determinemolecularformula",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "determineMolecularFormula",
              "title": "determineMolecularFormula(empirical, molarMassOrMs)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "determineMolecularFormula"
              },
              "summary": "Kết hợp công thức đơn giản nhất với mảnh ion phân tử [M]+ của phổ MS (hoặc M) để tìm công thức phân tử.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "determineMolecularFormula(empirical: EmpiricalFormulaResult, molarMassOrMs: number | MsSpectrumEntity): MolecularFormulaResult",
                "parameters": [
                  {
                    "name": "empirical",
                    "type": "EmpiricalFormulaResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "molarMassOrMs",
                    "type": "number | MsSpectrumEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MolecularFormulaResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MolecularFormulaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"molecular-formula-result\""
                  },
                  {
                    "name": "empiricalFormula",
                    "type": "string"
                  },
                  {
                    "name": "molecularFormula",
                    "type": "string"
                  },
                  {
                    "name": "multiplierN",
                    "type": "number"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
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
                    "kind",
                    "empiricalFormula",
                    "molecularFormula",
                    "multiplierN",
                    "molarMass",
                    "degreeOfUnsaturation",
                    "counts"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMsSpectrum, determineEmpiricalFormula, determineMolecularFormula } from 'fastorganicchemistry';\nconst emp = determineEmpiricalFormula({ mode: 'percent', percentC: 40, percentH: 6.67, percentO: 53.33 });\nconst ms = createMsSpectrum('msAc', 'Acetic acid', [{ mz: 43, intensity: 100 }, { mz: 60, intensity: 65, isMolecularIon: true }]);\nreturn determineMolecularFormula(emp, ms);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MolecularFormulaResult."
            },
            {
              "id": "fastorganicchemistry-enumerateisomers",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "enumerateIsomers",
              "title": "enumerateIsomers(formula, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "enumerateIsomers"
              },
              "summary": "Sinh và đếm đồng phân cấu tạo (mạch C, vị trí, nhóm chức) và đồng phân hình học cis–trans kèm tên IUPAC.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "enumerateIsomers(formulaOrEntity: string | OrganicFormulaEntity, options?: { readonly filterGroup?: FunctionalGroupType | undefined; }): IsomerEnumerationResult",
                "parameters": [
                  {
                    "name": "formulaOrEntity",
                    "type": "string | OrganicFormulaEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly filterGroup?: FunctionalGroupType | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "IsomerEnumerationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IsomerEnumerationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"isomer-enumeration-result\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "totalStructuralIsomers",
                    "type": "number"
                  },
                  {
                    "name": "totalWithStereoisomers",
                    "type": "number"
                  },
                  {
                    "name": "isomers",
                    "type": "readonly IsomerRecord[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "formula",
                    "degreeOfUnsaturation",
                    "totalStructuralIsomers",
                    "totalWithStereoisomers",
                    "isomers"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { enumerateIsomers } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst res = enumerateIsomers('C4H8O2');\nconst table = createDataTable(\n  'Đồng phân cấu tạo của C4H8O2 (Acid & Ester)',\n  [\n    { key: 'iupacName', label: 'Danh pháp IUPAC' },\n    { key: 'condensedFormula', label: 'Công thức cấu tạo' },\n    { key: 'functionalGroup', label: 'Nhóm chức' },\n  ],\n  res.isomers.map((i) => ({ iupacName: i.iupacName, condensedFormula: i.condensedFormula, functionalGroup: i.functionalGroup })),\n);\nreturn { formula: res.formula, totalStructuralIsomers: res.totalStructuralIsomers, table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IsomerEnumerationResult."
            },
            {
              "id": "fastorganicchemistry-hascistransisomerism",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "hasCisTransIsomerism",
              "title": "hasCisTransIsomerism(spec)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "hasCisTransIsomerism"
              },
              "summary": "Kiểm tra điều kiện tồn tại đồng phân hình học cis–trans của alkene (A ≠ B và C ≠ D).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "hasCisTransIsomerism(spec: CisTransSpec): boolean",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "CisTransSpec",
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
              "exampleCode": "import { hasCisTransIsomerism } from 'fastorganicchemistry';\nreturn {\n  but2ene: hasCisTransIsomerism({ leftGroupA: 'CH3', leftGroupB: 'H', rightGroupC: 'CH3', rightGroupD: 'H' }),\n  propene: hasCisTransIsomerism({ leftGroupA: 'H', leftGroupB: 'H', rightGroupC: 'CH3', rightGroupD: 'H' }),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastorganicchemistry-nameiupac",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "nameIupac",
              "title": "nameIupac(spec)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "nameIupac"
              },
              "summary": "Gọi tên hợp chất hữu cơ theo danh pháp IUPAC chuẩn (mạch chính, chỉ số nhánh, bội số di/tri, lập thể cis/trans).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "nameIupac(spec: IupacNameSpec): IupacNameResult",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "IupacNameSpec",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "IupacNameResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IupacNameResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"iupac-name-result\""
                  },
                  {
                    "name": "iupacName",
                    "type": "string"
                  },
                  {
                    "name": "rootChain",
                    "type": "string"
                  },
                  {
                    "name": "suffix",
                    "type": "string"
                  },
                  {
                    "name": "numberingRule",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "iupacName",
                    "rootChain",
                    "suffix",
                    "numberingRule"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { nameIupac } from 'fastorganicchemistry';\nreturn nameIupac({\n  classType: 'alkene',\n  mainChainCarbons: 5,\n  principalLocant: 2,\n  stereo: 'trans',\n  substituents: [{ locant: 4, group: 'methyl' }],\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IupacNameResult."
            },
            {
              "id": "fastorganicchemistry-selectpurificationmethod",
              "groupId": "fastorganicchemistry-ochem-general",
              "name": "selectPurificationMethod",
              "title": "selectPurificationMethod(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "selectPurificationMethod"
              },
              "summary": "Lựa chọn phương pháp tách biệt & tinh chế (chưng cất, chiết, kết tinh, sắc ký cột) kèm lập luận.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "selectPurificationMethod(input: PurificationInput): PurificationRecommendation",
                "parameters": [
                  {
                    "name": "input",
                    "type": "PurificationInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PurificationRecommendation"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PurificationRecommendation",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"purification-recommendation\""
                  },
                  {
                    "name": "method",
                    "type": "\"simple-distillation\" | \"fractional-distillation\" | \"liquid-extraction\" | \"recrystallization\" | \"column-chromatography\""
                  },
                  {
                    "name": "methodVi",
                    "type": "string"
                  },
                  {
                    "name": "rationale",
                    "type": "string"
                  },
                  {
                    "name": "conditions",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "deltaBoilingPointC",
                    "type": "number | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "method",
                    "methodVi",
                    "rationale",
                    "conditions",
                    "deltaBoilingPointC"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { selectPurificationMethod } from 'fastorganicchemistry';\nreturn selectPurificationMethod({\n  components: [\n    { name: 'Ethanol', state: 'liquid', boilingPointC: 78.3 },\n    { name: 'Nước', state: 'liquid', boilingPointC: 100.0 },\n  ],\n  miscible: true,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PurificationRecommendation."
            }
          ]
        },
        {
          "id": "fastorganicchemistry-ochem-hydrocarbons",
          "name": "Hiđrocacbon (Ankan, Anken, Aren)",
          "description": "Phản ứng thế, cộng Markovnikov, cracking, octan và dẫn xuất hiđrocacbon.",
          "items": [
            {
              "id": "fastorganicchemistry-analyzealkanehalogenation",
              "groupId": "fastorganicchemistry-ochem-hydrocarbons",
              "name": "analyzeAlkaneHalogenation",
              "title": "analyzeAlkaneHalogenation(alkaneName, halogen?)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "AlkaneHalogenation"
              },
              "summary": "Đếm số dẫn xuất monohalogen dựa vào tính đối xứng phân tử và tính tỉ lệ % sản phẩm chính theo độ chọn lọc 1°:2°:3°.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeAlkaneHalogenation(alkaneName: SupportedAlkaneName, halogen?: 'Cl2' | 'Br2'): AlkaneHalogenationResult",
                "parameters": [
                  {
                    "name": "alkaneName",
                    "type": "SupportedAlkaneName",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "halogen",
                    "type": "'Cl2' | 'Br2'",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "AlkaneHalogenationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AlkaneHalogenationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"alkane-halogenation-result\""
                  },
                  {
                    "name": "alkaneName",
                    "type": "string"
                  },
                  {
                    "name": "halogen",
                    "type": "\"Cl2\" | \"Br2\""
                  },
                  {
                    "name": "distinctMonoProducts",
                    "type": "number"
                  },
                  {
                    "name": "positions",
                    "type": "readonly { readonly carbonLabel: string; readonly carbonDegree: 1 | 2 | 3; readonly equivalentHydrogens: number; readonly relativeRate: number; readonly percentage: number; readonly productName: string; }[]"
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "alkaneName",
                    "halogen",
                    "distinctMonoProducts",
                    "positions",
                    "majorProduct"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeAlkaneHalogenation } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst res = analyzeAlkaneHalogenation('isopentane', 'Cl2');\nconst table = createDataTable(\n  'Phân bố sản phẩm monoclo hóa isopentane',\n  [\n    { key: 'carbonLabel', label: 'Vị trí Carbon' },\n    { key: 'productName', label: 'Sản phẩm' },\n    { key: 'percentage', label: 'Tỉ lệ (%)', align: 'right' },\n  ],\n  res.positions.map((p) => ({ carbonLabel: p.carbonLabel, productName: p.productName, percentage: p.percentage })),\n);\nreturn { distinctMonoProducts: res.distinctMonoProducts, majorProduct: res.majorProduct, table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AlkaneHalogenationResult."
            },
            {
              "id": "fastorganicchemistry-computecrackingandoctane",
              "groupId": "fastorganicchemistry-ochem-hydrocarbons",
              "name": "computeCrackingAndOctane",
              "title": "computeCrackingAndOctane(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "CrackingAndOctane"
              },
              "summary": "Sinh các phương trình cracking alkane mạch dài và tính chỉ số octane (RON) cho hỗn hợp nhiên liệu.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeCrackingAndOctane(input: CrackingOctaneInput): CrackingOctaneResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "CrackingOctaneInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CrackingOctaneResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CrackingOctaneResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"cracking-octane-result\""
                  },
                  {
                    "name": "crackingPairs",
                    "type": "readonly { readonly alkane: string; readonly alkene: string; readonly equation: string; }[]"
                  },
                  {
                    "name": "blendOctaneNumber",
                    "type": "MathValue"
                  },
                  {
                    "name": "antiknockGrade",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "crackingPairs",
                    "blendOctaneNumber",
                    "antiknockGrade"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeCrackingAndOctane } from 'fastorganicchemistry';\nreturn computeCrackingAndOctane({\n  alkaneCarbons: 5,\n  blend: [\n    { name: 'Isooctane', volumeFraction: 0.92, octaneRating: 100 },\n    { name: 'n-Heptane', volumeFraction: 0.08, octaneRating: 0 },\n  ],\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CrackingOctaneResult."
            },
            {
              "id": "fastorganicchemistry-predictarenesubstitution",
              "groupId": "fastorganicchemistry-ochem-hydrocarbons",
              "name": "predictAreneSubstitution",
              "title": "predictAreneSubstitution(substituent, electrophile?)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "predictAreneSubstitution"
              },
              "summary": "Xác định quy tắc thế vòng thơm (định hướng ortho/para vs meta), tốc độ phản ứng và oxi hóa nhánh alkyl.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "predictAreneSubstitution(substituent: '-H' | '-CH3' | '-C2H5' | '-OH' | '-NH2' | '-Cl' | '-NO2' | '-COOH' | '-CHO', electrophile?: 'Br2/FeBr3' | 'HNO3/H2SO4' | 'H2SO4'): AreneSubstitutionResult",
                "parameters": [
                  {
                    "name": "substituent",
                    "type": "'-H' | '-CH3' | '-C2H5' | '-OH' | '-NH2' | '-Cl' | '-NO2' | '-COOH' | '-CHO'",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "electrophile",
                    "type": "'Br2/FeBr3' | 'HNO3/H2SO4' | 'H2SO4'",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "AreneSubstitutionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AreneSubstitutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"arene-substitution-result\""
                  },
                  {
                    "name": "substituent",
                    "type": "string"
                  },
                  {
                    "name": "directingEffect",
                    "type": "\"ortho-para-activating\" | \"ortho-para-deactivating\" | \"meta-deactivating\""
                  },
                  {
                    "name": "reactivityVsBenzene",
                    "type": "\"faster\" | \"slower\" | \"reference\""
                  },
                  {
                    "name": "majorPositions",
                    "type": "readonly (\"ortho\" | \"meta\" | \"para\")[]"
                  },
                  {
                    "name": "majorProducts",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "sideChainOxidationProduct",
                    "type": "string | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "substituent",
                    "directingEffect",
                    "reactivityVsBenzene",
                    "majorPositions",
                    "majorProducts",
                    "sideChainOxidationProduct"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { predictAreneSubstitution } from 'fastorganicchemistry';\nreturn predictAreneSubstitution('-CH3', 'HNO3/H2SO4');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AreneSubstitutionResult."
            },
            {
              "id": "fastorganicchemistry-predictmarkovnikovaddition",
              "groupId": "fastorganicchemistry-ochem-hydrocarbons",
              "name": "predictMarkovnikovAddition",
              "title": "predictMarkovnikovAddition(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "predictMarkovnikovAddition"
              },
              "summary": "Dự đoán sản phẩm chính/phụ của alkene & alkyne với H2, X2, HX, H2O (Markovnikov), KMnO4 và AgNO3/NH3.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "predictMarkovnikovAddition(input: MarkovnikovInput): MarkovnikovResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "MarkovnikovInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MarkovnikovResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MarkovnikovResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"markovnikov-result\""
                  },
                  {
                    "name": "substrate",
                    "type": "string"
                  },
                  {
                    "name": "reagent",
                    "type": "string"
                  },
                  {
                    "name": "ruleApplied",
                    "type": "string"
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  },
                  {
                    "name": "minorProduct",
                    "type": "string | null"
                  },
                  {
                    "name": "observation",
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
                    "substrate",
                    "reagent",
                    "ruleApplied",
                    "majorProduct",
                    "minorProduct",
                    "observation",
                    "equation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { predictMarkovnikovAddition } from 'fastorganicchemistry';\nreturn predictMarkovnikovAddition({\n  substrate: 'CH2=CH-CH3',\n  substrateType: 'alkene',\n  leftSubstituentsH: 2,\n  rightSubstituentsH: 1,\n  reagent: 'HBr',\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MarkovnikovResult."
            }
          ]
        },
        {
          "id": "fastorganicchemistry-ochem-oxygen",
          "name": "Ancol, Anđehit–Xeton & Axit–Este",
          "description": "Ancol, phenol, anđehit, xeton, axit cacboxylic, este và lipit.",
          "items": [
            {
              "id": "fastorganicchemistry-analyzealcoholproperties",
              "groupId": "fastorganicchemistry-ochem-oxygen",
              "name": "analyzeAlcoholProperties",
              "title": "analyzeAlcoholProperties(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "AlcoholProperties"
              },
              "summary": "Phân tích bậc alcohol, nhiệt độ sôi (liên kết H), mol H2 với Na, oxi hóa CuO, tách nước 140°C/170°C và phức Cu(OH)2.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeAlcoholProperties(input: AlcoholAnalysisInput): AlcoholAnalysisResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "AlcoholAnalysisInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AlcoholAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AlcoholAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"alcohol-analysis-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "degree",
                    "type": "1 | 2 | 3"
                  },
                  {
                    "name": "hBondStrength",
                    "type": "\"strong-polyol\" | \"moderate-monol\""
                  },
                  {
                    "name": "estimatedBoilingPointC",
                    "type": "number"
                  },
                  {
                    "name": "h2MolesWithNa",
                    "type": "number"
                  },
                  {
                    "name": "cuoOxidationProduct",
                    "type": "string"
                  },
                  {
                    "name": "dehydration140C",
                    "type": "string"
                  },
                  {
                    "name": "dehydration170C",
                    "type": "string"
                  },
                  {
                    "name": "formsCuOH2Complex",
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
                    "degree",
                    "hBondStrength",
                    "estimatedBoilingPointC",
                    "h2MolesWithNa",
                    "cuoOxidationProduct",
                    "dehydration140C",
                    "dehydration170C",
                    "formsCuOH2Complex"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeAlcoholProperties } from 'fastorganicchemistry';\nreturn analyzeAlcoholProperties({\n  name: 'Glycerol',\n  formula: 'C3H5(OH)3',\n  carbonCount: 3,\n  ohCount: 3,\n  vicinalOh: true,\n  degree: 1,\n  moles: 0.2,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AlcoholAnalysisResult."
            },
            {
              "id": "fastorganicchemistry-analyzecarbonyltests",
              "groupId": "fastorganicchemistry-ochem-oxygen",
              "name": "analyzeCarbonylTests",
              "title": "analyzeCarbonylTests(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "CarbonylTests"
              },
              "summary": "Phân tích phản ứng khử NaBH4/LiAlH4, tráng bạc Tollens (gồm HCHO → 4Ag), Cu(OH)2/OH⁻ đun nóng, iodoform và cộng HCN.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeCarbonylTests(input: CarbonylTestInput): CarbonylTestResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "CarbonylTestInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CarbonylTestResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CarbonylTestResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"carbonyl-test-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "reductionProduct",
                    "type": "string"
                  },
                  {
                    "name": "tollensPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "agMolesProduced",
                    "type": "number"
                  },
                  {
                    "name": "cuOH2HeatedPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "iodoformPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "hcnAdditionProduct",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "name",
                    "reductionProduct",
                    "tollensPositive",
                    "agMolesProduced",
                    "cuOH2HeatedPositive",
                    "iodoformPositive",
                    "hcnAdditionProduct"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeCarbonylTests } from 'fastorganicchemistry';\nreturn analyzeCarbonylTests({\n  name: 'Ethanal (CH3CHO)',\n  groupType: 'aldehyde',\n  hasMethylCarbonylOrCarbinol: true,\n  moles: 0.15,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CarbonylTestResult."
            },
            {
              "id": "fastorganicchemistry-analyzelipidindices",
              "groupId": "fastorganicchemistry-ochem-oxygen",
              "name": "analyzeLipidIndices",
              "title": "analyzeLipidIndices(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "LipidIndices"
              },
              "summary": "Tính chỉ số acid, chỉ số ester, chỉ số xà phòng hóa, chỉ số iodine và lượng H2 hydrogen hóa chất béo lỏng thành rắn.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeLipidIndices(input: LipidIndicesInput): LipidIndicesResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "LipidIndicesInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "LipidIndicesResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LipidIndicesResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lipid-indices-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "acidValue",
                    "type": "number"
                  },
                  {
                    "name": "esterValue",
                    "type": "number"
                  },
                  {
                    "name": "saponificationValue",
                    "type": "number"
                  },
                  {
                    "name": "iodineValue",
                    "type": "number"
                  },
                  {
                    "name": "h2MolesForHydrogenation",
                    "type": "number"
                  },
                  {
                    "name": "h2VolumeDkcl",
                    "type": "number"
                  },
                  {
                    "name": "stateAtRoomTemp",
                    "type": "\"liquid-oil\" | \"solid-fat\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "name",
                    "acidValue",
                    "esterValue",
                    "saponificationValue",
                    "iodineValue",
                    "h2MolesForHydrogenation",
                    "h2VolumeDkcl",
                    "stateAtRoomTemp"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeLipidIndices } from 'fastorganicchemistry';\nreturn analyzeLipidIndices({\n  name: 'Triolein (C17H33COO)3C3H5',\n  molarMass: 884,\n  doubleBondsPerMolecule: 3,\n  freeFattyAcidMgKohPerG: 2.5,\n  sampleMassG: 176.8,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LipidIndicesResult."
            },
            {
              "id": "fastorganicchemistry-analyzephenolreactivity",
              "groupId": "fastorganicchemistry-ochem-oxygen",
              "name": "analyzePhenolReactivity",
              "title": "analyzePhenolReactivity()",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "PhenolReactivity"
              },
              "summary": "Tổng hợp tính acid yếu của phenol, trật tự so sánh pKa và phản ứng với Na, NaOH, Br2, HNO3.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzePhenolReactivity(): PhenolReactivityResult",
                "parameters": [],
                "returnType": "PhenolReactivityResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PhenolReactivityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"phenol-reactivity-result\""
                  },
                  {
                    "name": "acidStrengthOrder",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "pKa",
                    "type": "number"
                  },
                  {
                    "name": "reactsWithNa",
                    "type": "boolean"
                  },
                  {
                    "name": "reactsWithNaOH",
                    "type": "boolean"
                  },
                  {
                    "name": "reactsWithNaHCO3",
                    "type": "boolean"
                  },
                  {
                    "name": "br2WaterProduct",
                    "type": "string"
                  },
                  {
                    "name": "hno3Product",
                    "type": "string"
                  },
                  {
                    "name": "mutualInfluenceNote",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "acidStrengthOrder",
                    "pKa",
                    "reactsWithNa",
                    "reactsWithNaOH",
                    "reactsWithNaHCO3",
                    "br2WaterProduct",
                    "hno3Product",
                    "mutualInfluenceNote"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzePhenolReactivity } from 'fastorganicchemistry';\nreturn analyzePhenolReactivity();",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PhenolReactivityResult."
            },
            {
              "id": "fastorganicchemistry-analyzesurfactantmicelle",
              "groupId": "fastorganicchemistry-ochem-oxygen",
              "name": "analyzeSurfactantMicelle",
              "title": "analyzeSurfactantMicelle(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "SurfactantMicelle"
              },
              "summary": "Phân tích cấu tạo đầu ưa nước – đuôi kỵ nước, khả năng dùng trong nước cứng và cơ chế nhũ hóa micelle.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeSurfactantMicelle(input: SurfactantInput): SurfactantAnalysisResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "SurfactantInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "SurfactantAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SurfactantAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"surfactant-analysis-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "hydrophilicHead",
                    "type": "string"
                  },
                  {
                    "name": "hydrophobicTail",
                    "type": "string"
                  },
                  {
                    "name": "hardWaterPrecipitate",
                    "type": "boolean"
                  },
                  {
                    "name": "hardWaterNote",
                    "type": "string"
                  },
                  {
                    "name": "micelleMechanism",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "name",
                    "hydrophilicHead",
                    "hydrophobicTail",
                    "hardWaterPrecipitate",
                    "hardWaterNote",
                    "micelleMechanism"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeSurfactantMicelle } from 'fastorganicchemistry';\nreturn analyzeSurfactantMicelle({\n  name: 'Sodium lauryl sulfate',\n  formula: 'C12H25OSO3Na',\n  kind: 'synthetic-detergent',\n  tailCarbons: 12,\n  headGroup: '-OSO3⁻Na⁺',\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SurfactantAnalysisResult."
            },
            {
              "id": "fastorganicchemistry-compareacidstrength",
              "groupId": "fastorganicchemistry-ochem-oxygen",
              "name": "compareAcidStrength",
              "title": "compareAcidStrength(acids)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "compareAcidStrength"
              },
              "summary": "Xếp hạng lực acid theo pKa và Ka dựa trên hiệu ứng cảm ứng (-I tăng lực acid, +I giảm lực acid).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "compareAcidStrength(acids: readonly AcidStrengthItem[]): AcidStrengthComparisonResult",
                "parameters": [
                  {
                    "name": "acids",
                    "type": "readonly AcidStrengthItem[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AcidStrengthComparisonResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AcidStrengthComparisonResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"acid-strength-comparison\""
                  },
                  {
                    "name": "rankedStrongestToWeakest",
                    "type": "readonly (AcidStrengthItem & { readonly Ka: number; readonly rank: number; })[]"
                  },
                  {
                    "name": "strongest",
                    "type": "string"
                  },
                  {
                    "name": "weakest",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "rankedStrongestToWeakest",
                    "strongest",
                    "weakest"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { compareAcidStrength } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst res = compareAcidStrength([\n  { name: 'Acetic acid', formula: 'CH3COOH', pKa: 4.76, inductiveNote: 'Nhóm CH3 (+I) giảm tính acid' },\n  { name: 'Formic acid', formula: 'HCOOH', pKa: 3.75, inductiveNote: 'Chuẩn tham chiếu' },\n  { name: 'Chloroacetic acid', formula: 'ClCH2COOH', pKa: 2.86, inductiveNote: 'Nguyên tử Cl (-I) hút e mạnh' },\n  { name: 'Trifluoroacetic acid', formula: 'CF3COOH', pKa: 0.23, inductiveNote: '3 nguyên tử F (-I rất mạnh)' },\n]);\nconst table = createDataTable(\n  'Xếp hạng lực Carboxylic Acid theo pKa',\n  [\n    { key: 'rank', label: 'Hạng', align: 'center' },\n    { key: 'name', label: 'Tên acid' },\n    { key: 'formula', label: 'Công thức' },\n    { key: 'pKa', label: 'pKa', align: 'right' },\n    { key: 'Ka', label: 'Ka', align: 'right' },\n  ],\n  res.rankedStrongestToWeakest,\n);\nreturn { strongest: res.strongest, weakest: res.weakest, table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AcidStrengthComparisonResult."
            },
            {
              "id": "fastorganicchemistry-computeesterhydrolysis",
              "groupId": "fastorganicchemistry-ochem-oxygen",
              "name": "computeEsterHydrolysis",
              "title": "computeEsterHydrolysis(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "EsterHydrolysis"
              },
              "summary": "Tính toán thủy phân ester trong acid (thuận nghịch) và xà phòng hóa trong kiềm (bảo toàn khối lượng, ester phenol tỉ lệ 1:2).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeEsterHydrolysis(input: EsterHydrolysisInput): EsterHydrolysisResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "EsterHydrolysisInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "EsterHydrolysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EsterHydrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ester-hydrolysis-result\""
                  },
                  {
                    "name": "esterName",
                    "type": "string"
                  },
                  {
                    "name": "medium",
                    "type": "\"acid\" | \"alkali\""
                  },
                  {
                    "name": "reversible",
                    "type": "boolean"
                  },
                  {
                    "name": "stoichiometryRatioAlkaliToEster",
                    "type": "number"
                  },
                  {
                    "name": "alkaliConsumedMoles",
                    "type": "number"
                  },
                  {
                    "name": "saltMassG",
                    "type": "number"
                  },
                  {
                    "name": "alcoholOrWaterMassG",
                    "type": "number"
                  },
                  {
                    "name": "massConservationCheck",
                    "type": "MathValue"
                  },
                  {
                    "name": "productsSummary",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "esterName",
                    "medium",
                    "reversible",
                    "stoichiometryRatioAlkaliToEster",
                    "alkaliConsumedMoles",
                    "saltMassG",
                    "alcoholOrWaterMassG",
                    "massConservationCheck",
                    "productsSummary"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeEsterHydrolysis } from 'fastorganicchemistry';\nreturn computeEsterHydrolysis({\n  esterName: 'Phenyl acetate',\n  esterFormula: 'CH3COOC6H5',\n  esterMolarMass: 136,\n  esterMoles: 0.1,\n  esterType: 'phenyl-ester',\n  medium: 'alkali',\n  alkali: 'NaOH',\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EsterHydrolysisResult."
            },
            {
              "id": "fastorganicchemistry-computefischeresterification",
              "groupId": "fastorganicchemistry-ochem-oxygen",
              "name": "computeFischerEsterification",
              "title": "computeFischerEsterification(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "FischerEsterification"
              },
              "summary": "Giải phương trình cân bằng ester hóa Fischer (Kc), tính hiệu suất cực đại, số mol các chất cân bằng và biện pháp chuyển dịch.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeFischerEsterification(input: FischerEsterificationInput): FischerEsterificationResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "FischerEsterificationInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "FischerEsterificationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FischerEsterificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fischer-esterification-result\""
                  },
                  {
                    "name": "esterName",
                    "type": "string"
                  },
                  {
                    "name": "kc",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumEsterMoles",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumAcidMoles",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumAlcoholMoles",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumWaterMoles",
                    "type": "number"
                  },
                  {
                    "name": "theoreticalYieldPercent",
                    "type": "number"
                  },
                  {
                    "name": "actualYieldPercent",
                    "type": "number"
                  },
                  {
                    "name": "limitingReagent",
                    "type": "\"alcohol\" | \"acid\" | \"stoichiometric\""
                  },
                  {
                    "name": "shiftStrategies",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "esterName",
                    "kc",
                    "equilibriumEsterMoles",
                    "equilibriumAcidMoles",
                    "equilibriumAlcoholMoles",
                    "equilibriumWaterMoles",
                    "theoreticalYieldPercent",
                    "actualYieldPercent",
                    "limitingReagent",
                    "shiftStrategies"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeFischerEsterification } from 'fastorganicchemistry';\nreturn computeFischerEsterification({\n  acidName: 'CH3COOH',\n  alcoholName: 'C2H5OH',\n  acidMoles: 1.0,\n  alcoholMoles: 1.5,\n  kc: 4.0,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FischerEsterificationResult."
            },
            {
              "id": "fastorganicchemistry-predictzaitsevelimination",
              "groupId": "fastorganicchemistry-ochem-oxygen",
              "name": "predictZaitsevElimination",
              "title": "predictZaitsevElimination(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "predictZaitsevElimination"
              },
              "summary": "Dự đoán thủy phân dẫn xuất halogen trong kiềm nước hoặc tách HX tạo alkene chính theo quy tắc Zaitsev.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "predictZaitsevElimination(input: ZaitsevInput): ZaitsevResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ZaitsevInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ZaitsevResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ZaitsevResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"zaitsev-result\""
                  },
                  {
                    "name": "mechanism",
                    "type": "\"SN-hydrolysis\" | \"E-elimination-Zaitsev\""
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  },
                  {
                    "name": "minorProduct",
                    "type": "string | null"
                  },
                  {
                    "name": "ruleExplanation",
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
                    "mechanism",
                    "majorProduct",
                    "minorProduct",
                    "ruleExplanation",
                    "equation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { predictZaitsevElimination } from 'fastorganicchemistry';\nreturn predictZaitsevElimination({\n  haloalkaneName: '2-bromobutane',\n  halogen: 'Br',\n  betaCarbonLeftH: 3,\n  betaCarbonRightH: 2,\n  medium: 'alcoholic-KOH',\n  majorAlkeneName: 'but-2-ene',\n  minorAlkeneName: 'but-1-ene',\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ZaitsevResult."
            }
          ]
        },
        {
          "id": "fastorganicchemistry-ochem-bio",
          "name": "Cacbohiđrat, Amin–Peptit & Polime",
          "description": "Glucozơ, tinh bột, amin, amino axit, peptit và phản ứng trùng hợp.",
          "items": [
            {
              "id": "fastorganicchemistry-analyzeamine",
              "groupId": "fastorganicchemistry-ochem-bio",
              "name": "analyzeAmine",
              "title": "analyzeAmine(amineName)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "Amine"
              },
              "summary": "Xác định bậc amine, pKb, so sánh tính base với NH3, đổi màu quỳ tím, phản ứng HNO2 và nước Br2 (aniline).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeAmine(amineName: CommonAmineName): AmineAnalysisResult",
                "parameters": [
                  {
                    "name": "amineName",
                    "type": "CommonAmineName",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AmineAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AmineAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"amine-analysis-result\""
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
                    "name": "degree",
                    "type": "1 | 2 | 3"
                  },
                  {
                    "name": "isAromatic",
                    "type": "boolean"
                  },
                  {
                    "name": "pKb",
                    "type": "number"
                  },
                  {
                    "name": "baseStrengthVsAmmonia",
                    "type": "\"stronger\" | \"weaker\" | \"similar\""
                  },
                  {
                    "name": "litmusColor",
                    "type": "\"blue\" | \"unchanged\""
                  },
                  {
                    "name": "hno2Product",
                    "type": "string"
                  },
                  {
                    "name": "br2WaterObservation",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "name",
                    "formula",
                    "degree",
                    "isAromatic",
                    "pKb",
                    "baseStrengthVsAmmonia",
                    "litmusColor",
                    "hno2Product",
                    "br2WaterObservation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeAmine } from 'fastorganicchemistry';\nreturn analyzeAmine('aniline');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AmineAnalysisResult."
            },
            {
              "id": "fastorganicchemistry-analyzecarbohydrate",
              "groupId": "fastorganicchemistry-ochem-bio",
              "name": "analyzeCarbohydrate",
              "title": "analyzeCarbohydrate(type, yieldOptions?)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "Carbohydrate"
              },
              "summary": "Phân tích toàn diện glucose, fructose, saccharose, maltose, tinh bột, cellulose kèm tính hiệu suất lên men, thủy phân, nitro hóa.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeCarbohydrate(type: CarbohydrateType, yieldOptions?: CarbohydrateYieldOptions): CarbohydrateAnalysisResult",
                "parameters": [
                  {
                    "name": "type",
                    "type": "CarbohydrateType",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "yieldOptions",
                    "type": "CarbohydrateYieldOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "CarbohydrateAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CarbohydrateAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"carbohydrate-analysis-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "\"monosaccharide\" | \"disaccharide\" | \"polysaccharide\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "molarMassUnit",
                    "type": "number"
                  },
                  {
                    "name": "formsSummary",
                    "type": "string"
                  },
                  {
                    "name": "glycosidicBond",
                    "type": "string | null"
                  },
                  {
                    "name": "isReducingSugar",
                    "type": "boolean"
                  },
                  {
                    "name": "dissolvesCuOH2",
                    "type": "boolean"
                  },
                  {
                    "name": "tollensPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "decolorizesBr2Water",
                    "type": "boolean"
                  },
                  {
                    "name": "iodineColorTest",
                    "type": "string"
                  },
                  {
                    "name": "schweizerSoluble",
                    "type": "boolean"
                  },
                  {
                    "name": "quantitativeYield",
                    "type": "Readonly<{ readonly reaction: string; readonly inputMassG: number; readonly efficiencyPercent: number; readonly productName: string; readonly productMassG: number; }> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "name",
                    "category",
                    "formula",
                    "molarMassUnit",
                    "formsSummary",
                    "glycosidicBond",
                    "isReducingSugar",
                    "dissolvesCuOH2",
                    "tollensPositive",
                    "decolorizesBr2Water",
                    "iodineColorTest",
                    "schweizerSoluble"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeCarbohydrate } from 'fastorganicchemistry';\nreturn analyzeCarbohydrate('cellulose', {\n  reaction: 'cellulose-trinitrate',\n  inputMassG: 16.2,\n  efficiencyPercent: 90,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CarbohydrateAnalysisResult."
            },
            {
              "id": "fastorganicchemistry-analyzepeptidehydrolysis",
              "groupId": "fastorganicchemistry-ochem-bio",
              "name": "analyzePeptideHydrolysis",
              "title": "analyzePeptideHydrolysis(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "PeptideHydrolysis"
              },
              "summary": "Đếm số liên kết peptide, kiểm tra phản ứng màu biuret, tính thủy phân hoàn toàn (H2O/HCl/NaOH) và liệt kê mảnh thủy phân không hoàn toàn.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzePeptideHydrolysis(input: PeptideHydrolysisInput): PeptideHydrolysisResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "PeptideHydrolysisInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PeptideHydrolysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PeptideHydrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"peptide-hydrolysis-result\""
                  },
                  {
                    "name": "sequenceLabel",
                    "type": "string"
                  },
                  {
                    "name": "residueCount",
                    "type": "number"
                  },
                  {
                    "name": "peptideBondCount",
                    "type": "number"
                  },
                  {
                    "name": "peptideMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "biuretPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "waterConsumedMoles",
                    "type": "number"
                  },
                  {
                    "name": "reagentConsumedMoles",
                    "type": "number"
                  },
                  {
                    "name": "totalProductMassG",
                    "type": "number"
                  },
                  {
                    "name": "possiblePartialFragments",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "sequenceLabel",
                    "residueCount",
                    "peptideBondCount",
                    "peptideMolarMass",
                    "biuretPositive",
                    "waterConsumedMoles",
                    "reagentConsumedMoles",
                    "totalProductMassG",
                    "possiblePartialFragments"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzePeptideHydrolysis } from 'fastorganicchemistry';\nreturn analyzePeptideHydrolysis({\n  sequence: ['Gly', 'Ala', 'Val', 'Glu'],\n  peptideMoles: 0.1,\n  reagent: 'NaOH',\n  partialFragmentLength: 2,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PeptideHydrolysisResult."
            },
            {
              "id": "fastorganicchemistry-analyzepolymer",
              "groupId": "fastorganicchemistry-ochem-bio",
              "name": "analyzePolymer",
              "title": "analyzePolymer(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "Polymer"
              },
              "summary": "Phân loại trùng hợp vs trùng ngưng, tính hệ số polymer hóa n, khối lượng phân tử trung bình và % khối lượng monomer trong đồng trùng hợp (Buna-S, Buna-N).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzePolymer(input: PolymerAnalysisInput): PolymerAnalysisResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "PolymerAnalysisInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PolymerAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PolymerAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"polymer-analysis-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "code",
                    "type": "string"
                  },
                  {
                    "name": "mechanism",
                    "type": "PolymerMechanism"
                  },
                  {
                    "name": "materialClass",
                    "type": "PolymerMaterialClass"
                  },
                  {
                    "name": "degreeOfPolymerization",
                    "type": "number"
                  },
                  {
                    "name": "averageMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "copolymerMassFractionA",
                    "type": "number | null"
                  },
                  {
                    "name": "typicalApplications",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "name",
                    "code",
                    "mechanism",
                    "materialClass",
                    "degreeOfPolymerization",
                    "averageMolarMass",
                    "copolymerMassFractionA",
                    "typicalApplications"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzePolymer } from 'fastorganicchemistry';\nreturn analyzePolymer({\n  name: 'Cao su Buna-S (Buta-1,3-diene / Styrene)',\n  code: 'SBR',\n  repeatUnitMass: 54,\n  averageMolarMass: 81000,\n  mechanism: 'addition',\n  materialClass: 'rubber',\n  copolymerMonomerBMass: 104,\n  copolymerRatioAtoB: 3,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PolymerAnalysisResult."
            },
            {
              "id": "fastorganicchemistry-computeaminoacidisoelectric",
              "groupId": "fastorganicchemistry-ochem-bio",
              "name": "computeAminoAcidIsoelectric",
              "title": "computeAminoAcidIsoelectric(input)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "AminoAcidIsoelectric"
              },
              "summary": "Tính điểm đẳng điện pI của amino acid (trung tính, acid như Glu, base như Lys) và dạng ion chiếm ưu thế ở pH khảo sát.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeAminoAcidIsoelectric(input: AminoAcidIsoelectricInput): AminoAcidIsoelectricResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "AminoAcidIsoelectricInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AminoAcidIsoelectricResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AminoAcidIsoelectricResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"amino-acid-isoelectric-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "pI",
                    "type": "number"
                  },
                  {
                    "name": "dominantFormAtTestPh",
                    "type": "\"cation\" | \"zwitterion\" | \"anion\""
                  },
                  {
                    "name": "netChargeSign",
                    "type": "\"+\" | \"0\" | \"-\""
                  },
                  {
                    "name": "testPh",
                    "type": "number"
                  },
                  {
                    "name": "polyamideCondensationNote",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "name",
                    "pI",
                    "dominantFormAtTestPh",
                    "netChargeSign",
                    "testPh",
                    "polyamideCondensationNote"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeAminoAcidIsoelectric } from 'fastorganicchemistry';\nreturn computeAminoAcidIsoelectric({\n  name: 'Glutamic acid',\n  code: 'Glu',\n  pKa1: 2.19,\n  pKa2: 9.67,\n  pKaSideChain: 4.25,\n  sideChainType: 'acidic',\n  testPh: 7.0,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AminoAcidIsoelectricResult."
            },
            {
              "id": "fastorganicchemistry-createpolymer",
              "groupId": "fastorganicchemistry-ochem-bio",
              "name": "createPolymer",
              "title": "createPolymer(id, spec)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "create",
                "targetObject": "Polymer"
              },
              "summary": "Khởi tạo thực thể polymer bất biến (monomer, mắt xích, cơ chế trùng hợp/trùng ngưng, hệ số n, phân tử khối trung bình).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPolymer(id: string, spec: CreatePolymerSpec): PolymerEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "spec",
                    "type": "CreatePolymerSpec",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PolymerEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "PolymerEntity",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "code",
                    "type": "string"
                  },
                  {
                    "name": "monomers",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "repeatUnitFormula",
                    "type": "string"
                  },
                  {
                    "name": "repeatUnitMass",
                    "type": "number"
                  },
                  {
                    "name": "mechanism",
                    "type": "PolymerMechanism"
                  },
                  {
                    "name": "materialClass",
                    "type": "PolymerMaterialClass"
                  },
                  {
                    "name": "degreeOfPolymerization",
                    "type": "number"
                  },
                  {
                    "name": "averageMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"polymer\""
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
                    "code",
                    "monomers",
                    "repeatUnitFormula",
                    "repeatUnitMass",
                    "mechanism",
                    "materialClass",
                    "degreeOfPolymerization",
                    "averageMolarMass",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPolymer } from 'fastorganicchemistry';\nimport { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst nylon66 = createPolymer('nylon66', {\n  name: 'Nylon-6,6',\n  code: 'PA66',\n  monomers: ['H2N-(CH2)6-NH2', 'HOOC-(CH2)4-COOH'],\n  repeatUnitFormula: '(-NH-(CH2)6-NH-CO-(CH2)4-CO-)n',\n  repeatUnitMass: 226,\n  mechanism: 'condensation',\n  materialClass: 'fiber',\n  degreeOfPolymerization: 120,\n});\nconst scene = buildMechanismScene(nylon66, { theme: 'sgk-vietnam' });\nreturn { ...nylon66, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            }
          ]
        },
        {
          "id": "fastorganicchemistry-ochem-spectra-tests",
          "name": "Phổ IR/MS & Thuốc thử Nhận biết",
          "description": "Phân tích phổ hồng ngoại IR, khối phổ MS và phản ứng thuốc thử nhận biết.",
          "items": [
            {
              "id": "fastorganicchemistry-createirspectrum",
              "groupId": "fastorganicchemistry-ochem-spectra-tests",
              "name": "createIrSpectrum",
              "title": "createIrSpectrum(id, compoundName, peaks)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "create",
                "targetObject": "IrSpectrum"
              },
              "summary": "Khởi tạo thực thể phổ hồng ngoại IR bất biến từ danh sách đỉnh hấp thụ (cm⁻¹, độ truyền qua %).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createIrSpectrum(id: string, compoundName: string, peaks: readonly IrPeak[]): IrSpectrumEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "compoundName",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "peaks",
                    "type": "readonly IrPeak[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "IrSpectrumEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "IrSpectrumEntity",
                "fields": [
                  {
                    "name": "compoundName",
                    "type": "string"
                  },
                  {
                    "name": "peaks",
                    "type": "readonly IrPeak[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"ir-spectrum\""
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
                    "compoundName",
                    "peaks",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createIrSpectrum } from 'fastorganicchemistry';\nimport { buildIrSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ir = createIrSpectrum('irEthanol', 'Ethanol (C2H5OH)', [\n  { wavenumber: 3340, transmittance: 18, shape: 'broad', width: 150, label: 'O-H' },\n  { wavenumber: 2975, transmittance: 32, shape: 'sharp', width: 40, label: 'C-H' },\n  { wavenumber: 1050, transmittance: 22, shape: 'sharp', width: 45, label: 'C-O' },\n]);\nconst scene = buildIrSpectrumScene(ir, { theme: 'sgk-vietnam' });\nreturn { compound: ir.compoundName, peakCount: ir.peaks.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-analyzeirspectrum",
              "groupId": "fastorganicchemistry-ochem-spectra-tests",
              "name": "analyzeIrSpectrum",
              "title": "analyzeIrSpectrum(spectrum)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "IrSpectrum"
              },
              "summary": "Phân tích phổ hồng ngoại IR nhận diện nhóm chức đặc trưng (-OH, C=O, -COOH, -NH2, C=C, C≡C).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeIrSpectrum(spectrum: IrSpectrumEntity): IrAnalysisResult",
                "parameters": [
                  {
                    "name": "spectrum",
                    "type": "IrSpectrumEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "IrAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IrAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ir-analysis-result\""
                  },
                  {
                    "name": "compoundName",
                    "type": "string"
                  },
                  {
                    "name": "matches",
                    "type": "readonly IrBandMatch[]"
                  },
                  {
                    "name": "detectedGroups",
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
                    "compoundName",
                    "matches",
                    "detectedGroups",
                    "summary"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeIrSpectrum, createIrSpectrum } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst ir = createIrSpectrum('irAcetic', 'Acetic acid', [\n  { wavenumber: 3020, transmittance: 24, shape: 'broad', label: 'O-H (acid)' },\n  { wavenumber: 1712, transmittance: 12, shape: 'sharp', label: 'C=O' },\n  { wavenumber: 1285, transmittance: 28, shape: 'sharp', label: 'C-O' },\n]);\nconst res = analyzeIrSpectrum(ir);\nconst table = createDataTable(\n  'Kết quả nhận diện dải phổ IR',\n  [\n    { key: 'wavenumber', label: 'Số sóng (cm⁻¹)', align: 'right' },\n    { key: 'bond', label: 'Liên kết' },\n    { key: 'description', label: 'Nhận định' },\n  ],\n  res.matches.map((m) => ({ wavenumber: m.wavenumber, bond: m.bond, description: m.description })),\n);\nreturn { summary: res.summary, detectedGroups: res.detectedGroups.join(', '), table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IrAnalysisResult."
            },
            {
              "id": "fastorganicchemistry-createmsspectrum",
              "groupId": "fastorganicchemistry-ochem-spectra-tests",
              "name": "createMsSpectrum",
              "title": "createMsSpectrum(id, compoundName, fragments)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "create",
                "targetObject": "MsSpectrum"
              },
              "summary": "Khởi tạo thực thể phổ khối lượng MS với các mảnh ion m/z và đỉnh ion phân tử [M]+.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createMsSpectrum(id: string, compoundName: string, fragments: readonly MsFragment[]): MsSpectrumEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "compoundName",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "fragments",
                    "type": "readonly MsFragment[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MsSpectrumEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "MsSpectrumEntity",
                "fields": [
                  {
                    "name": "compoundName",
                    "type": "string"
                  },
                  {
                    "name": "fragments",
                    "type": "readonly MsFragment[]"
                  },
                  {
                    "name": "molecularIonMz",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"ms-spectrum\""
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
                    "compoundName",
                    "fragments",
                    "molecularIonMz",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMsSpectrum } from 'fastorganicchemistry';\nimport { buildMsSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ms = createMsSpectrum('msAcetic', 'Acetic acid', [\n  { mz: 15, intensity: 18, formula: 'CH3+' },\n  { mz: 43, intensity: 100, formula: 'CH3CO+' },\n  { mz: 45, intensity: 88, formula: 'COOH+' },\n  { mz: 60, intensity: 64, formula: '[M]+', isMolecularIon: true },\n]);\nconst scene = buildMsSpectrumScene(ms, { theme: 'sgk-vietnam' });\nreturn { compound: ms.compoundName, molecularIonMz: ms.molecularIonMz, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-analyzemsspectrum",
              "groupId": "fastorganicchemistry-ochem-spectra-tests",
              "name": "analyzeMsSpectrum",
              "title": "analyzeMsSpectrum(spectrum)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "analyze",
                "targetObject": "MsSpectrum"
              },
              "summary": "Phân tích phổ khối lượng MS: đỉnh ion phân tử [M]+, đỉnh cơ sở (base peak), quy tắc nitrogen và mảnh mất trung hòa.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeMsSpectrum(spectrum: MsSpectrumEntity): MsAnalysisResult",
                "parameters": [
                  {
                    "name": "spectrum",
                    "type": "MsSpectrumEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MsAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MsAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ms-analysis-result\""
                  },
                  {
                    "name": "compoundName",
                    "type": "string"
                  },
                  {
                    "name": "molecularIonMz",
                    "type": "number"
                  },
                  {
                    "name": "basePeakMz",
                    "type": "number"
                  },
                  {
                    "name": "nitrogenRule",
                    "type": "\"odd-nitrogens\" | \"even-or-zero-nitrogens\""
                  },
                  {
                    "name": "neutralLosses",
                    "type": "readonly { readonly deltaMz: number; readonly fromMz: number; readonly toMz: number; readonly candidateLoss: string; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "compoundName",
                    "molecularIonMz",
                    "basePeakMz",
                    "nitrogenRule",
                    "neutralLosses"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeMsSpectrum, createMsSpectrum } from 'fastorganicchemistry';\nconst ms = createMsSpectrum('msEtOH', 'Ethanol', [\n  { mz: 15, intensity: 10 },\n  { mz: 29, intensity: 28 },\n  { mz: 31, intensity: 100, formula: 'CH2=OH+' },\n  { mz: 45, intensity: 36 },\n  { mz: 46, intensity: 22, isMolecularIon: true },\n]);\nreturn analyzeMsSpectrum(ms);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MsAnalysisResult."
            },
            {
              "id": "fastorganicchemistry-dissolvescuoh2",
              "groupId": "fastorganicchemistry-ochem-spectra-tests",
              "name": "dissolvesCuOH2",
              "title": "dissolvesCuOH2(spec)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "dissolvesCuOH2"
              },
              "summary": "Kiểm tra khả năng hòa tan kết tủa Cu(OH)2 ở nhiệt độ thường (polyalcohol kề nhau, carboxylic acid, tripeptide+).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "dissolvesCuOH2(spec: { readonly vicinalOhCount?: number | undefined; readonly isCarboxylicAcid?: boolean | undefined; readonly isProteinOrTripeptide?: boolean | undefined; }): boolean",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly vicinalOhCount?: number | undefined; readonly isCarboxylicAcid?: boolean | undefined; readonly isProteinOrTripeptide?: boolean | undefined; }",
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
              "exampleCode": "import { dissolvesCuOH2 } from 'fastorganicchemistry';\nreturn {\n  ethyleneGlycol: dissolvesCuOH2({ vicinalOhCount: 2 }),\n  aceticAcid: dissolvesCuOH2({ isCarboxylicAcid: true }),\n  ethanol: dissolvesCuOH2({ vicinalOhCount: 1 }),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastorganicchemistry-givesbiuretreaction",
              "groupId": "fastorganicchemistry-ochem-spectra-tests",
              "name": "givesBiuretReaction",
              "title": "givesBiuretReaction(peptideOrResidueCount)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "givesBiuretReaction"
              },
              "summary": "Kiểm tra phản ứng màu biuret tím đặc trưng với Cu(OH)2/OH⁻ (yêu cầu từ tripeptide trở lên, ≥ 2 liên kết peptide).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "givesBiuretReaction(peptideOrResidueCount: readonly string[] | number): boolean",
                "parameters": [
                  {
                    "name": "peptideOrResidueCount",
                    "type": "readonly string[] | number",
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
              "exampleCode": "import { givesBiuretReaction } from 'fastorganicchemistry';\nreturn {\n  dipeptide_GlyAla: givesBiuretReaction(['Gly', 'Ala']),\n  tripeptide_GlyAlaVal: givesBiuretReaction(['Gly', 'Ala', 'Val']),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastorganicchemistry-givesiodoformtest",
              "groupId": "fastorganicchemistry-ochem-spectra-tests",
              "name": "givesIodoformTest",
              "title": "givesIodoformTest(spec)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "givesIodoformTest"
              },
              "summary": "Kiểm tra phản ứng tạo kết tủa vàng CHI3 với I2/NaOH (nhóm CH3-C=O hoặc CH3-CH(OH)-).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "givesIodoformTest(spec: { readonly hasMethylKetone?: boolean | undefined; readonly isEthanal?: boolean | undefined; readonly isEthanol?: boolean | undefined; readonly hasMethylSecondaryAlcohol?: boolean | undefined; }): boolean",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly hasMethylKetone?: boolean | undefined; readonly isEthanal?: boolean | undefined; readonly isEthanol?: boolean | undefined; readonly hasMethylSecondaryAlcohol?: boolean | undefined; }",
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
              "exampleCode": "import { givesIodoformTest } from 'fastorganicchemistry';\nreturn {\n  acetone: givesIodoformTest({ hasMethylKetone: true }),\n  ethanol: givesIodoformTest({ isEthanol: true }),\n  methanol: givesIodoformTest({}),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastorganicchemistry-givestollenstest",
              "groupId": "fastorganicchemistry-ochem-spectra-tests",
              "name": "givesTollensTest",
              "title": "givesTollensTest(spec)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "givesTollensTest"
              },
              "summary": "Kiểm tra hợp chất có phản ứng tráng bạc với [Ag(NH3)2]OH (aldehyde, HCOOH/formate, glucose, fructose).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "givesTollensTest(spec: { readonly hasAldehydeGroup?: boolean | undefined; readonly isFormateOrFormicAcid?: boolean | undefined; readonly isFructose?: boolean | undefined; }): boolean",
                "parameters": [
                  {
                    "name": "spec",
                    "type": "{ readonly hasAldehydeGroup?: boolean | undefined; readonly isFormateOrFormicAcid?: boolean | undefined; readonly isFructose?: boolean | undefined; }",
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
              "exampleCode": "import { givesTollensTest } from 'fastorganicchemistry';\nreturn {\n  fructose: givesTollensTest({ isFructose: true }),\n  methylFormate: givesTollensTest({ isFormateOrFormicAcid: true }),\n  acetone: givesTollensTest({ hasAldehydeGroup: false }),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            }
          ]
        }
      ]
    },
    {
      "id": "fastorganicchemistry-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastorganicchemistry-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastorganicchemistry-axeslayer",
              "groupId": "fastorganicchemistry-graphics-scenes",
              "name": "axesLayer",
              "title": "axesLayer(viewport, theme?, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Tạo SceneLayer chứa lưới tọa độ, trục x/y, vạch chia niceTicks và nhãn trục.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "axesLayer(viewport: InternalViewport, themeOrId?: ThemeId | ThemeSpec, options?: { readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly showGrid?: boolean | undefined; readonly reverseX?: boolean | undefined; }): SceneLayer",
                "parameters": [
                  {
                    "name": "viewport",
                    "type": "InternalViewport",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "themeOrId",
                    "type": "ThemeId | ThemeSpec",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly showGrid?: boolean | undefined; readonly reverseX?: boolean | undefined; }",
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
              "exampleCode": "import { axesLayer, buildScene, fitViewport } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 100], y: [0, 100] }, { width: 520, height: 280 });\nconst layer = axesLayer(vp, 'sgk-vietnam', { xLabel: 'm/z', yLabel: 'Cường độ (%)' });\nconst scene = buildScene([layer], { width: 520, height: 280, bounds: vp.bounds });\nreturn { primitiveCount: layer.primitives.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-legendlayer",
              "groupId": "fastorganicchemistry-graphics-scenes",
              "name": "legendLayer",
              "title": "legendLayer(entries, viewport, theme?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Tạo lớp chú giải màu (SceneLayer) đặt gọn ở góc trên bên phải đồ thị.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "legendLayer(entries: readonly { readonly label: string; readonly color: string; }[], viewport: InternalViewport, themeOrId?: ThemeId | ThemeSpec): SceneLayer",
                "parameters": [
                  {
                    "name": "entries",
                    "type": "readonly { readonly label: string; readonly color: string; }[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "viewport",
                    "type": "InternalViewport",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "themeOrId",
                    "type": "ThemeId | ThemeSpec",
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
              "exampleCode": "import { axesLayer, buildScene, fitViewport, legendLayer } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 520, height: 260 });\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'sgk-vietnam'),\n    legendLayer([\n      { label: 'Sản phẩm chính (Markovnikov)', color: '#1D4ED8' },\n      { label: 'Sản phẩm phụ', color: '#C2410C' },\n    ], vp, 'sgk-vietnam'),\n  ],\n  { width: 520, height: 260, bounds: vp.bounds },\n);\nreturn { layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-createscenebuilder",
              "groupId": "fastorganicchemistry-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder(options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Trình dựng fluent API cho phép xếp lớp tùy chỉnh (line, polyline, circle, rect, arrow, text + LaTeX) tạo SceneIR bất biến.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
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
                    "type": "(bounds: ViewportBounds) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: SceneLayer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(prim: Omit<SceneLinePrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(prim: Omit<ScenePolylinePrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(prim: Omit<SceneCirclePrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(prim: Omit<SceneRectPrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(prim: Omit<SceneArrowPrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(prim: Omit<SceneTextPrimitive, \"type\">) => SceneBuilder"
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
              "exampleCode": "import { createSceneBuilder } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = createSceneBuilder({ width: 540, height: 300, theme: 'sgk-vietnam', showAxes: true, grid: true })\n  .setViewport({ x: [0, 6], y: [0, 100] })\n  .addPolyline({ id: 'yield-curve', points: [[0, 0], [1, 32], [2, 51], [3, 61], [4, 65], [5, 66.5], [6, 66.7]], stroke: '#1D4ED8', width: 2.5 })\n  .addText({ id: 'lbl', at: [3.6, 74], text: 'Cân bằng ester hóa (H ≈ 66.7%)', latex: 'K_c = 4 \\Rightarrow H_{\\max} = 66.7\\%' })\n  .build();\nreturn { layerCount: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-moleculelayer",
              "groupId": "fastorganicchemistry-graphics-scenes",
              "name": "moleculeLayer",
              "title": "moleculeLayer(molecule, theme?, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "scene",
                "targetObject": "moleculeLayer"
              },
              "summary": "Tạo cặp lớp SceneLayer (khung carbon bước 1 + nhóm chức bước 2) để ghép tự do vào SceneBuilder.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "moleculeLayer(molecule: OrganicMoleculeEntity, themeOrId?: ThemeId | ThemeSpec, options?: { readonly skeletal?: boolean | undefined; }): readonly SceneLayer[]",
                "parameters": [
                  {
                    "name": "molecule",
                    "type": "OrganicMoleculeEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "themeOrId",
                    "type": "ThemeId | ThemeSpec",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly skeletal?: boolean | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "readonly SceneLayer[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly SceneLayer[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildScene, moleculeLayer } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst phenol = createPresetMolecule('ph1', 'phenol');\nconst layers = moleculeLayer(phenol, 'chalkboard-atelier');\nconst scene = buildScene(layers, { width: 540, height: 320, theme: 'chalkboard-atelier', bounds: { x: [-3.2, 3.2], y: [-2.2, 3.6] } });\nreturn { layerIds: layers.map((l) => l.id).join(', '), scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-buildmoleculescene",
              "groupId": "fastorganicchemistry-graphics-scenes",
              "name": "buildMoleculeScene",
              "title": "buildMoleculeScene(molecule, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "scene",
                "targetObject": "MoleculeScene"
              },
              "summary": "Dựng SceneIR 3 lớp tách bước cho công thức cấu tạo 2D & khung carbon (góc 120°/180°, vòng thơm, tô màu nhóm chức).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildMoleculeScene(molecule: OrganicMoleculeEntity, options?: SceneBuilderOptions & { readonly skeletal?: boolean | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "molecule",
                    "type": "OrganicMoleculeEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "SceneBuilderOptions & { readonly skeletal?: boolean | undefined; }",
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
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nconst ester = createPresetMolecule('etAc', 'ethyl-acetate');\nreturn buildMoleculeScene(ester, { width: 580, height: 340, theme: 'sgk-vietnam' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            },
            {
              "id": "fastorganicchemistry-buildirspectrumscene",
              "groupId": "fastorganicchemistry-graphics-scenes",
              "name": "buildIrSpectrumScene",
              "title": "buildIrSpectrumScene(spectrum, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "scene",
                "targetObject": "IrSpectrumScene"
              },
              "summary": "Mô phỏng đồ thị phổ hồng ngoại IR trục số sóng ngược 4000 → 400 cm⁻¹ kèm đỉnh truyền qua và nhãn nhóm chức.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildIrSpectrumScene(spectrum: IrSpectrumEntity, options?: SceneBuilderOptions): SceneIR",
                "parameters": [
                  {
                    "name": "spectrum",
                    "type": "IrSpectrumEntity",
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
              "exampleCode": "import { createIrSpectrum } from 'fastorganicchemistry';\nimport { buildIrSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ir = createIrSpectrum('irAcetic', 'Acetic acid (CH3COOH)', [\n  { wavenumber: 3050, transmittance: 25, shape: 'broad', width: 220, label: 'O-H acid' },\n  { wavenumber: 1712, transmittance: 10, shape: 'sharp', width: 35, label: 'C=O' },\n  { wavenumber: 1290, transmittance: 28, shape: 'sharp', width: 45, label: 'C-O' },\n]);\nconst scene = buildIrSpectrumScene(ir, { theme: 'blueprint-cad' });\nreturn { layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-buildmsspectrumscene",
              "groupId": "fastorganicchemistry-graphics-scenes",
              "name": "buildMsSpectrumScene",
              "title": "buildMsSpectrumScene(spectrum, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "scene",
                "targetObject": "MsSpectrumScene"
              },
              "summary": "Dựng biểu đồ phổ khối lượng MS tô đậm mảnh ion phân tử [M]+ và đỉnh cơ sở (100%).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildMsSpectrumScene(spectrum: MsSpectrumEntity, options?: SceneBuilderOptions): SceneIR",
                "parameters": [
                  {
                    "name": "spectrum",
                    "type": "MsSpectrumEntity",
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
              "exampleCode": "import { createMsSpectrum } from 'fastorganicchemistry';\nimport { buildMsSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ms = createMsSpectrum('msEtAc', 'Ethyl acetate', [\n  { mz: 29, intensity: 26, formula: 'C2H5+' },\n  { mz: 43, intensity: 100, formula: 'CH3CO+' },\n  { mz: 61, intensity: 24, formula: 'CH3COOH2+' },\n  { mz: 70, intensity: 16 },\n  { mz: 88, intensity: 18, isMolecularIon: true },\n]);\nconst scene = buildMsSpectrumScene(ms, { theme: 'sgk-vietnam' });\nreturn { molecularIonMz: ms.molecularIonMz, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-buildmechanismscene",
              "groupId": "fastorganicchemistry-graphics-scenes",
              "name": "buildMechanismScene",
              "title": "buildMechanismScene(mechanism, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "scene",
                "targetObject": "MechanismScene"
              },
              "summary": "Dựng sơ đồ đa lớp cho cơ chế Markovnikov, Zaitsev, ester hóa, xà phòng hóa, micelle xà phòng, mạch polymer và chuỗi chuyển hóa.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildMechanismScene(mechanism: MechanismDiagramType | ReactionSchemeEntity | PolymerEntity, options?: SceneBuilderOptions): SceneIR",
                "parameters": [
                  {
                    "name": "mechanism",
                    "type": "MechanismDiagramType | ReactionSchemeEntity | PolymerEntity",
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
              "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = buildMechanismScene('micelle', { theme: 'nordic-textbook' });\nreturn { layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-buildscene",
              "groupId": "fastorganicchemistry-graphics-scenes",
              "name": "buildScene",
              "title": "buildScene(input, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Hàm đa hình dựng trực tiếp SceneIR từ mảng SceneLayer, phân tử, phổ IR/MS, polymer hoặc chuỗi phản ứng.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildScene(input: readonly SceneLayer[] | OrganicMoleculeEntity | IrSpectrumEntity | MsSpectrumEntity | ReactionSchemeEntity | PolymerEntity, options?: SceneBuilderOptions & { readonly bounds?: ViewportBounds | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "input",
                    "type": "readonly SceneLayer[] | OrganicMoleculeEntity | IrSpectrumEntity | MsSpectrumEntity | ReactionSchemeEntity | PolymerEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "SceneBuilderOptions & { readonly bounds?: ViewportBounds | undefined; }",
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
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst glycine = createPresetMolecule('gly1', 'glycine');\nconst scene = buildScene(glycine, { theme: 'swiss-editorial' });\nreturn { theme: scene.theme, layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            }
          ]
        },
        {
          "id": "fastorganicchemistry-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastorganicchemistry-rendercanvas",
              "groupId": "fastorganicchemistry-graphics-drivers",
              "name": "renderCanvas",
              "title": "renderCanvas(scene, ctx, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/canvas",
              "exportSubpaths": [
                "fastorganicchemistry/canvas"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Vẽ toàn bộ các lớp SceneIR trực tiếp lên ngữ cảnh Canvas 2D (hỗ trợ DPR cho màn hình Retina).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/canvas) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/canvas",
                  "purpose": "Subpath export fastorganicchemistry/canvas"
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
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderCanvas } from 'fastorganicchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildMoleculeScene(createPresetMolecule('an1', 'aniline'), { theme: 'cinema-dark' });\nreturn { summary: renderCanvas(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
            },
            {
              "id": "fastorganicchemistry-canvasdriver",
              "groupId": "fastorganicchemistry-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver",
              "kind": "class",
              "subpath": "fastorganicchemistry/canvas",
              "exportSubpaths": [
                "fastorganicchemistry/canvas"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Driver bất biến { name: \"canvas\", render(scene, ctx, options?) } tương thích 100% với Tab Canvas của JSAtlas.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/canvas) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/canvas",
                  "purpose": "Subpath export fastorganicchemistry/canvas"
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
              "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { CanvasDriver } from 'fastorganicchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildMechanismScene('saponification', { theme: 'nordic-textbook' });\nreturn { summary: new CanvasDriver({ scale: 1.5 }).render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
            },
            {
              "id": "fastorganicchemistry-fitviewport",
              "groupId": "fastorganicchemistry-graphics-drivers",
              "name": "fitViewport",
              "title": "fitViewport(bounds, options)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Tạo cấu hình SceneViewport ánh xạ miền dữ liệu [xMin, xMax] × [yMin, yMax] sang khung pixel.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport(bounds: ViewportBounds, options: { readonly width: number; readonly height: number; readonly padding?: readonly [number, number, number, number] | undefined; }): InternalViewport",
                "parameters": [
                  {
                    "name": "bounds",
                    "type": "ViewportBounds",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width: number; readonly height: number; readonly padding?: readonly [number, number, number, number] | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "InternalViewport"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InternalViewport",
                "fields": [
                  {
                    "name": "bounds",
                    "type": "ViewportBounds"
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
                    "name": "padding",
                    "type": "readonly [number, number, number, number]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "bounds",
                    "width",
                    "height",
                    "padding"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport } from 'fastorganicchemistry/ir';\nreturn fitViewport({ x: [4000, 400], y: [0, 100] }, { width: 600, height: 340 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InternalViewport."
            },
            {
              "id": "fastorganicchemistry-toviewportpoint",
              "groupId": "fastorganicchemistry-graphics-drivers",
              "name": "toViewportPoint",
              "title": "toViewportPoint(point, viewport)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Biến đổi tọa độ dữ liệu (x, y) sang tọa độ pixel màn hình (px, py) chính xác theo padding.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toViewportPoint(point: Point2D, viewport: InternalViewport): Point2D",
                "parameters": [
                  {
                    "name": "point",
                    "type": "Point2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "viewport",
                    "type": "InternalViewport",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastorganicchemistry/ir';\nconst vp = fitViewport({ x: [4000, 400], y: [0, 100] }, { width: 600, height: 340 });\nconst pt = toViewportPoint([1715, 15], vp);\nreturn { wavenumberCm: 1715, transmittancePct: 15, pixelX: pt[0], pixelY: pt[1] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Point2D."
            },
            {
              "id": "fastorganicchemistry-niceticks",
              "groupId": "fastorganicchemistry-graphics-drivers",
              "name": "niceTicks",
              "title": "niceTicks(min, max, targetCount?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Sinh các vạch chia trục đẹp (bội 1, 2, 5, 10) cho đồ thị phổ IR/MS và đường cong động học.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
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
              "exampleCode": "import { niceTicks } from 'fastorganicchemistry/ir';\nconst irTicks = niceTicks(400, 4000, 6);\nreturn { irTicks: irTicks.join(', '), count: irTicks.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
            },
            {
              "id": "fastorganicchemistry-getscenelatexlabels",
              "groupId": "fastorganicchemistry-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels(scene)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Trích xuất danh sách tất cả nhãn công thức KaTeX/LaTeX trong SceneIR để tầng Studio kết xuất lớp toán học sắc nét.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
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
              "exampleCode": "import { buildMechanismScene, getSceneLatexLabels } from 'fastorganicchemistry/ir';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst scene = buildMechanismScene('fischer-esterification');\nconst labels = getSceneLatexLabels(scene);\nconst table = createDataTable(\n  'Nhãn KaTeX trong SceneIR',\n  [\n    { key: 'id', label: 'ID' },\n    { key: 'layerId', label: 'Layer' },\n    { key: 'latex', label: 'Biểu thức LaTeX' },\n  ],\n  labels.map((l) => ({ id: l.id, layerId: l.layerId, latex: l.latex })),\n);\nreturn { count: labels.length, table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly SceneLatexLabel[]."
            },
            {
              "id": "fastorganicchemistry-hittestscene",
              "groupId": "fastorganicchemistry-graphics-drivers",
              "name": "hitTestScene",
              "title": "hitTestScene(scene, pixelPoint, tolerancePx?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Dò tìm primitive (nguyên tử, liên kết, nhãn) tại tọa độ con trỏ pixel trên SceneIR để tương tác chọn đối tượng.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerancePx?: number): Readonly<{ readonly layerId: string; readonly primitiveId: string; readonly type: \"line\" | \"polyline\" | \"circle\" | \"rect\" | \"arrow\" | \"text\"; }> | null",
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
                "returnType": "Readonly<{ readonly layerId: string; readonly primitiveId: string; readonly type: \"line\" | \"polyline\" | \"circle\" | \"rect\" | \"arrow\" | \"text\"; }> | null"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<{ readonly layerId: string; readonly primitiveId: string; readonly type: \"line\" | \"polyline\" | \"circle\" | \"rect\" | \"arrow\" | \"text\"; }> | null",
                "fields": [],
                "runtime": {
                  "types": [
                    "null",
                    "object"
                  ],
                  "requiredKeys": [
                    "layerId",
                    "primitiveId",
                    "type"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { buildMechanismScene, hitTestScene } from 'fastorganicchemistry/ir';\nconst scene = buildMechanismScene('micelle');\nconst hit = hitTestScene(scene, [310, 180], 45);\nreturn hit ?? { hit: 'none' };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly layerId: string; readonly primitiveId: string; readonly type: \"line\" | \"polyline\" | \"circle\" | \"rect\" | \"arrow\" | \"text\"; }> | null."
            },
            {
              "id": "fastorganicchemistry-rendersvg",
              "groupId": "fastorganicchemistry-graphics-drivers",
              "name": "renderSvg",
              "title": "renderSvg(scene, options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/svg",
              "exportSubpaths": [
                "fastorganicchemistry/svg"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Kết xuất SceneIR thành chuỗi SVG sạch chuẩn XML kèm nhóm <g data-layer=\"...\">, không chứa script nội tuyến.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/svg) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/svg",
                  "purpose": "Subpath export fastorganicchemistry/svg"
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
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = buildMoleculeScene(createPresetMolecule('ac1', 'acetic-acid'), { theme: 'sgk-vietnam' });\nconst svg = renderSvg(scene);\nreturn { svgBytes: svg.length, scene, svg };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastorganicchemistry-svgdriver",
              "groupId": "fastorganicchemistry-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver",
              "kind": "class",
              "subpath": "fastorganicchemistry/svg",
              "exportSubpaths": [
                "fastorganicchemistry/svg"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Driver bất biến triển khai giao diện chuẩn { name: \"svg\", render(scene, options?) }.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/svg) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/svg",
                  "purpose": "Subpath export fastorganicchemistry/svg"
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
              "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { SvgDriver } from 'fastorganicchemistry/svg';\nconst scene = buildMechanismScene('markovnikov', { theme: 'ams-classic' });\nreturn new SvgDriver({ title: 'Cơ chế cộng Markovnikov' }).renderToString(scene);",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            }
          ]
        },
        {
          "id": "fastorganicchemistry-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastorganicchemistry-encodejson",
              "groupId": "fastorganicchemistry-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson(target)",
              "kind": "function",
              "subpath": "fastorganicchemistry/serialization",
              "exportSubpaths": [
                "fastorganicchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Tuần tự hóa đối tượng kèm phong bì schemaVersion \"2.0\", bảo toàn nguyên vẹn BigInt và NaN/Infinity/-Infinity.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/serialization) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/serialization",
                  "purpose": "Subpath export fastorganicchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "encodeJson(target: unknown): string",
                "parameters": [
                  {
                    "name": "target",
                    "type": "unknown",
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
              "exampleCode": "import { determineEmpiricalFormula } from 'fastorganicchemistry';\nimport { encodeJson } from 'fastorganicchemistry/serialization';\nconst emp = determineEmpiricalFormula({ mode: 'percent', percentC: 54.55, percentH: 9.09, percentO: 36.36 });\nconst encoded = encodeJson({ emp, infCheck: Number.POSITIVE_INFINITY });\nreturn { bytes: encoded.length, preview: encoded.slice(0, 180) + '...' };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastorganicchemistry-decodejson",
              "groupId": "fastorganicchemistry-graphics-tables-io",
              "name": "decodeJson",
              "title": "decodeJson(json)",
              "kind": "function",
              "subpath": "fastorganicchemistry/serialization",
              "exportSubpaths": [
                "fastorganicchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Giải mã chuỗi JSON từ encodeJson, khôi phục nguyên kiểu bigint, NaN/Infinity và đóng băng deepFreeze.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/serialization) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/serialization",
                  "purpose": "Subpath export fastorganicchemistry/serialization"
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
              "exampleCode": "import { decodeJson, encodeJson } from 'fastorganicchemistry/serialization';\nconst json = encodeJson({ ratio: { num: 3n, den: 4n }, inf: Number.POSITIVE_INFINITY });\nconst restored = decodeJson(json);\nreturn {\n  ratioNumType: typeof restored.ratio.num,\n  ratioNum: restored.ratio.num,\n  isInfRestored: restored.inf === Number.POSITIVE_INFINITY,\n  isFrozen: Object.isFrozen(restored),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<T>."
            },
            {
              "id": "fastorganicchemistry-createdatatable",
              "groupId": "fastorganicchemistry-graphics-tables-io",
              "name": "createDataTable",
              "title": "createDataTable(title, columns, rows)",
              "kind": "function",
              "subpath": "fastorganicchemistry/serialization",
              "exportSubpaths": [
                "fastorganicchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "create",
                "targetObject": "DataTable"
              },
              "summary": "Khởi tạo đối tượng DataTable bất biến hiển thị trực tiếp trên Tab Table của JSAtlas.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/serialization) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/serialization",
                  "purpose": "Subpath export fastorganicchemistry/serialization"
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
              "exampleCode": "import { createDataTable } from 'fastorganicchemistry/serialization';\nreturn createDataTable(\n  'So sánh Carbohydrate trọng tâm',\n  [\n    { key: 'name', label: 'Carbohydrate' },\n    { key: 'formula', label: 'Công thức' },\n    { key: 'tollens', label: 'Tráng bạc' },\n    { key: 'br2', label: 'Mất màu Br2' },\n  ],\n  [\n    { name: 'Glucose', formula: 'C6H12O6', tollens: 'Có', br2: 'Có' },\n    { name: 'Fructose', formula: 'C6H12O6', tollens: 'Có', br2: 'Không' },\n    { name: 'Saccharose', formula: 'C12H22O11', tollens: 'Không', br2: 'Không' },\n    { name: 'Maltose', formula: 'C12H22O11', tollens: 'Có', br2: 'Có' },\n  ],\n);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DataTable."
            },
            {
              "id": "fastorganicchemistry-tocsv",
              "groupId": "fastorganicchemistry-graphics-tables-io",
              "name": "toCsv",
              "title": "toCsv(table)",
              "kind": "function",
              "subpath": "fastorganicchemistry/serialization",
              "exportSubpaths": [
                "fastorganicchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Xuất đối tượng DataTable sang chuỗi CSV chuẩn RFC 4180 (tự động escape dấu phẩy và ngoặc kép).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/serialization) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/serialization",
                  "purpose": "Subpath export fastorganicchemistry/serialization"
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
              "exampleCode": "import { createDataTable, toCsv } from 'fastorganicchemistry/serialization';\nconst table = createDataTable('Polymer phổ biến', [\n  { key: 'code', label: 'Ký hiệu' },\n  { key: 'unitMass', label: 'M mắt xích', align: 'right' },\n], [\n  { code: 'PE', unitMass: 28 },\n  { code: 'PVC', unitMass: 62.5 },\n  { code: 'PS', unitMass: 104 },\n]);\nreturn { csv: toCsv(table), table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastorganicchemistry-tomarkdowntable",
              "groupId": "fastorganicchemistry-graphics-tables-io",
              "name": "toMarkdownTable",
              "title": "toMarkdownTable(table)",
              "kind": "function",
              "subpath": "fastorganicchemistry/serialization",
              "exportSubpaths": [
                "fastorganicchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "format",
                "targetObject": "toMarkdownTable"
              },
              "summary": "Xuất DataTable sang bảng Markdown GFM giữ nguyên căn lề cột để nhúng trực tiếp vào MDX-Book-Studio.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/serialization) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/serialization",
                  "purpose": "Subpath export fastorganicchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toMarkdownTable(table: DataTable): string",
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
              "exampleCode": "import { createDataTable, toMarkdownTable } from 'fastorganicchemistry/serialization';\nconst table = createDataTable('Tính base Amine', [\n  { key: 'name', label: 'Amine' },\n  { key: 'pKb', label: 'pKb', align: 'right' },\n], [\n  { name: 'Dimethylamine', pKb: 3.27 },\n  { name: 'Methylamine', pKb: 3.36 },\n  { name: 'Aniline', pKb: 9.37 },\n]);\nreturn { markdown: toMarkdownTable(table), table };",
              "exampleOutput": "table",
              "exampleCaption": "Kết quả ví dụ: bảng dữ liệu (tab Bảng biểu)."
            }
          ]
        }
      ]
    },
    {
      "id": "fastorganicchemistry-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastorganicchemistry-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastorganicchemistry-version",
              "groupId": "fastorganicchemistry-sdk-config",
              "name": "VERSION",
              "title": "VERSION",
              "kind": "const",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Chuỗi phiên bản ngữ nghĩa hiện hành của gói fastorganicchemistry.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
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
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastorganicchemistry';\nreturn { version: VERSION, releaseDate: VERSION_DATE };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
            },
            {
              "id": "fastorganicchemistry-version-date",
              "groupId": "fastorganicchemistry-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE",
              "kind": "const",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Ngày phát hành định dạng ISO YYYY-MM-DD của bản dựng hiện tại.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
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
              "exampleCode": "import { VERSION_DATE } from 'fastorganicchemistry';\nreturn { versionDate: VERSION_DATE };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-12\"."
            },
            {
              "id": "fastorganicchemistry-requireversion",
              "groupId": "fastorganicchemistry-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion(minVersion)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Xác nhận phiên bản gói thỏa điều kiện tối thiểu, ném FastOrganicChemistryError nếu không đạt.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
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
              "exampleCode": "import { requireVersion, VERSION } from 'fastorganicchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, minRequired: '2.0.0', compatible };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastorganicchemistry-configureglobal",
              "groupId": "fastorganicchemistry-sdk-config",
              "name": "configureGlobal",
              "title": "configureGlobal(options)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Cập nhật thiết lập mặc định toàn cục (locale, theme, tolerance, precision) trả về bản sao đóng băng.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "configureGlobal(options: GlobalSetupOptions): GlobalSetupState",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "GlobalSetupState"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetupState",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleCode"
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
              "exampleCode": "import { configureGlobal } from 'fastorganicchemistry';\nconst setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 4 });\nreturn setup;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GlobalSetupState."
            },
            {
              "id": "fastorganicchemistry-getglobalsetup",
              "groupId": "fastorganicchemistry-sdk-config",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup()",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Truy xuất đối tượng GlobalSetupState hiện hành (đã deepFreeze).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "getGlobalSetup(): GlobalSetupState",
                "parameters": [],
                "returnType": "GlobalSetupState"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetupState",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleCode"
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
              "exampleCode": "import { getGlobalSetup } from 'fastorganicchemistry';\nconst state = getGlobalSetup();\nreturn { ...state, isFrozen: Object.isFrozen(state) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GlobalSetupState."
            },
            {
              "id": "fastorganicchemistry-createcontext",
              "groupId": "fastorganicchemistry-sdk-config",
              "name": "createContext",
              "title": "createContext(options?)",
              "kind": "function",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Tạo ngữ cảnh cục bộ FastOrganicChemistryContext bất biến cho từng phiên tính toán thuần.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createContext(options?: GlobalSetupOptions): FastOrganicChemistryContext",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastOrganicChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastOrganicChemistryContext",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleCode"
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
              "exampleCode": "import { createContext } from 'fastorganicchemistry';\nconst ctx = createContext({ locale: 'vi', theme: 'nordic-textbook', precision: 3 });\nreturn { ...ctx, frozen: Object.isFrozen(ctx) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastOrganicChemistryContext."
            },
            {
              "id": "fastorganicchemistry-defaultcontext",
              "groupId": "fastorganicchemistry-sdk-config",
              "name": "defaultContext",
              "title": "defaultContext",
              "kind": "const",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Ngữ cảnh mặc định bất biến khởi tạo sẵn với theme sgk-vietnam và locale vi.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const defaultContext: FastOrganicChemistryContext",
                "parameters": [],
                "returnType": "FastOrganicChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastOrganicChemistryContext",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleCode"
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
              "exampleCode": "import { defaultContext } from 'fastorganicchemistry';\nreturn defaultContext;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastOrganicChemistryContext."
            },
            {
              "id": "fastorganicchemistry-organic-constants",
              "groupId": "fastorganicchemistry-sdk-config",
              "name": "ORGANIC_CONSTANTS",
              "title": "ORGANIC_CONSTANTS",
              "kind": "const",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "sdk",
                "targetObject": "ORGANIC_CONSTANTS"
              },
              "summary": "Bảng nguyên tử khối chuẩn, thể tích mol đkc 24.79 L, góc liên kết sp/sp2/sp3 và dải phổ IR đặc trưng.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const ORGANIC_CONSTANTS: Readonly<{ atomicMasses: { C: number; H: number; O: number; N: number; Cl: number; Br: number; I: number; F: number; S: number; Na: number; K: number; Ag: number; Cu: number; }; molarVolumeDkcL: number; molarVolumeStpL: number; standardBondAnglesDeg: { sp3: number; sp2: number; sp: number; }; irBands: ({ group: \"alcohol\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"amine\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"alkyne\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ester\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"aldehyde\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ketone\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"alkene\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"arene\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; })[]; }>",
                "parameters": [],
                "returnType": "Readonly<{ atomicMasses: { C: number; H: number; O: number; N: number; Cl: number; Br: number; I: number; F: number; S: number; Na: number; K: number; Ag: number; Cu: number; }; molarVolumeDkcL: number; molarVolumeStpL: number; standardBondAnglesDeg: { sp3: number; sp2: number; sp: number; }; irBands: ({ group: \"alcohol\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"amine\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"alkyne\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ester\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"aldehyde\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ketone\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"alkene\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"arene\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; })[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ atomicMasses: { C: number; H: number; O: number; N: number; Cl: number; Br: number; I: number; F: number; S: number; Na: number; K: number; Ag: number; Cu: number; }; molarVolumeDkcL: number; molarVolumeStpL: number; standardBondAnglesDeg: { sp3: number; sp2: number; sp: number; }; irBands: ({ group: \"alcohol\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"amine\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"alkyne\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ester\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"aldehyde\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ketone\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"alkene\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"arene\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; })[]; }>",
                "fields": [
                  {
                    "name": "atomicMasses",
                    "type": "{ C: number; H: number; O: number; N: number; Cl: number; Br: number; I: number; F: number; S: number; Na: number; K: number; Ag: number; Cu: number; }"
                  },
                  {
                    "name": "molarVolumeDkcL",
                    "type": "number"
                  },
                  {
                    "name": "molarVolumeStpL",
                    "type": "number"
                  },
                  {
                    "name": "standardBondAnglesDeg",
                    "type": "{ sp3: number; sp2: number; sp: number; }"
                  },
                  {
                    "name": "irBands",
                    "type": "({ group: \"alcohol\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"amine\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"alkyne\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ester\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"aldehyde\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ketone\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"alkene\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"arene\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; })[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "atomicMasses",
                    "molarVolumeDkcL",
                    "molarVolumeStpL",
                    "standardBondAnglesDeg",
                    "irBands"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { ORGANIC_CONSTANTS } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst table = createDataTable(\n  'Dải hấp thụ phổ hồng ngoại IR đặc trưng',\n  [\n    { key: 'bond', label: 'Liên kết' },\n    { key: 'group', label: 'Nhóm chức' },\n    { key: 'range', label: 'Số sóng (cm⁻¹)', align: 'right' },\n    { key: 'shape', label: 'Hình dạng đỉnh' },\n  ],\n  ORGANIC_CONSTANTS.irBands.map((b) => ({\n    bond: b.bond,\n    group: b.group,\n    range: `${b.minCm}–${b.maxCm}`,\n    shape: b.shape,\n  })),\n);\nreturn { molarVolumeDkcL: ORGANIC_CONSTANTS.molarVolumeDkcL, table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ atomicMasses: { C: number; H: number; O: number; N: number; Cl: number; Br: number; I: number; F: number; S: number; Na: number; K: number; Ag: number; Cu: number; }; molarVolumeDkcL: number; molarVolumeStpL: number; standardBondAnglesDeg: { sp3: number; sp2: number; sp: number; }; irBands: ({ group: \"alcohol\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"broad\"; } | { group: \"amine\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"alkyne\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"carboxylic_acid\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ester\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"aldehyde\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"ketone\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; } | { group: \"alkene\"; bond: string; minCm: number; maxCm: number; shape: \"medium\"; } | { group: \"arene\"; bond: string; minCm: number; maxCm: number; shape: \"sharp\"; })[]; }>."
            }
          ]
        },
        {
          "id": "fastorganicchemistry-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastorganicchemistry-relativeluminance",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance(hex)",
              "kind": "function",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Tính độ sáng tương đối sRGB (0..1) theo chuẩn WCAG 2.1 từ mã màu #RGB hoặc #RRGGBB.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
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
              "exampleCode": "import { relativeLuminance } from 'fastorganicchemistry/themes';\nreturn {\n  white: Number(relativeLuminance('#FFFFFF').toFixed(4)),\n  slate900: Number(relativeLuminance('#0F172A').toFixed(4)),\n  cobalt: Number(relativeLuminance('#1D4ED8').toFixed(4)),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
            },
            {
              "id": "fastorganicchemistry-contrastratio",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio(hexA, hexB)",
              "kind": "function",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Tính tỉ số tương phản WCAG (1.0 đến 21.0) giữa màu chữ và màu nền.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "contrastRatio(hexA: string, hexB: string): number",
                "parameters": [
                  {
                    "name": "hexA",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "hexB",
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
              "exampleCode": "import { THEME_IDS, contrastRatio, getTheme } from 'fastorganicchemistry/themes';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst rows = THEME_IDS.map((id) => {\n  const t = getTheme(id);\n  const ratio = contrastRatio(t.slots.ink, t.slots.canvas);\n  return { id, mode: t.meta.mode, ink: t.slots.ink, canvas: t.slots.canvas, ratio, wcagAA: ratio >= 4.5 ? 'Đạt' : 'Không đạt' };\n});\nconst table = createDataTable(\n  'Kiểm định độ tương phản WCAG AA cho 12 ThemeId',\n  [\n    { key: 'id', label: 'ThemeId' },\n    { key: 'mode', label: 'Chế độ' },\n    { key: 'ratio', label: 'Tỉ số tương phản', align: 'right' },\n    { key: 'wcagAA', label: 'Chuẩn AA (>=4.5)' },\n  ],\n  rows,\n);\nreturn { allPassed: rows.every((r) => r.ratio >= 4.5), table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
            },
            {
              "id": "fastorganicchemistry-iswcagaa",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "isWcagAA",
              "title": "isWcagAA(foregroundHex, backgroundHex, largeText?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Kiểm tra cặp màu chữ/nền có đạt chuẩn WCAG AA (>= 4.5 cho chữ thường, >= 3.0 cho chữ lớn).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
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
              "exampleCode": "import { isWcagAA, getTheme } from 'fastorganicchemistry/themes';\nconst t = getTheme('sgk-vietnam');\nreturn {\n  inkOnCanvas: isWcagAA(t.slots.ink, t.slots.canvas),\n  primaryOnCanvas: isWcagAA(t.slots.primary, t.slots.canvas),\n  accentOnCanvas: isWcagAA(t.slots.accent, t.slots.canvas),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastorganicchemistry-gettheme",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "getTheme",
              "title": "getTheme(id)",
              "kind": "function",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Lấy đặc tả ThemeSpec theo ThemeId; ném NOT_FOUND nếu id không tồn tại.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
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
              "exampleCode": "import { getTheme } from 'fastorganicchemistry/themes';\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, mode: theme.meta.mode, swatches: [theme] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastorganicchemistry-definetheme",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (fastorganicchemistry/themes)",
              "kind": "function",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Đăng ký hoặc mở rộng một ThemeSpec tùy biến bất biến theo id.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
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
              "exampleCode": "import { defineTheme, getTheme } from 'fastorganicchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastorganicchemistry-resolvetheme",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "resolveTheme",
              "title": "resolveTheme(themeOrId?)",
              "kind": "function",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Phân giải ThemeId hoặc ThemeSpec về ThemeSpec chuẩn, mặc định là sgk-vietnam.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "resolveTheme(themeOrId?: ThemeId | ThemeSpec | string, overrides?: Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']>; }): ThemeSpec",
                "parameters": [
                  {
                    "name": "themeOrId",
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
              "exampleCode": "import { resolveTheme } from 'fastorganicchemistry/themes';\nconst t = resolveTheme('manuscript-parchment');\nreturn { resolvedId: t.id, printSafe: t.meta.printSafe, swatches: [t] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastorganicchemistry-withtheme",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (fastorganicchemistry/themes)",
              "kind": "function",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Thực thi callback trong phạm vi một theme chỉ định và tự khôi phục stack sau khi xong.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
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
              "exampleCode": "import { withTheme } from 'fastorganicchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
            },
            {
              "id": "fastorganicchemistry-resolvecontrastsafecolor",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastorganicchemistry/themes)",
              "kind": "function",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Chọn màu chữ/nét đạt ngưỡng tương phản WCAG (>= 4.5) trên nền cho trước.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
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
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastorganicchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastorganicchemistry-tothemecssvars",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastorganicchemistry/themes)",
              "kind": "function",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Chuyển đổi ThemeSpec thành bản đồ CSS custom properties (--fc-*) bất biến.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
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
              "exampleCode": "import { toThemeCssVars } from 'fastorganicchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
            },
            {
              "id": "fastorganicchemistry-theme-ids",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "THEME_IDS",
              "title": "THEME_IDS",
              "kind": "const",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Danh sách 12 mã ThemeId bất biến (sgk-vietnam, nordic-textbook, blueprint-cad, cinema-dark...).",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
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
              "exampleCode": "import { THEME_IDS, getTheme } from 'fastorganicchemistry/themes';\nconst swatches = THEME_IDS.map((id) => getTheme(id));\nreturn { count: THEME_IDS.length, swatches };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeId[]."
            },
            {
              "id": "fastorganicchemistry-themes",
              "groupId": "fastorganicchemistry-sdk-themes",
              "name": "THEMES",
              "title": "THEMES",
              "kind": "const",
              "subpath": "fastorganicchemistry/themes",
              "exportSubpaths": [
                "fastorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
              },
              "summary": "Từ điển bất biến ánh xạ 12 ThemeId sang đối tượng ThemeSpec đầy đủ meta và slots màu.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/themes) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/themes",
                  "purpose": "Subpath export fastorganicchemistry/themes"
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
              "exampleCode": "import { THEMES } from 'fastorganicchemistry/themes';\nreturn { totalThemes: Object.keys(THEMES).length, swatches: Object.values(THEMES) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
            }
          ]
        },
        {
          "id": "fastorganicchemistry-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "fastorganicchemistry-isfastorganicchemistryerror",
              "groupId": "fastorganicchemistry-sdk-errors",
              "name": "isFastOrganicChemistryError",
              "title": "isFastOrganicChemistryError(value)",
              "kind": "function",
              "subpath": "fastorganicchemistry/errors",
              "exportSubpaths": [
                "fastorganicchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "error",
                "targetObject": "boolean"
              },
              "summary": "Type guard thu hẹp ngoại lệ bất kỳ về FastOrganicChemistryError để xử lý an toàn theo mã lỗi.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/errors) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/errors",
                  "purpose": "Subpath export fastorganicchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isFastOrganicChemistryError(value: unknown): boolean",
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
              "exampleCode": "import { createOrganicFormula } from 'fastorganicchemistry';\nimport { isFastOrganicChemistryError } from 'fastorganicchemistry/errors';\ntry {\n  createOrganicFormula('99invalid', { C: 2, H: 6 });\n} catch (err) {\n  if (isFastOrganicChemistryError(err)) {\n    return { caught: true, code: err.code, message: err.message };\n  }\n}\nreturn { caught: false };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastorganicchemistry-isfastorganicchemistryerrorcode",
              "groupId": "fastorganicchemistry-sdk-errors",
              "name": "isFastOrganicChemistryErrorCode",
              "title": "isFastOrganicChemistryErrorCode(value)",
              "kind": "function",
              "subpath": "fastorganicchemistry/errors",
              "exportSubpaths": [
                "fastorganicchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "error",
                "targetObject": "boolean"
              },
              "summary": "Kiểm tra một giá trị bất kỳ có thuộc tập 12 mã ErrorCode hợp lệ hay không.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/errors) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/errors",
                  "purpose": "Subpath export fastorganicchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isFastOrganicChemistryErrorCode(value: unknown): boolean",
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
              "exampleCode": "import { isFastOrganicChemistryErrorCode } from 'fastorganicchemistry/errors';\nreturn {\n  validCode: isFastOrganicChemistryErrorCode('COMPUTATION_FAILED'),\n  invalidCode: isFastOrganicChemistryErrorCode('SOME_RANDOM_ERR'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastorganicchemistry-fast-organic-chemistry-error-codes",
              "groupId": "fastorganicchemistry-sdk-errors",
              "name": "FAST_ORGANIC_CHEMISTRY_ERROR_CODES",
              "title": "FAST_ORGANIC_CHEMISTRY_ERROR_CODES",
              "kind": "const",
              "subpath": "fastorganicchemistry/errors",
              "exportSubpaths": [
                "fastorganicchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "error",
                "targetObject": "FAST_ORGANIC_CHEMISTRY_ERROR_CODES"
              },
              "summary": "Mảng bất biến chứa đúng 12 mã lỗi chuẩn dùng chung toàn hệ sinh thái js-compute-packages.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/errors) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/errors",
                  "purpose": "Subpath export fastorganicchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const FAST_ORGANIC_CHEMISTRY_ERROR_CODES: readonly ErrorCode[]",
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
              "exampleCode": "import { FAST_ORGANIC_CHEMISTRY_ERROR_CODES } from 'fastorganicchemistry/errors';\nreturn { totalCodes: FAST_ORGANIC_CHEMISTRY_ERROR_CODES.length, codes: FAST_ORGANIC_CHEMISTRY_ERROR_CODES.join(', ') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ErrorCode[]."
            },
            {
              "id": "fastorganicchemistry-fastorganicchemistryerror",
              "groupId": "fastorganicchemistry-sdk-errors",
              "name": "FastOrganicChemistryError",
              "title": "FastOrganicChemistryError",
              "kind": "class",
              "subpath": "fastorganicchemistry/errors",
              "exportSubpaths": [
                "fastorganicchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "error",
                "targetObject": "FastOrganicChemistryError"
              },
              "summary": "Lớp lỗi bất biến mang code, operation, details và thông điệp chuẩn \"[CODE] operation: message\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/errors) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/errors",
                  "purpose": "Subpath export fastorganicchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new FastOrganicChemistryError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
                "returnType": "FastOrganicChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastOrganicChemistryError",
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
              "exampleCode": "import { FastOrganicChemistryError, isFastOrganicChemistryError } from 'fastorganicchemistry/errors';\nconst err = new FastOrganicChemistryError('INVALID_INPUT', 'createOrganicFormula', 'Số H vượt quá hóa trị carbon', { field: 'H', received: 99 });\nreturn { code: err.code, operation: err.operation, message: err.message, isPkgError: isFastOrganicChemistryError(err) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastOrganicChemistryError."
            }
          ]
        },
        {
          "id": "fastorganicchemistry-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "fastorganicchemistry-canvasrenderoptions",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastorganicchemistry/canvas",
              "exportSubpaths": [
                "fastorganicchemistry/canvas",
                "fastorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/canvas) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/canvas",
                  "purpose": "Subpath export fastorganicchemistry/canvas"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasRenderOptions } from 'fastorganicchemistry/canvas';",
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
              "exampleCode": "import type { CanvasRenderOptions } from 'fastorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-canvasrendersummary",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastorganicchemistry/canvas",
              "exportSubpaths": [
                "fastorganicchemistry/canvas",
                "fastorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/canvas) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/canvas",
                  "purpose": "Subpath export fastorganicchemistry/canvas"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasRenderSummary } from 'fastorganicchemistry/canvas';",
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
              "exampleCode": "import type { CanvasRenderSummary } from 'fastorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-canvaslike",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (fastorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastorganicchemistry/canvas",
              "exportSubpaths": [
                "fastorganicchemistry/canvas",
                "fastorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/canvas) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/canvas",
                  "purpose": "Subpath export fastorganicchemistry/canvas"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasLike } from 'fastorganicchemistry/canvas';",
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
              "exampleCode": "import type { CanvasLike } from 'fastorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-canvas2dcontextlike",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastorganicchemistry/canvas",
              "exportSubpaths": [
                "fastorganicchemistry/canvas",
                "fastorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/canvas) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/canvas",
                  "purpose": "Subpath export fastorganicchemistry/canvas"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Canvas2DContextLike } from 'fastorganicchemistry/canvas';",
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
                    "name": "quadraticCurveTo",
                    "type": "(cpx: number, cpy: number, x: number, y: number) => void"
                  },
                  {
                    "name": "arc",
                    "type": "(x: number, y: number, r: number, startAngle: number, endAngle: number) => void"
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
                    "name": "fillText",
                    "type": "(text: string, x: number, y: number) => void"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Canvas2DContextLike } from 'fastorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-renderoptions",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (fastorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastorganicchemistry/canvas",
              "exportSubpaths": [
                "fastorganicchemistry/canvas",
                "fastorganicchemistry/svg",
                "fastorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/canvas) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/canvas",
                  "purpose": "Subpath export fastorganicchemistry/canvas"
                },
                {
                  "name": "fastorganicchemistry/svg",
                  "purpose": "Subpath export fastorganicchemistry/svg"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RenderOptions } from 'fastorganicchemistry/canvas';",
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
              "exampleCode": "import type { RenderOptions } from 'fastorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-packageid",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PackageId",
              "title": "PackageId (fastorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir",
                "fastorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PackageId } from 'fastorganicchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'fastorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-sceneir",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneIR",
              "title": "interface SceneIR",
              "kind": "type",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir",
                "fastorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Hợp đồng đồ họa trung gian phiên bản 2.0 gồm width, height, theme, viewport, layers và latexLabels.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneIR } from 'fastorganicchemistry/ir';",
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
              "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = buildMechanismScene('conversion-chain', { theme: 'sgk-vietnam' });\nreturn { kind: scene.kind, version: scene.version, layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-sceneviewport",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (fastorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir",
                "fastorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneViewport } from 'fastorganicchemistry/ir';",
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
              "exampleCode": "import type { SceneViewport } from 'fastorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenelayer",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneLayer",
              "title": "SceneLayer (fastorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir",
                "fastorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLayer } from 'fastorganicchemistry/ir';",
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
              "exampleCode": "import type { SceneLayer } from 'fastorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenelayerbase",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (fastorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir",
                "fastorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLayerBase } from 'fastorganicchemistry/ir';",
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
              "exampleCode": "import type { SceneLayerBase } from 'fastorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenemetadatavalue",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (fastorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir",
                "fastorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneMetadataValue } from 'fastorganicchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'fastorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenebuilder",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (fastorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneBuilder } from 'fastorganicchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "setViewport",
                    "type": "(bounds: ViewportBounds) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: SceneLayer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(prim: Omit<SceneLinePrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(prim: Omit<ScenePolylinePrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(prim: Omit<SceneCirclePrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(prim: Omit<SceneRectPrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(prim: Omit<SceneArrowPrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(prim: Omit<SceneTextPrimitive, \"type\">) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilder } from 'fastorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-mechanismdiagramtype",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MechanismDiagramType",
              "title": "MechanismDiagramType (fastorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastorganicchemistry/ir",
              "exportSubpaths": [
                "fastorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MechanismDiagramType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/ir) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/ir",
                  "purpose": "Subpath export fastorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MechanismDiagramType } from 'fastorganicchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MechanismDiagramType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MechanismDiagramType } from 'fastorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-svgrenderoptions",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastorganicchemistry/svg)",
              "kind": "type",
              "subpath": "fastorganicchemistry/svg",
              "exportSubpaths": [
                "fastorganicchemistry/svg",
                "fastorganicchemistry/types"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/svg) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/svg",
                  "purpose": "Subpath export fastorganicchemistry/svg"
                },
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SvgRenderOptions } from 'fastorganicchemistry/svg';",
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
              "exampleCode": "import type { SvgRenderOptions } from 'fastorganicchemistry/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-identifier",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "Identifier",
              "title": "Identifier (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Identifier } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-angleunit",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AngleUnit",
              "title": "AngleUnit (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AngleUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AngleUnit } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AngleUnit } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-localecode",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "LocaleCode",
              "title": "LocaleCode (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "LocaleCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LocaleCode } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LocaleCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LocaleCode } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-baseentity",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "BaseEntity",
              "title": "BaseEntity (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BaseEntity } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import type { BaseEntity } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-payload",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "Payload",
              "title": "Payload (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Payload } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import type { Payload } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-mathvalue",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MathValue",
              "title": "MathValue (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MathValue } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import type { MathValue } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-bigrat",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "BigRat",
              "title": "BigRat (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BigRat } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import type { BigRat } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-globalsetupoptions",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { GlobalSetupOptions } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GlobalSetupOptions",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleCode | undefined",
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
              "exampleCode": "import type { GlobalSetupOptions } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-globalsetupstate",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "GlobalSetupState",
              "title": "GlobalSetupState (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "GlobalSetupState"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { GlobalSetupState } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GlobalSetupState",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleCode"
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
              "exampleCode": "import type { GlobalSetupState } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-fastorganicchemistrycontext",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "FastOrganicChemistryContext",
              "title": "FastOrganicChemistryContext (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "FastOrganicChemistryContext"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FastOrganicChemistryContext } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FastOrganicChemistryContext",
                "fields": [
                  {
                    "name": "locale",
                    "type": "LocaleCode"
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
              "exampleCode": "import type { FastOrganicChemistryContext } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-errorcode",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ErrorCode",
              "title": "ErrorCode (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ErrorCode } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorCode } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-errordetails",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ErrorDetails } from 'fastorganicchemistry/types';",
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
                    "name": "extra",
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
              "exampleCode": "import type { ErrorDetails } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-themeid",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeId } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-thememode",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ThemeMode",
              "title": "ThemeMode (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ThemeMode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeMode } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeMode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMode } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-thememeta",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeMeta } from 'fastorganicchemistry/types';",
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
                    "type": "\"textbook\" | \"editorial\" | \"technical\" | \"studio\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMeta } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-themeslots",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeSlots } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import type { ThemeSlots } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-themespec",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ThemeSpec",
              "title": "interface ThemeSpec",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Hợp đồng đặc tả bảng màu chuẩn WCAG AA gồm id, meta (light/dark, printSafe, colorblindSafe) và 10 slots màu.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeSpec } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import { getTheme } from 'fastorganicchemistry/themes';\nconst spec = getTheme('obsidian-glass');\nreturn { id: spec.id, mode: spec.meta.mode, swatches: [spec] };",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-point2d",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "Point2D",
              "title": "Point2D (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "Point2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Point2D } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Point2D } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-viewportbounds",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ViewportBounds",
              "title": "ViewportBounds (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ViewportBounds"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ViewportBounds } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ViewportBounds",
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
              "exampleCode": "import type { ViewportBounds } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-internalviewport",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "InternalViewport",
              "title": "InternalViewport (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "InternalViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { InternalViewport } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "InternalViewport",
                "fields": [
                  {
                    "name": "bounds",
                    "type": "ViewportBounds"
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
                    "name": "padding",
                    "type": "readonly [number, number, number, number]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { InternalViewport } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenelineprimitive",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneLinePrimitive",
              "title": "SceneLinePrimitive (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneLinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLinePrimitive } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneLinePrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "\"line\""
                  },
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
                    "name": "stroke",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneLinePrimitive } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenepolylineprimitive",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ScenePolylinePrimitive",
              "title": "ScenePolylinePrimitive (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ScenePolylinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ScenePolylinePrimitive } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePolylinePrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "\"polyline\""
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
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "closed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ScenePolylinePrimitive } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenecircleprimitive",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneCirclePrimitive",
              "title": "SceneCirclePrimitive (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneCirclePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneCirclePrimitive } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneCirclePrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "\"circle\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "center",
                    "type": "Point2D"
                  },
                  {
                    "name": "radius",
                    "type": "number"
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
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneCirclePrimitive } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenerectprimitive",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneRectPrimitive",
              "title": "SceneRectPrimitive (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneRectPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneRectPrimitive } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneRectPrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "\"rect\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "at",
                    "type": "Point2D"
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneRectPrimitive } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenearrowprimitive",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneArrowPrimitive",
              "title": "SceneArrowPrimitive (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneArrowPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneArrowPrimitive } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneArrowPrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "\"arrow\""
                  },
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
                    "name": "stroke",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "headSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "doubleHead",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "curved",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "curveOffset",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneArrowPrimitive } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenetextprimitive",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneTextPrimitive",
              "title": "SceneTextPrimitive (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneTextPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneTextPrimitive } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneTextPrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "\"text\""
                  },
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
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "fill",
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
                    "type": "\"medium\" | \"normal\" | \"bold\" | undefined",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneTextPrimitive } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-sceneprimitive",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ScenePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ScenePrimitive } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ScenePrimitive } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenelatexlabel",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneLatexLabel",
              "title": "SceneLatexLabel (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneLatexLabel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLatexLabel } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import type { SceneLatexLabel } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-scenebuilderoptions",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SceneBuilderOptions",
              "title": "SceneBuilderOptions (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SceneBuilderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneBuilderOptions } from 'fastorganicchemistry/types';",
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
                    "type": "readonly [number, number, number, number] | undefined",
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
              "exampleCode": "import type { SceneBuilderOptions } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-datatablecolumn",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "DataTableColumn",
              "title": "DataTableColumn (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "DataTableColumn"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { DataTableColumn } from 'fastorganicchemistry/types';",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DataTableColumn } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-datatable",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "DataTable",
              "title": "DataTable (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "DataTable"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { DataTable } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import type { DataTable } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-organicelementsymbol",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "OrganicElementSymbol",
              "title": "OrganicElementSymbol (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "OrganicElementSymbol"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { OrganicElementSymbol } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OrganicElementSymbol",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { OrganicElementSymbol } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-functionalgrouptype",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "FunctionalGroupType",
              "title": "FunctionalGroupType (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "FunctionalGroupType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FunctionalGroupType } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FunctionalGroupType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FunctionalGroupType } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-elementcounts",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ElementCounts",
              "title": "ElementCounts (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ElementCounts"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ElementCounts } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElementCounts",
                "fields": [
                  {
                    "name": "C",
                    "type": "number"
                  },
                  {
                    "name": "H",
                    "type": "number"
                  },
                  {
                    "name": "O",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "N",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "Cl",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "Br",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "I",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "F",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "S",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElementCounts } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-fullelementcounts",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "FullElementCounts",
              "title": "FullElementCounts (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "FullElementCounts"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FullElementCounts } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FullElementCounts",
                "fields": [
                  {
                    "name": "C",
                    "type": "number"
                  },
                  {
                    "name": "H",
                    "type": "number"
                  },
                  {
                    "name": "O",
                    "type": "number"
                  },
                  {
                    "name": "N",
                    "type": "number"
                  },
                  {
                    "name": "Cl",
                    "type": "number"
                  },
                  {
                    "name": "Br",
                    "type": "number"
                  },
                  {
                    "name": "I",
                    "type": "number"
                  },
                  {
                    "name": "F",
                    "type": "number"
                  },
                  {
                    "name": "S",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FullElementCounts } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-organicformulaentity",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "OrganicFormulaEntity",
              "title": "OrganicFormulaEntity (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "OrganicFormulaEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { OrganicFormulaEntity } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OrganicFormulaEntity",
                "fields": [
                  {
                    "name": "counts",
                    "type": "FullElementCounts"
                  },
                  {
                    "name": "formulaString",
                    "type": "string"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"organic-formula\""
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
              "exampleCode": "import type { OrganicFormulaEntity } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-functionalgroupentity",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "FunctionalGroupEntity",
              "title": "FunctionalGroupEntity (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "FunctionalGroupEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FunctionalGroupEntity } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FunctionalGroupEntity",
                "fields": [
                  {
                    "name": "groupType",
                    "type": "FunctionalGroupType"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "iupacSuffix",
                    "type": "string"
                  },
                  {
                    "name": "iupacPrefix",
                    "type": "string"
                  },
                  {
                    "name": "position",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "polarity",
                    "type": "\"nonpolar\" | \"polar\" | \"ionic\""
                  },
                  {
                    "name": "kind",
                    "type": "\"functional-group\""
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
              "exampleCode": "import type { FunctionalGroupEntity } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-bondorder",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "BondOrder",
              "title": "BondOrder (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "BondOrder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BondOrder } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BondOrder",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BondOrder } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-moleculeatom",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MoleculeAtom",
              "title": "MoleculeAtom (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MoleculeAtom"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MoleculeAtom } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MoleculeAtom",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "element",
                    "type": "string"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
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
                    "name": "implicitH",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "highlightGroup",
                    "type": "FunctionalGroupType | undefined",
                    "optional": true
                  },
                  {
                    "name": "carbonDegree",
                    "type": "1 | 2 | 3 | 4 | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MoleculeAtom } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-moleculebond",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MoleculeBond",
              "title": "MoleculeBond (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MoleculeBond"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MoleculeBond } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MoleculeBond",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "from",
                    "type": "string"
                  },
                  {
                    "name": "to",
                    "type": "string"
                  },
                  {
                    "name": "order",
                    "type": "BondOrder"
                  },
                  {
                    "name": "highlight",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MoleculeBond } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-organicmoleculeentity",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "OrganicMoleculeEntity",
              "title": "interface OrganicMoleculeEntity",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "OrganicMoleculeEntity"
              },
              "summary": "Hợp đồng TypeScript cho thực thể phân tử hữu cơ 2D bất biến gồm atoms, bonds, functionalGroups và aromaticRings.",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { OrganicMoleculeEntity } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OrganicMoleculeEntity",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "iupacName",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "condensedFormula",
                    "type": "string"
                  },
                  {
                    "name": "atoms",
                    "type": "readonly MoleculeAtom[]"
                  },
                  {
                    "name": "bonds",
                    "type": "readonly MoleculeBond[]"
                  },
                  {
                    "name": "functionalGroups",
                    "type": "readonly FunctionalGroupType[]"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "aromaticRings",
                    "type": "readonly (readonly string[])[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"organic-molecule\""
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
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nconst mol = createPresetMolecule('benz1', 'benzene');\nreturn { kind: mol.kind, id: mol.id, atomCount: mol.atoms.length, bondCount: mol.bonds.length, frozen: Object.isFrozen(mol) };",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-irpeak",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "IrPeak",
              "title": "IrPeak (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "IrPeak"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { IrPeak } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IrPeak",
                "fields": [
                  {
                    "name": "wavenumber",
                    "type": "number"
                  },
                  {
                    "name": "transmittance",
                    "type": "number"
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "shape",
                    "type": "\"broad\" | \"medium\" | \"sharp\" | undefined",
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
              "exampleCode": "import type { IrPeak } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-irspectrumentity",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "IrSpectrumEntity",
              "title": "IrSpectrumEntity (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "IrSpectrumEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { IrSpectrumEntity } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IrSpectrumEntity",
                "fields": [
                  {
                    "name": "compoundName",
                    "type": "string"
                  },
                  {
                    "name": "peaks",
                    "type": "readonly IrPeak[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"ir-spectrum\""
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
              "exampleCode": "import type { IrSpectrumEntity } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-msfragment",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MsFragment",
              "title": "MsFragment (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MsFragment"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MsFragment } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MsFragment",
                "fields": [
                  {
                    "name": "mz",
                    "type": "number"
                  },
                  {
                    "name": "intensity",
                    "type": "number"
                  },
                  {
                    "name": "formula",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "isMolecularIon",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MsFragment } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-msspectrumentity",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MsSpectrumEntity",
              "title": "MsSpectrumEntity (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MsSpectrumEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MsSpectrumEntity } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MsSpectrumEntity",
                "fields": [
                  {
                    "name": "compoundName",
                    "type": "string"
                  },
                  {
                    "name": "fragments",
                    "type": "readonly MsFragment[]"
                  },
                  {
                    "name": "molecularIonMz",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"ms-spectrum\""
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
              "exampleCode": "import type { MsSpectrumEntity } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-polymermechanism",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PolymerMechanism",
              "title": "PolymerMechanism (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PolymerMechanism"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PolymerMechanism } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PolymerMechanism",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolymerMechanism } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-polymermaterialclass",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PolymerMaterialClass",
              "title": "PolymerMaterialClass (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PolymerMaterialClass"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PolymerMaterialClass } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PolymerMaterialClass",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolymerMaterialClass } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-polymerentity",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PolymerEntity",
              "title": "PolymerEntity (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PolymerEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PolymerEntity } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PolymerEntity",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "code",
                    "type": "string"
                  },
                  {
                    "name": "monomers",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "repeatUnitFormula",
                    "type": "string"
                  },
                  {
                    "name": "repeatUnitMass",
                    "type": "number"
                  },
                  {
                    "name": "mechanism",
                    "type": "PolymerMechanism"
                  },
                  {
                    "name": "materialClass",
                    "type": "PolymerMaterialClass"
                  },
                  {
                    "name": "degreeOfPolymerization",
                    "type": "number"
                  },
                  {
                    "name": "averageMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"polymer\""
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
              "exampleCode": "import type { PolymerEntity } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-reactionschemestep",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ReactionSchemeStep",
              "title": "ReactionSchemeStep (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ReactionSchemeStep"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ReactionSchemeStep } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ReactionSchemeStep",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "reactant",
                    "type": "string"
                  },
                  {
                    "name": "reagent",
                    "type": "string"
                  },
                  {
                    "name": "condition",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "product",
                    "type": "string"
                  },
                  {
                    "name": "reactionType",
                    "type": "string"
                  },
                  {
                    "name": "equationLatex",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ReactionSchemeStep } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-reactionschemeentity",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ReactionSchemeEntity",
              "title": "ReactionSchemeEntity (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ReactionSchemeEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ReactionSchemeEntity } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ReactionSchemeEntity",
                "fields": [
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "steps",
                    "type": "readonly ReactionSchemeStep[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"reaction-scheme\""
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
              "exampleCode": "import type { ReactionSchemeEntity } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-classificationresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ClassificationResult",
              "title": "ClassificationResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ClassificationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ClassificationResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ClassificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"classification-result\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "primaryClass",
                    "type": "FunctionalGroupType | \"hydrocarbon-derivative\""
                  },
                  {
                    "name": "functionalGroups",
                    "type": "readonly FunctionalGroupType[]"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "piBondsAndRingsSummary",
                    "type": "string"
                  },
                  {
                    "name": "carbonDegrees",
                    "type": "Readonly<{ readonly primary: number; readonly secondary: number; readonly tertiary: number; readonly quaternary: number; }>"
                  },
                  {
                    "name": "homologousSeries",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ClassificationResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-purificationinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PurificationInput",
              "title": "PurificationInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PurificationInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PurificationInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PurificationInput",
                "fields": [
                  {
                    "name": "components",
                    "type": "readonly { readonly name: string; readonly state: \"solid\" | \"liquid\"; readonly boilingPointC?: number | undefined; readonly solubilityWater?: \"high\" | \"low\" | \"insoluble\" | undefined; readonly solubilityOrganic?: \"high\" | \"low\" | \"insoluble\" | undefined; readonly polarity?: \"nonpolar\" | \"polar\" | \"moderate\" | undefined; }[]"
                  },
                  {
                    "name": "miscible",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "heatSensitive",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PurificationInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-purificationrecommendation",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PurificationRecommendation",
              "title": "PurificationRecommendation (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PurificationRecommendation"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PurificationRecommendation } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PurificationRecommendation",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"purification-recommendation\""
                  },
                  {
                    "name": "method",
                    "type": "\"simple-distillation\" | \"fractional-distillation\" | \"liquid-extraction\" | \"recrystallization\" | \"column-chromatography\""
                  },
                  {
                    "name": "methodVi",
                    "type": "string"
                  },
                  {
                    "name": "rationale",
                    "type": "string"
                  },
                  {
                    "name": "conditions",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "deltaBoilingPointC",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PurificationRecommendation } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-elementalanalysisinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ElementalAnalysisInput",
              "title": "ElementalAnalysisInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ElementalAnalysisInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ElementalAnalysisInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElementalAnalysisInput",
                "fields": [
                  {
                    "name": "mode",
                    "type": "\"percent\" | \"combustion\""
                  },
                  {
                    "name": "percentC",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "percentH",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "percentO",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "percentN",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "percentCl",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "percentBr",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "sampleMassG",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "massCO2G",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "massH2OG",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "volumeN2L_dkc",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "molarVolumeL",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElementalAnalysisInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-empiricalformularesult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "EmpiricalFormulaResult",
              "title": "EmpiricalFormulaResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "EmpiricalFormulaResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EmpiricalFormulaResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EmpiricalFormulaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"empirical-formula-result\""
                  },
                  {
                    "name": "empiricalFormula",
                    "type": "string"
                  },
                  {
                    "name": "counts",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "exactRatios",
                    "type": "Readonly<Record<string, BigRat>>"
                  },
                  {
                    "name": "empiricalMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "elementalPercents",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EmpiricalFormulaResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-molecularformularesult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MolecularFormulaResult",
              "title": "MolecularFormulaResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MolecularFormulaResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MolecularFormulaResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MolecularFormulaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"molecular-formula-result\""
                  },
                  {
                    "name": "empiricalFormula",
                    "type": "string"
                  },
                  {
                    "name": "molecularFormula",
                    "type": "string"
                  },
                  {
                    "name": "multiplierN",
                    "type": "number"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "counts",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MolecularFormulaResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-irbandmatch",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "IrBandMatch",
              "title": "IrBandMatch (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "IrBandMatch"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { IrBandMatch } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IrBandMatch",
                "fields": [
                  {
                    "name": "wavenumber",
                    "type": "number"
                  },
                  {
                    "name": "transmittance",
                    "type": "number"
                  },
                  {
                    "name": "bond",
                    "type": "string"
                  },
                  {
                    "name": "functionalGroup",
                    "type": "FunctionalGroupType | \"C-H\" | \"C=C\" | \"C#C\""
                  },
                  {
                    "name": "description",
                    "type": "string"
                  },
                  {
                    "name": "confidence",
                    "type": "\"medium\" | \"high\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IrBandMatch } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-iranalysisresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "IrAnalysisResult",
              "title": "IrAnalysisResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "IrAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { IrAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IrAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ir-analysis-result\""
                  },
                  {
                    "name": "compoundName",
                    "type": "string"
                  },
                  {
                    "name": "matches",
                    "type": "readonly IrBandMatch[]"
                  },
                  {
                    "name": "detectedGroups",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "summary",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IrAnalysisResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-msanalysisresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MsAnalysisResult",
              "title": "MsAnalysisResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MsAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MsAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MsAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ms-analysis-result\""
                  },
                  {
                    "name": "compoundName",
                    "type": "string"
                  },
                  {
                    "name": "molecularIonMz",
                    "type": "number"
                  },
                  {
                    "name": "basePeakMz",
                    "type": "number"
                  },
                  {
                    "name": "nitrogenRule",
                    "type": "\"odd-nitrogens\" | \"even-or-zero-nitrogens\""
                  },
                  {
                    "name": "neutralLosses",
                    "type": "readonly { readonly deltaMz: number; readonly fromMz: number; readonly toMz: number; readonly candidateLoss: string; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MsAnalysisResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-isomerrecord",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "IsomerRecord",
              "title": "IsomerRecord (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "IsomerRecord"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { IsomerRecord } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IsomerRecord",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "iupacName",
                    "type": "string"
                  },
                  {
                    "name": "condensedFormula",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "\"chain\" | \"position\" | \"functional\" | \"cis-trans\""
                  },
                  {
                    "name": "hasCisTrans",
                    "type": "boolean"
                  },
                  {
                    "name": "functionalGroup",
                    "type": "FunctionalGroupType"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IsomerRecord } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-isomerenumerationresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "IsomerEnumerationResult",
              "title": "IsomerEnumerationResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "IsomerEnumerationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { IsomerEnumerationResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IsomerEnumerationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"isomer-enumeration-result\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "totalStructuralIsomers",
                    "type": "number"
                  },
                  {
                    "name": "totalWithStereoisomers",
                    "type": "number"
                  },
                  {
                    "name": "isomers",
                    "type": "readonly IsomerRecord[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IsomerEnumerationResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-iupacnamespec",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "IupacNameSpec",
              "title": "IupacNameSpec (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "IupacNameSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { IupacNameSpec } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IupacNameSpec",
                "fields": [
                  {
                    "name": "classType",
                    "type": "\"alcohol\" | \"carboxylic_acid\" | \"amine\" | \"alkyne\" | \"ester\" | \"aldehyde\" | \"ketone\" | \"alkene\" | \"arene\" | \"alkane\""
                  },
                  {
                    "name": "mainChainCarbons",
                    "type": "number"
                  },
                  {
                    "name": "principalLocant",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "substituents",
                    "type": "readonly { readonly locant: number; readonly group: string; }[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "stereo",
                    "type": "\"cis\" | \"trans\" | \"E\" | \"Z\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "alkoxyCarbons",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "arenePositions",
                    "type": "readonly (number | \"o\" | \"m\" | \"p\")[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IupacNameSpec } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-iupacnameresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "IupacNameResult",
              "title": "IupacNameResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "IupacNameResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { IupacNameResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IupacNameResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"iupac-name-result\""
                  },
                  {
                    "name": "iupacName",
                    "type": "string"
                  },
                  {
                    "name": "rootChain",
                    "type": "string"
                  },
                  {
                    "name": "suffix",
                    "type": "string"
                  },
                  {
                    "name": "numberingRule",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IupacNameResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-alkanehalogenationresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AlkaneHalogenationResult",
              "title": "AlkaneHalogenationResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AlkaneHalogenationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AlkaneHalogenationResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AlkaneHalogenationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"alkane-halogenation-result\""
                  },
                  {
                    "name": "alkaneName",
                    "type": "string"
                  },
                  {
                    "name": "halogen",
                    "type": "\"Cl2\" | \"Br2\""
                  },
                  {
                    "name": "distinctMonoProducts",
                    "type": "number"
                  },
                  {
                    "name": "positions",
                    "type": "readonly { readonly carbonLabel: string; readonly carbonDegree: 1 | 2 | 3; readonly equivalentHydrogens: number; readonly relativeRate: number; readonly percentage: number; readonly productName: string; }[]"
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AlkaneHalogenationResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-crackingoctaneinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CrackingOctaneInput",
              "title": "CrackingOctaneInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CrackingOctaneInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CrackingOctaneInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CrackingOctaneInput",
                "fields": [
                  {
                    "name": "alkaneCarbons",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "blend",
                    "type": "readonly { readonly name: string; readonly volumeFraction: number; readonly octaneRating: number; }[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CrackingOctaneInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-crackingoctaneresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CrackingOctaneResult",
              "title": "CrackingOctaneResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CrackingOctaneResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CrackingOctaneResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CrackingOctaneResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"cracking-octane-result\""
                  },
                  {
                    "name": "crackingPairs",
                    "type": "readonly { readonly alkane: string; readonly alkene: string; readonly equation: string; }[]"
                  },
                  {
                    "name": "blendOctaneNumber",
                    "type": "MathValue"
                  },
                  {
                    "name": "antiknockGrade",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CrackingOctaneResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-markovnikovinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MarkovnikovInput",
              "title": "MarkovnikovInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MarkovnikovInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MarkovnikovInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MarkovnikovInput",
                "fields": [
                  {
                    "name": "substrate",
                    "type": "string"
                  },
                  {
                    "name": "substrateType",
                    "type": "\"alkyne\" | \"alkene\""
                  },
                  {
                    "name": "leftSubstituentsH",
                    "type": "number"
                  },
                  {
                    "name": "rightSubstituentsH",
                    "type": "number"
                  },
                  {
                    "name": "reagent",
                    "type": "\"Cl2\" | \"Br2\" | \"H2\" | \"HBr\" | \"HCl\" | \"H2O\" | \"KMnO4\" | \"AgNO3/NH3\""
                  },
                  {
                    "name": "isTerminalAlkyne",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MarkovnikovInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-markovnikovresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "MarkovnikovResult",
              "title": "MarkovnikovResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "MarkovnikovResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MarkovnikovResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MarkovnikovResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"markovnikov-result\""
                  },
                  {
                    "name": "substrate",
                    "type": "string"
                  },
                  {
                    "name": "reagent",
                    "type": "string"
                  },
                  {
                    "name": "ruleApplied",
                    "type": "string"
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  },
                  {
                    "name": "minorProduct",
                    "type": "string | null"
                  },
                  {
                    "name": "observation",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MarkovnikovResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-arenesubstitutionresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AreneSubstitutionResult",
              "title": "AreneSubstitutionResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AreneSubstitutionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AreneSubstitutionResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AreneSubstitutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"arene-substitution-result\""
                  },
                  {
                    "name": "substituent",
                    "type": "string"
                  },
                  {
                    "name": "directingEffect",
                    "type": "\"ortho-para-activating\" | \"ortho-para-deactivating\" | \"meta-deactivating\""
                  },
                  {
                    "name": "reactivityVsBenzene",
                    "type": "\"faster\" | \"slower\" | \"reference\""
                  },
                  {
                    "name": "majorPositions",
                    "type": "readonly (\"ortho\" | \"meta\" | \"para\")[]"
                  },
                  {
                    "name": "majorProducts",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "sideChainOxidationProduct",
                    "type": "string | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AreneSubstitutionResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-zaitsevinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ZaitsevInput",
              "title": "ZaitsevInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ZaitsevInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ZaitsevInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ZaitsevInput",
                "fields": [
                  {
                    "name": "haloalkaneName",
                    "type": "string"
                  },
                  {
                    "name": "halogen",
                    "type": "\"Cl\" | \"Br\" | \"I\""
                  },
                  {
                    "name": "betaCarbonLeftH",
                    "type": "number"
                  },
                  {
                    "name": "betaCarbonRightH",
                    "type": "number"
                  },
                  {
                    "name": "medium",
                    "type": "\"aqueous-NaOH\" | \"alcoholic-KOH\""
                  },
                  {
                    "name": "majorAlkeneName",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "minorAlkeneName",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ZaitsevInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-zaitsevresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "ZaitsevResult",
              "title": "ZaitsevResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "ZaitsevResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ZaitsevResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ZaitsevResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"zaitsev-result\""
                  },
                  {
                    "name": "mechanism",
                    "type": "\"SN-hydrolysis\" | \"E-elimination-Zaitsev\""
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  },
                  {
                    "name": "minorProduct",
                    "type": "string | null"
                  },
                  {
                    "name": "ruleExplanation",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ZaitsevResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-alcoholanalysisinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AlcoholAnalysisInput",
              "title": "AlcoholAnalysisInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AlcoholAnalysisInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AlcoholAnalysisInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AlcoholAnalysisInput",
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
                    "name": "carbonCount",
                    "type": "number"
                  },
                  {
                    "name": "ohCount",
                    "type": "number"
                  },
                  {
                    "name": "vicinalOh",
                    "type": "boolean"
                  },
                  {
                    "name": "degree",
                    "type": "1 | 2 | 3"
                  },
                  {
                    "name": "moles",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AlcoholAnalysisInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-alcoholanalysisresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AlcoholAnalysisResult",
              "title": "AlcoholAnalysisResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AlcoholAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AlcoholAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AlcoholAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"alcohol-analysis-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "degree",
                    "type": "1 | 2 | 3"
                  },
                  {
                    "name": "hBondStrength",
                    "type": "\"strong-polyol\" | \"moderate-monol\""
                  },
                  {
                    "name": "estimatedBoilingPointC",
                    "type": "number"
                  },
                  {
                    "name": "h2MolesWithNa",
                    "type": "number"
                  },
                  {
                    "name": "cuoOxidationProduct",
                    "type": "string"
                  },
                  {
                    "name": "dehydration140C",
                    "type": "string"
                  },
                  {
                    "name": "dehydration170C",
                    "type": "string"
                  },
                  {
                    "name": "formsCuOH2Complex",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AlcoholAnalysisResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-phenolreactivityresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PhenolReactivityResult",
              "title": "PhenolReactivityResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PhenolReactivityResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PhenolReactivityResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PhenolReactivityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"phenol-reactivity-result\""
                  },
                  {
                    "name": "acidStrengthOrder",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "pKa",
                    "type": "number"
                  },
                  {
                    "name": "reactsWithNa",
                    "type": "boolean"
                  },
                  {
                    "name": "reactsWithNaOH",
                    "type": "boolean"
                  },
                  {
                    "name": "reactsWithNaHCO3",
                    "type": "boolean"
                  },
                  {
                    "name": "br2WaterProduct",
                    "type": "string"
                  },
                  {
                    "name": "hno3Product",
                    "type": "string"
                  },
                  {
                    "name": "mutualInfluenceNote",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhenolReactivityResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-carbonyltestinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CarbonylTestInput",
              "title": "CarbonylTestInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CarbonylTestInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CarbonylTestInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CarbonylTestInput",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "groupType",
                    "type": "\"alcohol\" | \"aldehyde\" | \"ketone\""
                  },
                  {
                    "name": "isFormaldehyde",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "hasMethylCarbonylOrCarbinol",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "moles",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CarbonylTestInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-carbonyltestresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CarbonylTestResult",
              "title": "CarbonylTestResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CarbonylTestResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CarbonylTestResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CarbonylTestResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"carbonyl-test-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "reductionProduct",
                    "type": "string"
                  },
                  {
                    "name": "tollensPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "agMolesProduced",
                    "type": "number"
                  },
                  {
                    "name": "cuOH2HeatedPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "iodoformPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "hcnAdditionProduct",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CarbonylTestResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-acidstrengthitem",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AcidStrengthItem",
              "title": "AcidStrengthItem (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AcidStrengthItem"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AcidStrengthItem } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AcidStrengthItem",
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
                    "name": "pKa",
                    "type": "number"
                  },
                  {
                    "name": "inductiveNote",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AcidStrengthItem } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-acidstrengthcomparisonresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AcidStrengthComparisonResult",
              "title": "AcidStrengthComparisonResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AcidStrengthComparisonResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AcidStrengthComparisonResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AcidStrengthComparisonResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"acid-strength-comparison\""
                  },
                  {
                    "name": "rankedStrongestToWeakest",
                    "type": "readonly (AcidStrengthItem & { readonly Ka: number; readonly rank: number; })[]"
                  },
                  {
                    "name": "strongest",
                    "type": "string"
                  },
                  {
                    "name": "weakest",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AcidStrengthComparisonResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-fischeresterificationinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "FischerEsterificationInput",
              "title": "FischerEsterificationInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "FischerEsterificationInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FischerEsterificationInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FischerEsterificationInput",
                "fields": [
                  {
                    "name": "acidName",
                    "type": "string"
                  },
                  {
                    "name": "alcoholName",
                    "type": "string"
                  },
                  {
                    "name": "acidMoles",
                    "type": "number"
                  },
                  {
                    "name": "alcoholMoles",
                    "type": "number"
                  },
                  {
                    "name": "kc",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "actualEsterMoles",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FischerEsterificationInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-fischeresterificationresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "FischerEsterificationResult",
              "title": "FischerEsterificationResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "FischerEsterificationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FischerEsterificationResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FischerEsterificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fischer-esterification-result\""
                  },
                  {
                    "name": "esterName",
                    "type": "string"
                  },
                  {
                    "name": "kc",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumEsterMoles",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumAcidMoles",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumAlcoholMoles",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumWaterMoles",
                    "type": "number"
                  },
                  {
                    "name": "theoreticalYieldPercent",
                    "type": "number"
                  },
                  {
                    "name": "actualYieldPercent",
                    "type": "number"
                  },
                  {
                    "name": "limitingReagent",
                    "type": "\"alcohol\" | \"acid\" | \"stoichiometric\""
                  },
                  {
                    "name": "shiftStrategies",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FischerEsterificationResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-esterhydrolysisinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "EsterHydrolysisInput",
              "title": "EsterHydrolysisInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "EsterHydrolysisInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EsterHydrolysisInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EsterHydrolysisInput",
                "fields": [
                  {
                    "name": "esterName",
                    "type": "string"
                  },
                  {
                    "name": "esterFormula",
                    "type": "string"
                  },
                  {
                    "name": "esterMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "esterMoles",
                    "type": "number"
                  },
                  {
                    "name": "esterType",
                    "type": "\"monoester\" | \"diester\" | \"triester\" | \"phenyl-ester\""
                  },
                  {
                    "name": "medium",
                    "type": "\"acid\" | \"alkali\""
                  },
                  {
                    "name": "alkali",
                    "type": "\"NaOH\" | \"KOH\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "alkaliMoles",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "acidPartMass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "alcoholPartMass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "yieldPercent",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EsterHydrolysisInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-esterhydrolysisresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "EsterHydrolysisResult",
              "title": "EsterHydrolysisResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "EsterHydrolysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EsterHydrolysisResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EsterHydrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ester-hydrolysis-result\""
                  },
                  {
                    "name": "esterName",
                    "type": "string"
                  },
                  {
                    "name": "medium",
                    "type": "\"acid\" | \"alkali\""
                  },
                  {
                    "name": "reversible",
                    "type": "boolean"
                  },
                  {
                    "name": "stoichiometryRatioAlkaliToEster",
                    "type": "number"
                  },
                  {
                    "name": "alkaliConsumedMoles",
                    "type": "number"
                  },
                  {
                    "name": "saltMassG",
                    "type": "number"
                  },
                  {
                    "name": "alcoholOrWaterMassG",
                    "type": "number"
                  },
                  {
                    "name": "massConservationCheck",
                    "type": "MathValue"
                  },
                  {
                    "name": "productsSummary",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EsterHydrolysisResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-lipidindicesinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "LipidIndicesInput",
              "title": "LipidIndicesInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "LipidIndicesInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LipidIndicesInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LipidIndicesInput",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "doubleBondsPerMolecule",
                    "type": "number"
                  },
                  {
                    "name": "freeFattyAcidMgKohPerG",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "sampleMassG",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LipidIndicesInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-lipidindicesresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "LipidIndicesResult",
              "title": "LipidIndicesResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "LipidIndicesResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LipidIndicesResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LipidIndicesResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lipid-indices-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "acidValue",
                    "type": "number"
                  },
                  {
                    "name": "esterValue",
                    "type": "number"
                  },
                  {
                    "name": "saponificationValue",
                    "type": "number"
                  },
                  {
                    "name": "iodineValue",
                    "type": "number"
                  },
                  {
                    "name": "h2MolesForHydrogenation",
                    "type": "number"
                  },
                  {
                    "name": "h2VolumeDkcl",
                    "type": "number"
                  },
                  {
                    "name": "stateAtRoomTemp",
                    "type": "\"liquid-oil\" | \"solid-fat\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LipidIndicesResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-surfactantinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SurfactantInput",
              "title": "SurfactantInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SurfactantInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SurfactantInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SurfactantInput",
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
                    "name": "kind",
                    "type": "\"soap\" | \"synthetic-detergent\""
                  },
                  {
                    "name": "tailCarbons",
                    "type": "number"
                  },
                  {
                    "name": "headGroup",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SurfactantInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-surfactantanalysisresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SurfactantAnalysisResult",
              "title": "SurfactantAnalysisResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SurfactantAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SurfactantAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SurfactantAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"surfactant-analysis-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "hydrophilicHead",
                    "type": "string"
                  },
                  {
                    "name": "hydrophobicTail",
                    "type": "string"
                  },
                  {
                    "name": "hardWaterPrecipitate",
                    "type": "boolean"
                  },
                  {
                    "name": "hardWaterNote",
                    "type": "string"
                  },
                  {
                    "name": "micelleMechanism",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SurfactantAnalysisResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-carbohydrateanalysisresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CarbohydrateAnalysisResult",
              "title": "CarbohydrateAnalysisResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CarbohydrateAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CarbohydrateAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CarbohydrateAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"carbohydrate-analysis-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "\"monosaccharide\" | \"disaccharide\" | \"polysaccharide\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "molarMassUnit",
                    "type": "number"
                  },
                  {
                    "name": "formsSummary",
                    "type": "string"
                  },
                  {
                    "name": "glycosidicBond",
                    "type": "string | null"
                  },
                  {
                    "name": "isReducingSugar",
                    "type": "boolean"
                  },
                  {
                    "name": "dissolvesCuOH2",
                    "type": "boolean"
                  },
                  {
                    "name": "tollensPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "decolorizesBr2Water",
                    "type": "boolean"
                  },
                  {
                    "name": "iodineColorTest",
                    "type": "string"
                  },
                  {
                    "name": "schweizerSoluble",
                    "type": "boolean"
                  },
                  {
                    "name": "quantitativeYield",
                    "type": "Readonly<{ readonly reaction: string; readonly inputMassG: number; readonly efficiencyPercent: number; readonly productName: string; readonly productMassG: number; }> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CarbohydrateAnalysisResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-amineanalysisresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AmineAnalysisResult",
              "title": "AmineAnalysisResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AmineAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AmineAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AmineAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"amine-analysis-result\""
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
                    "name": "degree",
                    "type": "1 | 2 | 3"
                  },
                  {
                    "name": "isAromatic",
                    "type": "boolean"
                  },
                  {
                    "name": "pKb",
                    "type": "number"
                  },
                  {
                    "name": "baseStrengthVsAmmonia",
                    "type": "\"stronger\" | \"weaker\" | \"similar\""
                  },
                  {
                    "name": "litmusColor",
                    "type": "\"blue\" | \"unchanged\""
                  },
                  {
                    "name": "hno2Product",
                    "type": "string"
                  },
                  {
                    "name": "br2WaterObservation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AmineAnalysisResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-aminoacidisoelectricinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AminoAcidIsoelectricInput",
              "title": "AminoAcidIsoelectricInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AminoAcidIsoelectricInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AminoAcidIsoelectricInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AminoAcidIsoelectricInput",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "code",
                    "type": "string"
                  },
                  {
                    "name": "pKa1",
                    "type": "number"
                  },
                  {
                    "name": "pKa2",
                    "type": "number"
                  },
                  {
                    "name": "pKaSideChain",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "sideChainType",
                    "type": "\"neutral\" | \"acidic\" | \"basic\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "testPh",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AminoAcidIsoelectricInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-aminoacidisoelectricresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "AminoAcidIsoelectricResult",
              "title": "AminoAcidIsoelectricResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "AminoAcidIsoelectricResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AminoAcidIsoelectricResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AminoAcidIsoelectricResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"amino-acid-isoelectric-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "pI",
                    "type": "number"
                  },
                  {
                    "name": "dominantFormAtTestPh",
                    "type": "\"cation\" | \"zwitterion\" | \"anion\""
                  },
                  {
                    "name": "netChargeSign",
                    "type": "\"+\" | \"0\" | \"-\""
                  },
                  {
                    "name": "testPh",
                    "type": "number"
                  },
                  {
                    "name": "polyamideCondensationNote",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AminoAcidIsoelectricResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-peptidehydrolysisinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PeptideHydrolysisInput",
              "title": "PeptideHydrolysisInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PeptideHydrolysisInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PeptideHydrolysisInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PeptideHydrolysisInput",
                "fields": [
                  {
                    "name": "sequence",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "peptideMoles",
                    "type": "number"
                  },
                  {
                    "name": "reagent",
                    "type": "\"HCl\" | \"H2O\" | \"NaOH\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "partialFragmentLength",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PeptideHydrolysisInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-peptidehydrolysisresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PeptideHydrolysisResult",
              "title": "PeptideHydrolysisResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PeptideHydrolysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PeptideHydrolysisResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PeptideHydrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"peptide-hydrolysis-result\""
                  },
                  {
                    "name": "sequenceLabel",
                    "type": "string"
                  },
                  {
                    "name": "residueCount",
                    "type": "number"
                  },
                  {
                    "name": "peptideBondCount",
                    "type": "number"
                  },
                  {
                    "name": "peptideMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "biuretPositive",
                    "type": "boolean"
                  },
                  {
                    "name": "waterConsumedMoles",
                    "type": "number"
                  },
                  {
                    "name": "reagentConsumedMoles",
                    "type": "number"
                  },
                  {
                    "name": "totalProductMassG",
                    "type": "number"
                  },
                  {
                    "name": "possiblePartialFragments",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PeptideHydrolysisResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-polymeranalysisinput",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PolymerAnalysisInput",
              "title": "PolymerAnalysisInput (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PolymerAnalysisInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PolymerAnalysisInput } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PolymerAnalysisInput",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "code",
                    "type": "string"
                  },
                  {
                    "name": "repeatUnitMass",
                    "type": "number"
                  },
                  {
                    "name": "averageMolarMass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "degreeN",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "mechanism",
                    "type": "PolymerMechanism"
                  },
                  {
                    "name": "materialClass",
                    "type": "PolymerMaterialClass"
                  },
                  {
                    "name": "copolymerMonomerBMass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "copolymerRatioAtoB",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolymerAnalysisInput } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-polymeranalysisresult",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PolymerAnalysisResult",
              "title": "PolymerAnalysisResult (fastorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastorganicchemistry/types",
              "exportSubpaths": [
                "fastorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PolymerAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry/types) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry/types",
                  "purpose": "Subpath export fastorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PolymerAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PolymerAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"polymer-analysis-result\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "code",
                    "type": "string"
                  },
                  {
                    "name": "mechanism",
                    "type": "PolymerMechanism"
                  },
                  {
                    "name": "materialClass",
                    "type": "PolymerMaterialClass"
                  },
                  {
                    "name": "degreeOfPolymerization",
                    "type": "number"
                  },
                  {
                    "name": "averageMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "copolymerMassFractionA",
                    "type": "number | null"
                  },
                  {
                    "name": "typicalApplications",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolymerAnalysisResult } from 'fastorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-createorganicmoleculespec",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CreateOrganicMoleculeSpec",
              "title": "CreateOrganicMoleculeSpec (fastorganicchemistry)",
              "kind": "type",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CreateOrganicMoleculeSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CreateOrganicMoleculeSpec } from 'fastorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreateOrganicMoleculeSpec",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "iupacName",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "condensedFormula",
                    "type": "string"
                  },
                  {
                    "name": "atoms",
                    "type": "readonly MoleculeAtom[]"
                  },
                  {
                    "name": "bonds",
                    "type": "readonly MoleculeBond[]"
                  },
                  {
                    "name": "functionalGroups",
                    "type": "readonly FunctionalGroupType[]"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "aromaticRings",
                    "type": "readonly (readonly string[])[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CreateOrganicMoleculeSpec } from 'fastorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-createpolymerspec",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CreatePolymerSpec",
              "title": "CreatePolymerSpec (fastorganicchemistry)",
              "kind": "type",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CreatePolymerSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CreatePolymerSpec } from 'fastorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreatePolymerSpec",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "code",
                    "type": "string"
                  },
                  {
                    "name": "monomers",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "repeatUnitFormula",
                    "type": "string"
                  },
                  {
                    "name": "repeatUnitMass",
                    "type": "number"
                  },
                  {
                    "name": "mechanism",
                    "type": "PolymerMechanism"
                  },
                  {
                    "name": "materialClass",
                    "type": "PolymerMaterialClass"
                  },
                  {
                    "name": "degreeOfPolymerization",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CreatePolymerSpec } from 'fastorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-presetmoleculename",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "PresetMoleculeName",
              "title": "PresetMoleculeName (fastorganicchemistry)",
              "kind": "type",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "PresetMoleculeName"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PresetMoleculeName } from 'fastorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PresetMoleculeName",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PresetMoleculeName } from 'fastorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-supportedalkanename",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "SupportedAlkaneName",
              "title": "SupportedAlkaneName (fastorganicchemistry)",
              "kind": "type",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "SupportedAlkaneName"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SupportedAlkaneName } from 'fastorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SupportedAlkaneName",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SupportedAlkaneName } from 'fastorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-carbohydratetype",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CarbohydrateType",
              "title": "CarbohydrateType (fastorganicchemistry)",
              "kind": "type",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CarbohydrateType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CarbohydrateType } from 'fastorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CarbohydrateType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CarbohydrateType } from 'fastorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-carbohydrateyieldoptions",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CarbohydrateYieldOptions",
              "title": "CarbohydrateYieldOptions (fastorganicchemistry)",
              "kind": "type",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CarbohydrateYieldOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CarbohydrateYieldOptions } from 'fastorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CarbohydrateYieldOptions",
                "fields": [
                  {
                    "name": "reaction",
                    "type": "\"fermentation\" | \"hydrolysis\" | \"cellulose-trinitrate\" | \"tollens-ag\""
                  },
                  {
                    "name": "inputMassG",
                    "type": "number"
                  },
                  {
                    "name": "efficiencyPercent",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CarbohydrateYieldOptions } from 'fastorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-commonaminename",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CommonAmineName",
              "title": "CommonAmineName (fastorganicchemistry)",
              "kind": "type",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CommonAmineName"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CommonAmineName } from 'fastorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CommonAmineName",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CommonAmineName } from 'fastorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastorganicchemistry-cistransspec",
              "groupId": "fastorganicchemistry-sdk-types",
              "name": "CisTransSpec",
              "title": "CisTransSpec (fastorganicchemistry)",
              "kind": "type",
              "subpath": "fastorganicchemistry",
              "exportSubpaths": [
                "fastorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "type",
                "targetObject": "CisTransSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastorganicchemistry) của fastorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastorganicchemistry",
                  "purpose": "Subpath export fastorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CisTransSpec } from 'fastorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CisTransSpec",
                "fields": [
                  {
                    "name": "leftGroupA",
                    "type": "string"
                  },
                  {
                    "name": "leftGroupB",
                    "type": "string"
                  },
                  {
                    "name": "rightGroupC",
                    "type": "string"
                  },
                  {
                    "name": "rightGroupD",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CisTransSpec } from 'fastorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            }
          ]
        }
      ]
    },
    {
      "id": "fastorganicchemistry-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastorganicchemistry-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastorganicchemistry-internal-scene-ir-ts",
              "groupId": "fastorganicchemistry-internal-modules",
              "name": "internal/scene-ir.ts",
              "title": "Module nội bộ scene-ir.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-ir.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastorganicchemistry.",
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
              "id": "fastorganicchemistry-internal-utils-freeze-ts",
              "groupId": "fastorganicchemistry-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastorganicchemistry.",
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
              "id": "fastorganicchemistry-internal-validation-index-ts",
              "groupId": "fastorganicchemistry-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastorganicchemistry.",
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
