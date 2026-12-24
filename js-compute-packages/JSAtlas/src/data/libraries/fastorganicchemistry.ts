import type { JsLibrary } from '../../types/atlas';

export const fastorganicchemistryLibrary: JsLibrary = {
  "id": "fastorganicchemistry",
  "name": "FastOrganicChemistry",
  "packageName": "fastorganicchemistry",
  "version": "2.0.0",
  "description": "Hóa học hữu cơ: Hiđrocacbon, Ancol–Phenol, Anđehit–Xeton, Axit–Este–Lipit, Cacbohiđrat, Amin–Amino axit–Peptit, Polime & Phổ IR/MS kèm SceneIR.",
  "stats": {
    "computeCount": 40,
    "sceneBuilderCount": 21,
    "typeCount": 116,
    "internalCount": 3,
    "visualExampleCount": 18,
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "ClassificationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ClassificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'classification-result'"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "primaryClass",
                    "type": "FunctionalGroupType | 'hydrocarbon-derivative'"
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
                    "type": "Readonly<{"
                  },
                  {
                    "name": "primary",
                    "type": "number"
                  },
                  {
                    "name": "secondary",
                    "type": "number"
                  },
                  {
                    "name": "tertiary",
                    "type": "number"
                  },
                  {
                    "name": "quaternary",
                    "type": "number"
                  },
                  {
                    "name": "homologousSeries",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { classifyOrganicCompound, createPresetMolecule } from 'fastorganicchemistry';\nconst mol = createPresetMolecule('tol1', 'toluene');\nreturn classifyOrganicCompound(mol);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ClassificationResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDegreeOfUnsaturation } from 'fastorganicchemistry';\nreturn {\n  benzene_C6H6: computeDegreeOfUnsaturation({ C: 6, H: 6 }),\n  styrene_C8H8: computeDegreeOfUnsaturation({ C: 8, H: 8 }),\n  ethylAcetate_C4H8O2: computeDegreeOfUnsaturation({ C: 4, H: 8, O: 2 }),\n  glycine_C2H5NO2: computeDegreeOfUnsaturation({ C: 2, H: 5, N: 1, O: 2 }),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                    "type": "'nonpolar' | 'polar' | 'ionic'"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createFunctionalGroup } from 'fastorganicchemistry';\nconst cooh = createFunctionalGroup('fgCOOH', 'carboxylic_acid', 1);\nreturn cooh;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FunctionalGroupEntity (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "createOrganicFormula(id: string, counts: ElementCounts): OrganicFormulaEntity",
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createOrganicFormula } from 'fastorganicchemistry';\nconst f = createOrganicFormula('glucose', { C: 6, H: 12, O: 6 });\nreturn f;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OrganicFormulaEntity (entity) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createOrganicMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst mol = createOrganicMolecule('vinylChloride', {\n  name: 'Vinyl chloride',\n  iupacName: 'chloroethene',\n  formula: 'C2H3Cl',\n  condensedFormula: 'CH2=CH-Cl',\n  atoms: [\n    { id: 'C1', element: 'C', label: 'CH2', x: -1.2, y: 0, carbonDegree: 1, highlightGroup: 'alkene' },\n    { id: 'C2', element: 'C', label: 'CH', x: 0, y: 0.7, carbonDegree: 2, highlightGroup: 'alkene' },\n    { id: 'Cl1', element: 'Cl', label: 'Cl', x: 1.2, y: 0, highlightGroup: 'haloalkane' },\n  ],\n  bonds: [\n    { id: 'b1', from: 'C1', to: 'C2', order: 2, highlight: true },\n    { id: 'b2', from: 'C2', to: 'Cl1', order: 1, highlight: true },\n  ],\n  functionalGroups: ['alkene', 'haloalkane'],\n  molarMass: 62.5,\n  degreeOfUnsaturation: 1,\n});\nconst scene = buildMoleculeScene(mol, { theme: 'sgk-vietnam' });\nreturn { molecule: mol, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createOrganicMolecule → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst styrene = createPresetMolecule('styreneMol', 'styrene');\nconst scene = buildMoleculeScene(styrene, { theme: 'nordic-textbook' });\nreturn { name: styrene.name, formula: styrene.formula, k: styrene.degreeOfUnsaturation, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createPresetMolecule → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createReactionScheme } from 'fastorganicchemistry';\nimport { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scheme = createReactionScheme('starchToEster', 'Chuỗi điều chế Ethyl Acetate từ Tinh bột', [\n  { id: 's1', reactant: '(C6H10O5)n', reagent: 'H2O, H+, t°', product: 'C6H12O6', reactionType: 'Thủy phân' },\n  { id: 's2', reactant: 'C6H12O6', reagent: 'Enzyme', product: 'C2H5OH', reactionType: 'Lên men' },\n  { id: 's3', reactant: 'C2H5OH', reagent: 'CH3COOH, H2SO4 đ', product: 'CH3COOC2H5', reactionType: 'Ester hóa' },\n]);\nconst scene = buildMechanismScene(scheme, { theme: 'sgk-vietnam' });\nreturn { title: scheme.title, stepCount: scheme.steps.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createReactionScheme → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "EmpiricalFormulaResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EmpiricalFormulaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'empirical-formula-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { determineEmpiricalFormula } from 'fastorganicchemistry';\nreturn determineEmpiricalFormula({\n  mode: 'combustion',\n  sampleMassG: 3.0,\n  massCO2G: 4.4,\n  massH2OG: 1.8,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmpiricalFormulaResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "MolecularFormulaResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MolecularFormulaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'molecular-formula-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMsSpectrum, determineEmpiricalFormula, determineMolecularFormula } from 'fastorganicchemistry';\nconst emp = determineEmpiricalFormula({ mode: 'percent', percentC: 40, percentH: 6.67, percentO: 53.33 });\nconst ms = createMsSpectrum('msAc', 'Acetic acid', [{ mz: 43, intensity: 100 }, { mz: 60, intensity: 65, isMolecularIon: true }]);\nreturn determineMolecularFormula(emp, ms);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MolecularFormulaResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "enumerateIsomers(formula: string | OrganicFormulaEntity, options?: { filterGroup?: FunctionalGroupType }): IsomerEnumerationResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { enumerateIsomers } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst res = enumerateIsomers('C4H8O2');\nconst table = createDataTable(\n  'Đồng phân cấu tạo của C4H8O2 (Acid & Ester)',\n  [\n    { key: 'iupacName', label: 'Danh pháp IUPAC' },\n    { key: 'condensedFormula', label: 'Công thức cấu tạo' },\n    { key: 'functionalGroup', label: 'Nhóm chức' },\n  ],\n  res.isomers.map((i) => ({ iupacName: i.iupacName, condensedFormula: i.condensedFormula, functionalGroup: i.functionalGroup })),\n);\nreturn { formula: res.formula, totalStructuralIsomers: res.totalStructuralIsomers, table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { hasCisTransIsomerism } from 'fastorganicchemistry';\nreturn {\n  but2ene: hasCisTransIsomerism({ leftGroupA: 'CH3', leftGroupB: 'H', rightGroupC: 'CH3', rightGroupD: 'H' }),\n  propene: hasCisTransIsomerism({ leftGroupA: 'H', leftGroupB: 'H', rightGroupC: 'CH3', rightGroupD: 'H' }),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "IupacNameResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IupacNameResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'iupac-name-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { nameIupac } from 'fastorganicchemistry';\nreturn nameIupac({\n  classType: 'alkene',\n  mainChainCarbons: 5,\n  principalLocant: 2,\n  stereo: 'trans',\n  substituents: [{ locant: 4, group: 'methyl' }],\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IupacNameResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "PurificationRecommendation"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PurificationRecommendation",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'purification-recommendation'"
                  },
                  {
                    "name": "method",
                    "type": "'simple-distillation' | 'fractional-distillation' | 'liquid-extraction' | 'recrystallization' | 'column-chromatography'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { selectPurificationMethod } from 'fastorganicchemistry';\nreturn selectPurificationMethod({\n  components: [\n    { name: 'Ethanol', state: 'liquid', boilingPointC: 78.3 },\n    { name: 'Nước', state: 'liquid', boilingPointC: 100.0 },\n  ],\n  miscible: true,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PurificationRecommendation (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeAlkaneHalogenation(alkaneName: SupportedAlkaneName, halogen?: \"Cl2\" | \"Br2\"): AlkaneHalogenationResult",
                "parameters": [],
                "returnType": "AlkaneHalogenationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AlkaneHalogenationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'alkane-halogenation-result'"
                  },
                  {
                    "name": "alkaneName",
                    "type": "string"
                  },
                  {
                    "name": "halogen",
                    "type": "'Cl2' | 'Br2'"
                  },
                  {
                    "name": "distinctMonoProducts",
                    "type": "number"
                  },
                  {
                    "name": "positions",
                    "type": "readonly {"
                  },
                  {
                    "name": "carbonLabel",
                    "type": "string"
                  },
                  {
                    "name": "carbonDegree",
                    "type": "1 | 2 | 3"
                  },
                  {
                    "name": "equivalentHydrogens",
                    "type": "number"
                  },
                  {
                    "name": "relativeRate",
                    "type": "number"
                  },
                  {
                    "name": "percentage",
                    "type": "number"
                  },
                  {
                    "name": "productName",
                    "type": "string"
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeAlkaneHalogenation } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst res = analyzeAlkaneHalogenation('isopentane', 'Cl2');\nconst table = createDataTable(\n  'Phân bố sản phẩm monoclo hóa isopentane',\n  [\n    { key: 'carbonLabel', label: 'Vị trí Carbon' },\n    { key: 'productName', label: 'Sản phẩm' },\n    { key: 'percentage', label: 'Tỉ lệ (%)', align: 'right' },\n  ],\n  res.positions.map((p) => ({ carbonLabel: p.carbonLabel, productName: p.productName, percentage: p.percentage })),\n);\nreturn { distinctMonoProducts: res.distinctMonoProducts, majorProduct: res.majorProduct, table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlkaneHalogenationResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "CrackingOctaneResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CrackingOctaneResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'cracking-octane-result'"
                  },
                  {
                    "name": "crackingPairs",
                    "type": "readonly {"
                  },
                  {
                    "name": "alkane",
                    "type": "string"
                  },
                  {
                    "name": "alkene",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeCrackingAndOctane } from 'fastorganicchemistry';\nreturn computeCrackingAndOctane({\n  alkaneCarbons: 5,\n  blend: [\n    { name: 'Isooctane', volumeFraction: 0.92, octaneRating: 100 },\n    { name: 'n-Heptane', volumeFraction: 0.08, octaneRating: 0 },\n  ],\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CrackingOctaneResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "predictAreneSubstitution(substituent, electrophile?): AreneSubstitutionResult",
                "parameters": [],
                "returnType": "AreneSubstitutionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AreneSubstitutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'arene-substitution-result'"
                  },
                  {
                    "name": "substituent",
                    "type": "string"
                  },
                  {
                    "name": "directingEffect",
                    "type": "'ortho-para-activating' | 'ortho-para-deactivating' | 'meta-deactivating'"
                  },
                  {
                    "name": "reactivityVsBenzene",
                    "type": "'faster' | 'slower' | 'reference'"
                  },
                  {
                    "name": "majorPositions",
                    "type": "readonly ('ortho' | 'meta' | 'para')[]"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { predictAreneSubstitution } from 'fastorganicchemistry';\nreturn predictAreneSubstitution('-CH3', 'HNO3/H2SO4');",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AreneSubstitutionResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "MarkovnikovResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MarkovnikovResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'markovnikov-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { predictMarkovnikovAddition } from 'fastorganicchemistry';\nreturn predictMarkovnikovAddition({\n  substrate: 'CH2=CH-CH3',\n  substrateType: 'alkene',\n  leftSubstituentsH: 2,\n  rightSubstituentsH: 1,\n  reagent: 'HBr',\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MarkovnikovResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "AlcoholAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AlcoholAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'alcohol-analysis-result'"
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
                    "type": "'strong-polyol' | 'moderate-monol'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeAlcoholProperties } from 'fastorganicchemistry';\nreturn analyzeAlcoholProperties({\n  name: 'Glycerol',\n  formula: 'C3H5(OH)3',\n  carbonCount: 3,\n  ohCount: 3,\n  vicinalOh: true,\n  degree: 1,\n  moles: 0.2,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlcoholAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "CarbonylTestResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CarbonylTestResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'carbonyl-test-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeCarbonylTests } from 'fastorganicchemistry';\nreturn analyzeCarbonylTests({\n  name: 'Ethanal (CH3CHO)',\n  groupType: 'aldehyde',\n  hasMethylCarbonylOrCarbinol: true,\n  moles: 0.15,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbonylTestResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "LipidIndicesResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LipidIndicesResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'lipid-indices-result'"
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
                    "type": "'liquid-oil' | 'solid-fat'"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeLipidIndices } from 'fastorganicchemistry';\nreturn analyzeLipidIndices({\n  name: 'Triolein (C17H33COO)3C3H5',\n  molarMass: 884,\n  doubleBondsPerMolecule: 3,\n  freeFattyAcidMgKohPerG: 2.5,\n  sampleMassG: 176.8,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LipidIndicesResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                    "type": "'phenol-reactivity-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzePhenolReactivity } from 'fastorganicchemistry';\nreturn analyzePhenolReactivity();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhenolReactivityResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "SurfactantAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SurfactantAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'surfactant-analysis-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeSurfactantMicelle } from 'fastorganicchemistry';\nreturn analyzeSurfactantMicelle({\n  name: 'Sodium lauryl sulfate',\n  formula: 'C12H25OSO3Na',\n  kind: 'synthetic-detergent',\n  tailCarbons: 12,\n  headGroup: '-OSO3⁻Na⁺',\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SurfactantAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "AcidStrengthComparisonResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AcidStrengthComparisonResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'acid-strength-comparison'"
                  },
                  {
                    "name": "rankedStrongestToWeakest",
                    "type": "readonly (AcidStrengthItem & {"
                  },
                  {
                    "name": "Ka",
                    "type": "number"
                  },
                  {
                    "name": "rank",
                    "type": "number"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { compareAcidStrength } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst res = compareAcidStrength([\n  { name: 'Acetic acid', formula: 'CH3COOH', pKa: 4.76, inductiveNote: 'Nhóm CH3 (+I) giảm tính acid' },\n  { name: 'Formic acid', formula: 'HCOOH', pKa: 3.75, inductiveNote: 'Chuẩn tham chiếu' },\n  { name: 'Chloroacetic acid', formula: 'ClCH2COOH', pKa: 2.86, inductiveNote: 'Nguyên tử Cl (-I) hút e mạnh' },\n  { name: 'Trifluoroacetic acid', formula: 'CF3COOH', pKa: 0.23, inductiveNote: '3 nguyên tử F (-I rất mạnh)' },\n]);\nconst table = createDataTable(\n  'Xếp hạng lực Carboxylic Acid theo pKa',\n  [\n    { key: 'rank', label: 'Hạng', align: 'center' },\n    { key: 'name', label: 'Tên acid' },\n    { key: 'formula', label: 'Công thức' },\n    { key: 'pKa', label: 'pKa', align: 'right' },\n    { key: 'Ka', label: 'Ka', align: 'right' },\n  ],\n  res.rankedStrongestToWeakest,\n);\nreturn { strongest: res.strongest, weakest: res.weakest, table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AcidStrengthComparisonResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "EsterHydrolysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EsterHydrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ester-hydrolysis-result'"
                  },
                  {
                    "name": "esterName",
                    "type": "string"
                  },
                  {
                    "name": "medium",
                    "type": "'acid' | 'alkali'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeEsterHydrolysis } from 'fastorganicchemistry';\nreturn computeEsterHydrolysis({\n  esterName: 'Phenyl acetate',\n  esterFormula: 'CH3COOC6H5',\n  esterMolarMass: 136,\n  esterMoles: 0.1,\n  esterType: 'phenyl-ester',\n  medium: 'alkali',\n  alkali: 'NaOH',\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EsterHydrolysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "FischerEsterificationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FischerEsterificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'fischer-esterification-result'"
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
                    "type": "'acid' | 'alcohol' | 'stoichiometric'"
                  },
                  {
                    "name": "shiftStrategies",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeFischerEsterification } from 'fastorganicchemistry';\nreturn computeFischerEsterification({\n  acidName: 'CH3COOH',\n  alcoholName: 'C2H5OH',\n  acidMoles: 1.0,\n  alcoholMoles: 1.5,\n  kc: 4.0,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FischerEsterificationResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "ZaitsevResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ZaitsevResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'zaitsev-result'"
                  },
                  {
                    "name": "mechanism",
                    "type": "'SN-hydrolysis' | 'E-elimination-Zaitsev'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { predictZaitsevElimination } from 'fastorganicchemistry';\nreturn predictZaitsevElimination({\n  haloalkaneName: '2-bromobutane',\n  halogen: 'Br',\n  betaCarbonLeftH: 3,\n  betaCarbonRightH: 2,\n  medium: 'alcoholic-KOH',\n  majorAlkeneName: 'but-2-ene',\n  minorAlkeneName: 'but-1-ene',\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ZaitsevResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "AmineAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AmineAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'amine-analysis-result'"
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
                    "type": "'stronger' | 'weaker' | 'similar'"
                  },
                  {
                    "name": "litmusColor",
                    "type": "'blue' | 'unchanged'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeAmine } from 'fastorganicchemistry';\nreturn analyzeAmine('aniline');",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AmineAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "CarbohydrateAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CarbohydrateAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'carbohydrate-analysis-result'"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "'monosaccharide' | 'disaccharide' | 'polysaccharide'"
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
                    "type": "Readonly<{",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeCarbohydrate } from 'fastorganicchemistry';\nreturn analyzeCarbohydrate('cellulose', {\n  reaction: 'cellulose-trinitrate',\n  inputMassG: 16.2,\n  efficiencyPercent: 90,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbohydrateAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "PeptideHydrolysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PeptideHydrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'peptide-hydrolysis-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzePeptideHydrolysis } from 'fastorganicchemistry';\nreturn analyzePeptideHydrolysis({\n  sequence: ['Gly', 'Ala', 'Val', 'Glu'],\n  peptideMoles: 0.1,\n  reagent: 'NaOH',\n  partialFragmentLength: 2,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PeptideHydrolysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "PolymerAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PolymerAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'polymer-analysis-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzePolymer } from 'fastorganicchemistry';\nreturn analyzePolymer({\n  name: 'Cao su Buna-S (Buta-1,3-diene / Styrene)',\n  code: 'SBR',\n  repeatUnitMass: 54,\n  averageMolarMass: 81000,\n  mechanism: 'addition',\n  materialClass: 'rubber',\n  copolymerMonomerBMass: 104,\n  copolymerRatioAtoB: 3,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolymerAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "AminoAcidIsoelectricResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AminoAcidIsoelectricResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'amino-acid-isoelectric-result'"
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
                    "type": "'cation' | 'zwitterion' | 'anion'"
                  },
                  {
                    "name": "netChargeSign",
                    "type": "'+' | '0' | '-'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeAminoAcidIsoelectric } from 'fastorganicchemistry';\nreturn computeAminoAcidIsoelectric({\n  name: 'Glutamic acid',\n  code: 'Glu',\n  pKa1: 2.19,\n  pKa2: 9.67,\n  pKaSideChain: 4.25,\n  sideChainType: 'acidic',\n  testPh: 7.0,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AminoAcidIsoelectricResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPolymer } from 'fastorganicchemistry';\nimport { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst nylon66 = createPolymer('nylon66', {\n  name: 'Nylon-6,6',\n  code: 'PA66',\n  monomers: ['H2N-(CH2)6-NH2', 'HOOC-(CH2)4-COOH'],\n  repeatUnitFormula: '(-NH-(CH2)6-NH-CO-(CH2)4-CO-)n',\n  repeatUnitMass: 226,\n  mechanism: 'condensation',\n  materialClass: 'fiber',\n  degreeOfPolymerization: 120,\n});\nconst scene = buildMechanismScene(nylon66, { theme: 'sgk-vietnam' });\nreturn { ...nylon66, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createPolymer → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createIrSpectrum } from 'fastorganicchemistry';\nimport { buildIrSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ir = createIrSpectrum('irEthanol', 'Ethanol (C2H5OH)', [\n  { wavenumber: 3340, transmittance: 18, shape: 'broad', width: 150, label: 'O-H' },\n  { wavenumber: 2975, transmittance: 32, shape: 'sharp', width: 40, label: 'C-H' },\n  { wavenumber: 1050, transmittance: 22, shape: 'sharp', width: 45, label: 'C-O' },\n]);\nconst scene = buildIrSpectrumScene(ir, { theme: 'sgk-vietnam' });\nreturn { compound: ir.compoundName, peakCount: ir.peaks.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createIrSpectrum → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "IrAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IrAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ir-analysis-result'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeIrSpectrum, createIrSpectrum } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst ir = createIrSpectrum('irAcetic', 'Acetic acid', [\n  { wavenumber: 3020, transmittance: 24, shape: 'broad', label: 'O-H (acid)' },\n  { wavenumber: 1712, transmittance: 12, shape: 'sharp', label: 'C=O' },\n  { wavenumber: 1285, transmittance: 28, shape: 'sharp', label: 'C-O' },\n]);\nconst res = analyzeIrSpectrum(ir);\nconst table = createDataTable(\n  'Kết quả nhận diện dải phổ IR',\n  [\n    { key: 'wavenumber', label: 'Số sóng (cm⁻¹)', align: 'right' },\n    { key: 'bond', label: 'Liên kết' },\n    { key: 'description', label: 'Nhận định' },\n  ],\n  res.matches.map((m) => ({ wavenumber: m.wavenumber, bond: m.bond, description: m.description })),\n);\nreturn { summary: res.summary, detectedGroups: res.detectedGroups.join(', '), table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IrAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMsSpectrum } from 'fastorganicchemistry';\nimport { buildMsSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ms = createMsSpectrum('msAcetic', 'Acetic acid', [\n  { mz: 15, intensity: 18, formula: 'CH3+' },\n  { mz: 43, intensity: 100, formula: 'CH3CO+' },\n  { mz: 45, intensity: 88, formula: 'COOH+' },\n  { mz: 60, intensity: 64, formula: '[M]+', isMolecularIon: true },\n]);\nconst scene = buildMsSpectrumScene(ms, { theme: 'sgk-vietnam' });\nreturn { compound: ms.compoundName, molecularIonMz: ms.molecularIonMz, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createMsSpectrum → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "MsAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MsAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ms-analysis-result'"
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
                    "type": "'odd-nitrogens' | 'even-or-zero-nitrogens'"
                  },
                  {
                    "name": "neutralLosses",
                    "type": "readonly {"
                  },
                  {
                    "name": "deltaMz",
                    "type": "number"
                  },
                  {
                    "name": "fromMz",
                    "type": "number"
                  },
                  {
                    "name": "toMz",
                    "type": "number"
                  },
                  {
                    "name": "candidateLoss",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeMsSpectrum, createMsSpectrum } from 'fastorganicchemistry';\nconst ms = createMsSpectrum('msEtOH', 'Ethanol', [\n  { mz: 15, intensity: 10 },\n  { mz: 29, intensity: 28 },\n  { mz: 31, intensity: 100, formula: 'CH2=OH+' },\n  { mz: 45, intensity: 36 },\n  { mz: 46, intensity: 22, isMolecularIon: true },\n]);\nreturn analyzeMsSpectrum(ms);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MsAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "dissolvesCuOH2(spec): boolean",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { dissolvesCuOH2 } from 'fastorganicchemistry';\nreturn {\n  ethyleneGlycol: dissolvesCuOH2({ vicinalOhCount: 2 }),\n  aceticAcid: dissolvesCuOH2({ isCarboxylicAcid: true }),\n  ethanol: dissolvesCuOH2({ vicinalOhCount: 1 }),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { givesBiuretReaction } from 'fastorganicchemistry';\nreturn {\n  dipeptide_GlyAla: givesBiuretReaction(['Gly', 'Ala']),\n  tripeptide_GlyAlaVal: givesBiuretReaction(['Gly', 'Ala', 'Val']),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "core",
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
                "signature": "givesIodoformTest(spec): boolean",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { givesIodoformTest } from 'fastorganicchemistry';\nreturn {\n  acetone: givesIodoformTest({ hasMethylKetone: true }),\n  ethanol: givesIodoformTest({ isEthanol: true }),\n  methanol: givesIodoformTest({}),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "givesTollensTest(spec): boolean",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { givesTollensTest } from 'fastorganicchemistry';\nreturn {\n  fructose: givesTollensTest({ isFructose: true }),\n  methylFormate: givesTollensTest({ isFormateOrFormicAcid: true }),\n  acetone: givesTollensTest({ hasAldehydeGroup: false }),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "axesLayer(viewport: SceneViewport, theme?: ThemeId | ThemeSpec, options?): SceneLayer",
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
              "exampleCode": "import { axesLayer, buildScene, fitViewport } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 100], y: [0, 100] }, { width: 520, height: 280 });\nconst layer = axesLayer(vp, 'sgk-vietnam', { xLabel: 'm/z', yLabel: 'Cường độ (%)' });\nconst scene = buildScene([layer], { width: 520, height: 280, bounds: vp.bounds });\nreturn { primitiveCount: layer.primitives.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của axesLayer → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "legendLayer(entries, viewport: SceneViewport, theme?): SceneLayer",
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
              "exampleCode": "import { axesLayer, buildScene, fitViewport, legendLayer } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 520, height: 260 });\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'sgk-vietnam'),\n    legendLayer([\n      { label: 'Sản phẩm chính (Markovnikov)', color: '#1D4ED8' },\n      { label: 'Sản phẩm phụ', color: '#C2410C' },\n    ], vp, 'sgk-vietnam'),\n  ],\n  { width: 520, height: 260, bounds: vp.bounds },\n);\nreturn { layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của legendLayer → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { createSceneBuilder } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = createSceneBuilder({ width: 540, height: 300, theme: 'sgk-vietnam', showAxes: true, grid: true })\n  .setViewport({ x: [0, 6], y: [0, 100] })\n  .addPolyline({ id: 'yield-curve', points: [[0, 0], [1, 32], [2, 51], [3, 61], [4, 65], [5, 66.5], [6, 66.7]], stroke: '#1D4ED8', width: 2.5 })\n  .addText({ id: 'lbl', at: [3.6, 74], text: 'Cân bằng ester hóa (H ≈ 66.7%)', latex: 'K_c = 4 \\Rightarrow H_{\\max} = 66.7\\%' })\n  .build();\nreturn { layerCount: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createSceneBuilder → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "moleculeLayer(molecule: OrganicMoleculeEntity, theme?: ThemeId | ThemeSpec, options?: { skeletal?: boolean }): readonly SceneLayer[]",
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
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildScene, moleculeLayer } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst phenol = createPresetMolecule('ph1', 'phenol');\nconst layers = moleculeLayer(phenol, 'chalkboard-atelier');\nconst scene = buildScene(layers, { width: 540, height: 320, theme: 'chalkboard-atelier', bounds: { x: [-3.2, 3.2], y: [-2.2, 3.6] } });\nreturn { layerIds: layers.map((l) => l.id).join(', '), scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của moleculeLayer → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildMoleculeScene(molecule: OrganicMoleculeEntity, options?: SceneBuilderOptions & { skeletal?: boolean }): SceneIR",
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
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ester = createPresetMolecule('etAc', 'ethyl-acetate');\nconst scene = buildMoleculeScene(ester, { width: 580, height: 340, theme: 'sgk-vietnam' });\nreturn { layers: scene.layers.length, latexCount: scene.latexLabels.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildMoleculeScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { createIrSpectrum } from 'fastorganicchemistry';\nimport { buildIrSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ir = createIrSpectrum('irAcetic', 'Acetic acid (CH3COOH)', [\n  { wavenumber: 3050, transmittance: 25, shape: 'broad', width: 220, label: 'O-H acid' },\n  { wavenumber: 1712, transmittance: 10, shape: 'sharp', width: 35, label: 'C=O' },\n  { wavenumber: 1290, transmittance: 28, shape: 'sharp', width: 45, label: 'C-O' },\n]);\nconst scene = buildIrSpectrumScene(ir, { theme: 'blueprint-cad' });\nreturn { layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildIrSpectrumScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { createMsSpectrum } from 'fastorganicchemistry';\nimport { buildMsSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ms = createMsSpectrum('msEtAc', 'Ethyl acetate', [\n  { mz: 29, intensity: 26, formula: 'C2H5+' },\n  { mz: 43, intensity: 100, formula: 'CH3CO+' },\n  { mz: 61, intensity: 24, formula: 'CH3COOH2+' },\n  { mz: 70, intensity: 16 },\n  { mz: 88, intensity: 18, isMolecularIon: true },\n]);\nconst scene = buildMsSpectrumScene(ms, { theme: 'sgk-vietnam' });\nreturn { molecularIonMz: ms.molecularIonMz, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildMsSpectrumScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = buildMechanismScene('micelle', { theme: 'nordic-textbook' });\nreturn { layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildMechanismScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildScene(input, options?): SceneIR",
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
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst glycine = createPresetMolecule('gly1', 'glycine');\nconst scene = buildScene(glycine, { theme: 'swiss-editorial' });\nreturn { theme: scene.theme, layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "renderCanvas(scene: SceneIR, ctx: CanvasLike2DContext, options?: CanvasRenderOptions): void",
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
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderCanvas } from 'fastorganicchemistry/canvas';\nconst scene = buildMoleculeScene(createPresetMolecule('an1', 'aniline'), { theme: 'cinema-dark' });\nreturn { driverReady: typeof renderCanvas === 'function', width: scene.width, height: scene.height, scene };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "const CanvasDriver: Readonly<{ name: \"canvas\"; render: typeof renderCanvas }>",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { CanvasDriver } from 'fastorganicchemistry/canvas';\nconst scene = buildMechanismScene('saponification', { theme: 'nordic-textbook' });\nreturn { driver: CanvasDriver.name, layers: scene.layers.length, scene };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "fitViewport(bounds: ViewportBounds, options: { width: number; height: number; padding? }): SceneViewport",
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
              "exampleCode": "import { fitViewport } from 'fastorganicchemistry/ir';\nreturn fitViewport({ x: [4000, 400], y: [0, 100] }, { width: 600, height: 340 });",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
                "signature": "toViewportPoint(point: Point2D, viewport: SceneViewport): Point2D",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastorganicchemistry/ir';\nconst vp = fitViewport({ x: [4000, 400], y: [0, 100] }, { width: 600, height: 340 });\nconst pt = toViewportPoint([1715, 15], vp);\nreturn { wavenumberCm: 1715, transmittancePct: 15, pixelX: pt[0], pixelY: pt[1] };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { niceTicks } from 'fastorganicchemistry/ir';\nconst irTicks = niceTicks(400, 4000, 6);\nreturn { irTicks: irTicks.join(', '), count: irTicks.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { buildMechanismScene, getSceneLatexLabels } from 'fastorganicchemistry/ir';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst scene = buildMechanismScene('fischer-esterification');\nconst labels = getSceneLatexLabels(scene);\nconst table = createDataTable(\n  'Nhãn KaTeX trong SceneIR',\n  [\n    { key: 'id', label: 'ID' },\n    { key: 'layerId', label: 'Layer' },\n    { key: 'latex', label: 'Biểu thức LaTeX' },\n  ],\n  labels.map((l) => ({ id: l.id, layerId: l.layerId, latex: l.latex })),\n);\nreturn { count: labels.length, table };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
                "signature": "hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerancePx?: number): HitResult | null",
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
              "exampleCode": "import { buildMechanismScene, hitTestScene } from 'fastorganicchemistry/ir';\nconst scene = buildMechanismScene('micelle');\nconst hit = hitTestScene(scene, [310, 180], 45);\nreturn hit ?? { hit: 'none' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = buildMoleculeScene(createPresetMolecule('ac1', 'acetic-acid'), { theme: 'sgk-vietnam' });\nconst svg = renderSvg(scene);\nreturn { svgBytes: svg.length, scene, svg };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "const SvgDriver: Readonly<{ name: \"svg\"; render: typeof renderSvg }>",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { SvgDriver } from 'fastorganicchemistry/svg';\nconst scene = buildMechanismScene('markovnikov', { theme: 'ams-classic' });\nreturn { driver: SvgDriver.name, scene, svg: SvgDriver.render(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { determineEmpiricalFormula } from 'fastorganicchemistry';\nimport { encodeJson } from 'fastorganicchemistry/serialization';\nconst emp = determineEmpiricalFormula({ mode: 'percent', percentC: 54.55, percentH: 9.09, percentO: 36.36 });\nconst encoded = encodeJson({ emp, infCheck: Number.POSITIVE_INFINITY });\nreturn { bytes: encoded.length, preview: encoded.slice(0, 180) + '...' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "decodeJson<T = unknown>(json: string): Readonly<T>",
                "parameters": [],
                "returnType": "Readonly<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<T>",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { decodeJson, encodeJson } from 'fastorganicchemistry/serialization';\nconst json = encodeJson({ ratio: { num: 3n, den: 4n }, inf: Number.POSITIVE_INFINITY });\nconst restored = decodeJson(json);\nreturn {\n  ratioNumType: typeof restored.ratio.num,\n  ratioNum: restored.ratio.num,\n  isInfRestored: restored.inf === Number.POSITIVE_INFINITY,\n  isFrozen: Object.isFrozen(restored),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Readonly<T> (json) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "createDataTable(title: string, columns: readonly DataTableColumn[], rows): DataTable",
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
              "exampleCode": "import { createDataTable } from 'fastorganicchemistry/serialization';\nreturn createDataTable(\n  'So sánh Carbohydrate trọng tâm',\n  [\n    { key: 'name', label: 'Carbohydrate' },\n    { key: 'formula', label: 'Công thức' },\n    { key: 'tollens', label: 'Tráng bạc' },\n    { key: 'br2', label: 'Mất màu Br2' },\n  ],\n  [\n    { name: 'Glucose', formula: 'C6H12O6', tollens: 'Có', br2: 'Có' },\n    { name: 'Fructose', formula: 'C6H12O6', tollens: 'Có', br2: 'Không' },\n    { name: 'Saccharose', formula: 'C12H22O11', tollens: 'Không', br2: 'Không' },\n    { name: 'Maltose', formula: 'C12H22O11', tollens: 'Có', br2: 'Có' },\n  ],\n);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { createDataTable, toCsv } from 'fastorganicchemistry/serialization';\nconst table = createDataTable('Polymer phổ biến', [\n  { key: 'code', label: 'Ký hiệu' },\n  { key: 'unitMass', label: 'M mắt xích', align: 'right' },\n], [\n  { code: 'PE', unitMass: 28 },\n  { code: 'PVC', unitMass: 62.5 },\n  { code: 'PS', unitMass: 104 },\n]);\nreturn { csv: toCsv(table), table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { createDataTable, toMarkdownTable } from 'fastorganicchemistry/serialization';\nconst table = createDataTable('Tính base Amine', [\n  { key: 'name', label: 'Amine' },\n  { key: 'pKb', label: 'pKb', align: 'right' },\n], [\n  { name: 'Dimethylamine', pKb: 3.27 },\n  { name: 'Methylamine', pKb: 3.36 },\n  { name: 'Aniline', pKb: 9.37 },\n]);\nreturn { markdown: toMarkdownTable(table), table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastorganicchemistry';\nreturn { version: VERSION, releaseDate: VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION_DATE } from 'fastorganicchemistry';\nreturn { versionDate: VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { requireVersion, VERSION } from 'fastorganicchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, minRequired: '2.0.0', compatible };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "helper",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal } from 'fastorganicchemistry';\nconst setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 4 });\nreturn setup;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupState (json) bất biến."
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
              "entryPointRole": "helper",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { getGlobalSetup } from 'fastorganicchemistry';\nconst state = getGlobalSetup();\nreturn { ...state, isFrozen: Object.isFrozen(state) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupState (json) bất biến."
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
              "entryPointRole": "helper",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext } from 'fastorganicchemistry';\nconst ctx = createContext({ locale: 'vi', theme: 'nordic-textbook', precision: 3 });\nreturn { ...ctx, frozen: Object.isFrozen(ctx) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastOrganicChemistryContext (json) bất biến."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext } from 'fastorganicchemistry';\nreturn defaultContext;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "const ORGANIC_CONSTANTS: Readonly<{ atomicMasses, molarVolumeDkcL, standardBondAnglesDeg, irBands }>",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { ORGANIC_CONSTANTS } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst table = createDataTable(\n  'Dải hấp thụ phổ hồng ngoại IR đặc trưng',\n  [\n    { key: 'bond', label: 'Liên kết' },\n    { key: 'group', label: 'Nhóm chức' },\n    { key: 'range', label: 'Số sóng (cm⁻¹)', align: 'right' },\n    { key: 'shape', label: 'Hình dạng đỉnh' },\n  ],\n  ORGANIC_CONSTANTS.irBands.map((b) => ({\n    bond: b.bond,\n    group: b.group,\n    range: `${b.minCm}–${b.maxCm}`,\n    shape: b.shape,\n  })),\n);\nreturn { molarVolumeDkcL: ORGANIC_CONSTANTS.molarVolumeDkcL, table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'fastorganicchemistry/themes';\nreturn {\n  white: Number(relativeLuminance('#FFFFFF').toFixed(4)),\n  slate900: Number(relativeLuminance('#0F172A').toFixed(4)),\n  cobalt: Number(relativeLuminance('#1D4ED8').toFixed(4)),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS, contrastRatio, getTheme } from 'fastorganicchemistry/themes';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst rows = THEME_IDS.map((id) => {\n  const t = getTheme(id);\n  const ratio = contrastRatio(t.slots.ink, t.slots.canvas);\n  return { id, mode: t.meta.mode, ink: t.slots.ink, canvas: t.slots.canvas, ratio, wcagAA: ratio >= 4.5 ? 'Đạt' : 'Không đạt' };\n});\nconst table = createDataTable(\n  'Kiểm định độ tương phản WCAG AA cho 12 ThemeId',\n  [\n    { key: 'id', label: 'ThemeId' },\n    { key: 'mode', label: 'Chế độ' },\n    { key: 'ratio', label: 'Tỉ số tương phản', align: 'right' },\n    { key: 'wcagAA', label: 'Chuẩn AA (>=4.5)' },\n  ],\n  rows,\n);\nreturn { allPassed: rows.every((r) => r.ratio >= 4.5), table };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isWcagAA, getTheme } from 'fastorganicchemistry/themes';\nconst t = getTheme('sgk-vietnam');\nreturn {\n  inkOnCanvas: isWcagAA(t.slots.ink, t.slots.canvas),\n  primaryOnCanvas: isWcagAA(t.slots.primary, t.slots.canvas),\n  accentOnCanvas: isWcagAA(t.slots.accent, t.slots.canvas),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "helper",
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
              "exampleCode": "import { getTheme } from 'fastorganicchemistry/themes';\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, mode: theme.meta.mode, swatches: [theme] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
              "exampleCode": "import { defineTheme, getTheme } from 'fastorganicchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "resolveTheme(themeOrId?: ThemeId | ThemeSpec): ThemeSpec",
                "parameters": []
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveTheme } from 'fastorganicchemistry/themes';\nconst t = resolveTheme('manuscript-parchment');\nreturn { resolvedId: t.id, printSafe: t.meta.printSafe, swatches: [t] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
              "exampleCode": "import { withTheme } from 'fastorganicchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastorganicchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars } from 'fastorganicchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS, getTheme } from 'fastorganicchemistry/themes';\nconst swatches = THEME_IDS.map((id) => getTheme(id));\nreturn { count: THEME_IDS.length, swatches };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "theme",
                "targetObject": "readonly constant"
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES } from 'fastorganicchemistry/themes';\nreturn { totalThemes: Object.keys(THEMES).length, swatches: Object.values(THEMES) };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "error",
                "targetObject": "value is FastOrganicChemistryError"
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
                "signature": "isFastOrganicChemistryError(value: unknown): value is FastOrganicChemistryError",
                "parameters": [],
                "returnType": "value is FastOrganicChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastOrganicChemistryError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { createOrganicFormula } from 'fastorganicchemistry';\nimport { isFastOrganicChemistryError } from 'fastorganicchemistry/errors';\ntry {\n  createOrganicFormula('99invalid', { C: 2, H: 6 });\n} catch (err) {\n  if (isFastOrganicChemistryError(err)) {\n    return { caught: true, code: err.code, message: err.message };\n  }\n}\nreturn { caught: false };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "ochem",
                "intent": "error",
                "targetObject": "value is ErrorCode"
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
                "signature": "isFastOrganicChemistryErrorCode(value: unknown): value is ErrorCode",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastOrganicChemistryErrorCode } from 'fastorganicchemistry/errors';\nreturn {\n  validCode: isFastOrganicChemistryErrorCode('COMPUTATION_FAILED'),\n  invalidCode: isFastOrganicChemistryErrorCode('SOME_RANDOM_ERR'),\n};",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FAST_ORGANIC_CHEMISTRY_ERROR_CODES } from 'fastorganicchemistry/errors';\nreturn { totalCodes: FAST_ORGANIC_CHEMISTRY_ERROR_CODES.length, codes: FAST_ORGANIC_CHEMISTRY_ERROR_CODES.join(', ') };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastOrganicChemistryError, isFastOrganicChemistryError } from 'fastorganicchemistry/errors';\nconst err = new FastOrganicChemistryError('INVALID_INPUT', 'createOrganicFormula', 'Số H vượt quá hóa trị carbon', { field: 'H', received: 99 });\nreturn { code: err.code, operation: err.operation, message: err.message, isPkgError: isFastOrganicChemistryError(err) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderOptions } from 'fastorganicchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastorganicchemistry/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderSummary } from 'fastorganicchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastorganicchemistry/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasLike } from 'fastorganicchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastorganicchemistry/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Canvas2DContextLike } from 'fastorganicchemistry/canvas';",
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
                    "name": "lineCap",
                    "type": "string"
                  },
                  {
                    "name": "lineJoin",
                    "type": "string"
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
                    "type": "string"
                  },
                  {
                    "name": "textBaseline",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastorganicchemistry/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RenderOptions } from 'fastorganicchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastorganicchemistry/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PackageId } from 'fastorganicchemistry/ir';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastorganicchemistry/ir';\n\nreturn { exported: typeof PackageId, from: 'fastorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; ... }",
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
              "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = buildMechanismScene('conversion-chain', { theme: 'sgk-vietnam' });\nreturn { kind: scene.kind, version: scene.version, layers: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của SceneIR → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneViewport } from 'fastorganicchemistry/ir';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastorganicchemistry/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayer } from 'fastorganicchemistry/ir';",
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
              "exampleCode": "import { SceneLayer } from 'fastorganicchemistry/ir';\n\nreturn { exported: typeof SceneLayer, from: 'fastorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayerBase } from 'fastorganicchemistry/ir';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastorganicchemistry/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneMetadataValue } from 'fastorganicchemistry/ir';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastorganicchemistry/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneBuilder } from 'fastorganicchemistry/ir';",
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
              "exampleCode": "import { SceneBuilder } from 'fastorganicchemistry/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { MechanismDiagramType } from 'fastorganicchemistry/ir';",
                "parameters": [],
                "returnType": "MechanismDiagramType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MechanismDiagramType",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MechanismDiagramType } from 'fastorganicchemistry/ir';\n\nreturn { exported: typeof MechanismDiagramType, from: 'fastorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanismDiagramType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SvgRenderOptions } from 'fastorganicchemistry/svg';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastorganicchemistry/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastorganicchemistry/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Identifier } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof Identifier, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AngleUnit } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AngleUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AngleUnit } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AngleUnit (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LocaleCode } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "LocaleCode"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LocaleCode",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LocaleCode } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof LocaleCode, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LocaleCode (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BaseEntity } from 'fastorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Payload } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof Payload, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MathValue } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import { MathValue } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof MathValue, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BigRat } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import { BigRat } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof BigRat, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { GlobalSetupOptions } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "GlobalSetupOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { GlobalSetupState } from 'fastorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupState } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof GlobalSetupState, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupState (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FastOrganicChemistryContext } from 'fastorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastOrganicChemistryContext } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof FastOrganicChemistryContext, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastOrganicChemistryContext (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ErrorCode } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { ErrorDetails } from 'fastorganicchemistry/types';",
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
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorDetails } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeId } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ThemeId, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeMode } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ThemeMode"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeMode",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMode } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ThemeMode, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeMeta } from 'fastorganicchemistry/types';",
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
                    "type": "'textbook' | 'editorial' | 'technical' | 'studio'"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMeta } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeSlots } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import { ThemeSlots } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
              "exampleCode": "import { getTheme } from 'fastorganicchemistry/themes';\nconst spec = getTheme('obsidian-glass');\nreturn { id: spec.id, mode: spec.meta.mode, swatches: [spec] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { Point2D } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point2D } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof Point2D, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point2D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ViewportBounds } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ViewportBounds"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ViewportBounds } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ViewportBounds, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ViewportBounds (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { InternalViewport } from 'fastorganicchemistry/types';",
                "parameters": [],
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { InternalViewport } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof InternalViewport, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InternalViewport (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLinePrimitive } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "SceneLinePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneLinePrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "'line'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneLinePrimitive } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof SceneLinePrimitive, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneLinePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ScenePolylinePrimitive } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ScenePolylinePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePolylinePrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "'polyline'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePolylinePrimitive } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ScenePolylinePrimitive, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePolylinePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneCirclePrimitive } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "SceneCirclePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneCirclePrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "'circle'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneCirclePrimitive } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof SceneCirclePrimitive, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneCirclePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneRectPrimitive } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "SceneRectPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneRectPrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "'rect'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneRectPrimitive } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof SceneRectPrimitive, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneRectPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneArrowPrimitive } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "SceneArrowPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneArrowPrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "'arrow'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneArrowPrimitive } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof SceneArrowPrimitive, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneArrowPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneTextPrimitive } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "SceneTextPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneTextPrimitive",
                "fields": [
                  {
                    "name": "type",
                    "type": "'text'"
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
                    "type": "'normal' | 'medium' | 'bold' | undefined",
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
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneTextPrimitive } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof SceneTextPrimitive, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneTextPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ScenePrimitive } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePrimitive } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLatexLabel } from 'fastorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneLatexLabel } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof SceneLatexLabel, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneLatexLabel (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneBuilderOptions } from 'fastorganicchemistry/types';",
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
                    "type": "readonly [number, number, number, number] | undefined",
                    "optional": true
                  },
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilderOptions } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof SceneBuilderOptions, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { DataTableColumn } from 'fastorganicchemistry/types';",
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
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { DataTableColumn } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof DataTableColumn, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { DataTable } from 'fastorganicchemistry/types';",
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
              "exampleCode": "import { DataTable } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof DataTable, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { OrganicElementSymbol } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "OrganicElementSymbol"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "OrganicElementSymbol",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OrganicElementSymbol } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof OrganicElementSymbol, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OrganicElementSymbol (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FunctionalGroupType } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "FunctionalGroupType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FunctionalGroupType",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FunctionalGroupType } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof FunctionalGroupType, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FunctionalGroupType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ElementCounts } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ElementCounts"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElementCounts } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ElementCounts, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElementCounts (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FullElementCounts } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "FullElementCounts"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FullElementCounts } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof FullElementCounts, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FullElementCounts (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { OrganicFormulaEntity } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "OrganicFormulaEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OrganicFormulaEntity } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof OrganicFormulaEntity, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OrganicFormulaEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FunctionalGroupEntity } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "FunctionalGroupEntity"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'nonpolar' | 'polar' | 'ionic'"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FunctionalGroupEntity } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof FunctionalGroupEntity, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FunctionalGroupEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BondOrder } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "BondOrder"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BondOrder",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BondOrder } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof BondOrder, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BondOrder (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MoleculeAtom } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "MoleculeAtom"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MoleculeAtom",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "element",
                    "type": "OrganicElementSymbol | string"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MoleculeAtom } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof MoleculeAtom, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MoleculeAtom (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MoleculeBond } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "MoleculeBond"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MoleculeBond } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof MoleculeBond, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MoleculeBond (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "interface OrganicMoleculeEntity extends BaseEntity<\"organic-molecule\">",
                "parameters": [],
                "returnType": "OrganicMoleculeEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nconst mol = createPresetMolecule('benz1', 'benzene');\nreturn { kind: mol.kind, id: mol.id, atomCount: mol.atoms.length, bondCount: mol.bonds.length, frozen: Object.isFrozen(mol) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OrganicMoleculeEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IrPeak } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "IrPeak"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'broad' | 'sharp' | 'medium' | undefined",
                    "optional": true
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IrPeak } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof IrPeak, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IrPeak (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IrSpectrumEntity } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "IrSpectrumEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IrSpectrumEntity",
                "fields": [
                  {
                    "name": "compoundName",
                    "type": "string"
                  },
                  {
                    "name": "peaks",
                    "type": "readonly IrPeak[]"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IrSpectrumEntity } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof IrSpectrumEntity, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IrSpectrumEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MsFragment } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "MsFragment"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MsFragment } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof MsFragment, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MsFragment (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MsSpectrumEntity } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "MsSpectrumEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MsSpectrumEntity } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof MsSpectrumEntity, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MsSpectrumEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolymerMechanism } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PolymerMechanism"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PolymerMechanism",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolymerMechanism } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PolymerMechanism, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolymerMechanism (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolymerMaterialClass } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PolymerMaterialClass"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PolymerMaterialClass",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolymerMaterialClass } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PolymerMaterialClass, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolymerMaterialClass (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolymerEntity } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PolymerEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolymerEntity } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PolymerEntity, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolymerEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ReactionSchemeStep } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ReactionSchemeStep"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionSchemeStep } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ReactionSchemeStep, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionSchemeStep (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ReactionSchemeEntity } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ReactionSchemeEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReactionSchemeEntity",
                "fields": [
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "steps",
                    "type": "readonly ReactionSchemeStep[]"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionSchemeEntity } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ReactionSchemeEntity, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionSchemeEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ClassificationResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ClassificationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ClassificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'classification-result'"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "primaryClass",
                    "type": "FunctionalGroupType | 'hydrocarbon-derivative'"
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
                    "type": "Readonly<{"
                  },
                  {
                    "name": "primary",
                    "type": "number"
                  },
                  {
                    "name": "secondary",
                    "type": "number"
                  },
                  {
                    "name": "tertiary",
                    "type": "number"
                  },
                  {
                    "name": "quaternary",
                    "type": "number"
                  },
                  {
                    "name": "homologousSeries",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ClassificationResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ClassificationResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ClassificationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PurificationInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PurificationInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PurificationInput",
                "fields": [
                  {
                    "name": "components",
                    "type": "readonly {"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "state",
                    "type": "'solid' | 'liquid'"
                  },
                  {
                    "name": "boilingPointC",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "solubilityWater",
                    "type": "'high' | 'low' | 'insoluble' | undefined",
                    "optional": true
                  },
                  {
                    "name": "solubilityOrganic",
                    "type": "'high' | 'low' | 'insoluble' | undefined",
                    "optional": true
                  },
                  {
                    "name": "polarity",
                    "type": "'polar' | 'nonpolar' | 'moderate' | undefined",
                    "optional": true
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PurificationInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PurificationInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PurificationInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PurificationRecommendation } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PurificationRecommendation"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PurificationRecommendation",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'purification-recommendation'"
                  },
                  {
                    "name": "method",
                    "type": "'simple-distillation' | 'fractional-distillation' | 'liquid-extraction' | 'recrystallization' | 'column-chromatography'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PurificationRecommendation } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PurificationRecommendation, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PurificationRecommendation (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ElementalAnalysisInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ElementalAnalysisInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElementalAnalysisInput",
                "fields": [
                  {
                    "name": "mode",
                    "type": "'percent' | 'combustion'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElementalAnalysisInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ElementalAnalysisInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElementalAnalysisInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EmpiricalFormulaResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "EmpiricalFormulaResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EmpiricalFormulaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'empirical-formula-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EmpiricalFormulaResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof EmpiricalFormulaResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmpiricalFormulaResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MolecularFormulaResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "MolecularFormulaResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MolecularFormulaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'molecular-formula-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MolecularFormulaResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof MolecularFormulaResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MolecularFormulaResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IrBandMatch } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "IrBandMatch"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "FunctionalGroupType | 'C-H' | 'C=C' | 'C#C'"
                  },
                  {
                    "name": "description",
                    "type": "string"
                  },
                  {
                    "name": "confidence",
                    "type": "'high' | 'medium'"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IrBandMatch } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof IrBandMatch, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IrBandMatch (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IrAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "IrAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IrAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ir-analysis-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IrAnalysisResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof IrAnalysisResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IrAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MsAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "MsAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MsAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ms-analysis-result'"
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
                    "type": "'odd-nitrogens' | 'even-or-zero-nitrogens'"
                  },
                  {
                    "name": "neutralLosses",
                    "type": "readonly {"
                  },
                  {
                    "name": "deltaMz",
                    "type": "number"
                  },
                  {
                    "name": "fromMz",
                    "type": "number"
                  },
                  {
                    "name": "toMz",
                    "type": "number"
                  },
                  {
                    "name": "candidateLoss",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MsAnalysisResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof MsAnalysisResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MsAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IsomerRecord } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "IsomerRecord"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'chain' | 'position' | 'functional' | 'cis-trans'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IsomerRecord } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof IsomerRecord, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IsomerRecord (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IsomerEnumerationResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "IsomerEnumerationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IsomerEnumerationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'isomer-enumeration-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IsomerEnumerationResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof IsomerEnumerationResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IsomerEnumerationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IupacNameSpec } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "IupacNameSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IupacNameSpec",
                "fields": [
                  {
                    "name": "classType",
                    "type": "'alkane' | 'alkene' | 'alkyne' | 'alcohol' | 'aldehyde' | 'ketone' | 'carboxylic_acid' | 'ester' | 'amine' | 'arene'"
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
                    "type": "readonly {",
                    "optional": true
                  },
                  {
                    "name": "locant",
                    "type": "number"
                  },
                  {
                    "name": "group",
                    "type": "string"
                  },
                  {
                    "name": "stereo",
                    "type": "'cis' | 'trans' | 'E' | 'Z' | undefined",
                    "optional": true
                  },
                  {
                    "name": "alkoxyCarbons",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "arenePositions",
                    "type": "readonly ('o' | 'm' | 'p' | number)[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IupacNameSpec } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof IupacNameSpec, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IupacNameSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IupacNameResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "IupacNameResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IupacNameResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'iupac-name-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IupacNameResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof IupacNameResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IupacNameResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AlkaneHalogenationResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AlkaneHalogenationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AlkaneHalogenationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'alkane-halogenation-result'"
                  },
                  {
                    "name": "alkaneName",
                    "type": "string"
                  },
                  {
                    "name": "halogen",
                    "type": "'Cl2' | 'Br2'"
                  },
                  {
                    "name": "distinctMonoProducts",
                    "type": "number"
                  },
                  {
                    "name": "positions",
                    "type": "readonly {"
                  },
                  {
                    "name": "carbonLabel",
                    "type": "string"
                  },
                  {
                    "name": "carbonDegree",
                    "type": "1 | 2 | 3"
                  },
                  {
                    "name": "equivalentHydrogens",
                    "type": "number"
                  },
                  {
                    "name": "relativeRate",
                    "type": "number"
                  },
                  {
                    "name": "percentage",
                    "type": "number"
                  },
                  {
                    "name": "productName",
                    "type": "string"
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AlkaneHalogenationResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AlkaneHalogenationResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlkaneHalogenationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CrackingOctaneInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "CrackingOctaneInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CrackingOctaneInput",
                "fields": [
                  {
                    "name": "alkaneCarbons",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "blend",
                    "type": "readonly {",
                    "optional": true
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "volumeFraction",
                    "type": "number"
                  },
                  {
                    "name": "octaneRating",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CrackingOctaneInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof CrackingOctaneInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CrackingOctaneInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CrackingOctaneResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "CrackingOctaneResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CrackingOctaneResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'cracking-octane-result'"
                  },
                  {
                    "name": "crackingPairs",
                    "type": "readonly {"
                  },
                  {
                    "name": "alkane",
                    "type": "string"
                  },
                  {
                    "name": "alkene",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CrackingOctaneResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof CrackingOctaneResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CrackingOctaneResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MarkovnikovInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "MarkovnikovInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MarkovnikovInput",
                "fields": [
                  {
                    "name": "substrate",
                    "type": "string"
                  },
                  {
                    "name": "substrateType",
                    "type": "'alkene' | 'alkyne'"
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
                    "type": "'H2' | 'Br2' | 'Cl2' | 'HBr' | 'HCl' | 'H2O' | 'KMnO4' | 'AgNO3/NH3'"
                  },
                  {
                    "name": "isTerminalAlkyne",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MarkovnikovInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof MarkovnikovInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MarkovnikovInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MarkovnikovResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "MarkovnikovResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MarkovnikovResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'markovnikov-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MarkovnikovResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof MarkovnikovResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MarkovnikovResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AreneSubstitutionResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AreneSubstitutionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AreneSubstitutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'arene-substitution-result'"
                  },
                  {
                    "name": "substituent",
                    "type": "string"
                  },
                  {
                    "name": "directingEffect",
                    "type": "'ortho-para-activating' | 'ortho-para-deactivating' | 'meta-deactivating'"
                  },
                  {
                    "name": "reactivityVsBenzene",
                    "type": "'faster' | 'slower' | 'reference'"
                  },
                  {
                    "name": "majorPositions",
                    "type": "readonly ('ortho' | 'meta' | 'para')[]"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AreneSubstitutionResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AreneSubstitutionResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AreneSubstitutionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ZaitsevInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ZaitsevInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ZaitsevInput",
                "fields": [
                  {
                    "name": "haloalkaneName",
                    "type": "string"
                  },
                  {
                    "name": "halogen",
                    "type": "'Cl' | 'Br' | 'I'"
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
                    "type": "'aqueous-NaOH' | 'alcoholic-KOH'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ZaitsevInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ZaitsevInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ZaitsevInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ZaitsevResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "ZaitsevResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ZaitsevResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'zaitsev-result'"
                  },
                  {
                    "name": "mechanism",
                    "type": "'SN-hydrolysis' | 'E-elimination-Zaitsev'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ZaitsevResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof ZaitsevResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ZaitsevResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AlcoholAnalysisInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AlcoholAnalysisInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AlcoholAnalysisInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AlcoholAnalysisInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlcoholAnalysisInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AlcoholAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AlcoholAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AlcoholAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'alcohol-analysis-result'"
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
                    "type": "'strong-polyol' | 'moderate-monol'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AlcoholAnalysisResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AlcoholAnalysisResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlcoholAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PhenolReactivityResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PhenolReactivityResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhenolReactivityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'phenol-reactivity-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhenolReactivityResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PhenolReactivityResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhenolReactivityResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CarbonylTestInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "CarbonylTestInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CarbonylTestInput",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "groupType",
                    "type": "'aldehyde' | 'ketone' | 'alcohol'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CarbonylTestInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof CarbonylTestInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbonylTestInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CarbonylTestResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "CarbonylTestResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CarbonylTestResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'carbonyl-test-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CarbonylTestResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof CarbonylTestResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbonylTestResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AcidStrengthItem } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AcidStrengthItem"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AcidStrengthItem } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AcidStrengthItem, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AcidStrengthItem (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AcidStrengthComparisonResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AcidStrengthComparisonResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AcidStrengthComparisonResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'acid-strength-comparison'"
                  },
                  {
                    "name": "rankedStrongestToWeakest",
                    "type": "readonly (AcidStrengthItem & {"
                  },
                  {
                    "name": "Ka",
                    "type": "number"
                  },
                  {
                    "name": "rank",
                    "type": "number"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AcidStrengthComparisonResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AcidStrengthComparisonResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AcidStrengthComparisonResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FischerEsterificationInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "FischerEsterificationInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FischerEsterificationInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof FischerEsterificationInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FischerEsterificationInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FischerEsterificationResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "FischerEsterificationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FischerEsterificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'fischer-esterification-result'"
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
                    "type": "'acid' | 'alcohol' | 'stoichiometric'"
                  },
                  {
                    "name": "shiftStrategies",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FischerEsterificationResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof FischerEsterificationResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FischerEsterificationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EsterHydrolysisInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "EsterHydrolysisInput"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'monoester' | 'diester' | 'triester' | 'phenyl-ester'"
                  },
                  {
                    "name": "medium",
                    "type": "'acid' | 'alkali'"
                  },
                  {
                    "name": "alkali",
                    "type": "'NaOH' | 'KOH' | undefined",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EsterHydrolysisInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof EsterHydrolysisInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EsterHydrolysisInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EsterHydrolysisResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "EsterHydrolysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EsterHydrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ester-hydrolysis-result'"
                  },
                  {
                    "name": "esterName",
                    "type": "string"
                  },
                  {
                    "name": "medium",
                    "type": "'acid' | 'alkali'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EsterHydrolysisResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof EsterHydrolysisResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EsterHydrolysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LipidIndicesInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "LipidIndicesInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LipidIndicesInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof LipidIndicesInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LipidIndicesInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LipidIndicesResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "LipidIndicesResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LipidIndicesResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'lipid-indices-result'"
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
                    "type": "'liquid-oil' | 'solid-fat'"
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LipidIndicesResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof LipidIndicesResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LipidIndicesResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SurfactantInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "SurfactantInput"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'soap' | 'synthetic-detergent'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SurfactantInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof SurfactantInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SurfactantInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SurfactantAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "SurfactantAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SurfactantAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'surfactant-analysis-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SurfactantAnalysisResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof SurfactantAnalysisResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SurfactantAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CarbohydrateAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "CarbohydrateAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CarbohydrateAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'carbohydrate-analysis-result'"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "'monosaccharide' | 'disaccharide' | 'polysaccharide'"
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
                    "type": "Readonly<{",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CarbohydrateAnalysisResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof CarbohydrateAnalysisResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbohydrateAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AmineAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AmineAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AmineAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'amine-analysis-result'"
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
                    "type": "'stronger' | 'weaker' | 'similar'"
                  },
                  {
                    "name": "litmusColor",
                    "type": "'blue' | 'unchanged'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AmineAnalysisResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AmineAnalysisResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AmineAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AminoAcidIsoelectricInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AminoAcidIsoelectricInput"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'neutral' | 'acidic' | 'basic' | undefined",
                    "optional": true
                  },
                  {
                    "name": "testPh",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AminoAcidIsoelectricInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AminoAcidIsoelectricInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AminoAcidIsoelectricInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AminoAcidIsoelectricResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "AminoAcidIsoelectricResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AminoAcidIsoelectricResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'amino-acid-isoelectric-result'"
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
                    "type": "'cation' | 'zwitterion' | 'anion'"
                  },
                  {
                    "name": "netChargeSign",
                    "type": "'+' | '0' | '-'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AminoAcidIsoelectricResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof AminoAcidIsoelectricResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AminoAcidIsoelectricResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PeptideHydrolysisInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PeptideHydrolysisInput"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'H2O' | 'HCl' | 'NaOH' | undefined",
                    "optional": true
                  },
                  {
                    "name": "partialFragmentLength",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PeptideHydrolysisInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PeptideHydrolysisInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PeptideHydrolysisInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PeptideHydrolysisResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PeptideHydrolysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PeptideHydrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'peptide-hydrolysis-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PeptideHydrolysisResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PeptideHydrolysisResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PeptideHydrolysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolymerAnalysisInput } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PolymerAnalysisInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolymerAnalysisInput } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PolymerAnalysisInput, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolymerAnalysisInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolymerAnalysisResult } from 'fastorganicchemistry/types';",
                "parameters": [],
                "returnType": "PolymerAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PolymerAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'polymer-analysis-result'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolymerAnalysisResult } from 'fastorganicchemistry/types';\n\nreturn { exported: typeof PolymerAnalysisResult, from: 'fastorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolymerAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CreateOrganicMoleculeSpec } from 'fastorganicchemistry';",
                "parameters": [],
                "returnType": "CreateOrganicMoleculeSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateOrganicMoleculeSpec } from 'fastorganicchemistry';\n\nreturn { exported: typeof CreateOrganicMoleculeSpec, from: 'fastorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateOrganicMoleculeSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CreatePolymerSpec } from 'fastorganicchemistry';",
                "parameters": [],
                "returnType": "CreatePolymerSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreatePolymerSpec } from 'fastorganicchemistry';\n\nreturn { exported: typeof CreatePolymerSpec, from: 'fastorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreatePolymerSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PresetMoleculeName } from 'fastorganicchemistry';",
                "parameters": [],
                "returnType": "PresetMoleculeName"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PresetMoleculeName",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PresetMoleculeName } from 'fastorganicchemistry';\n\nreturn { exported: typeof PresetMoleculeName, from: 'fastorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PresetMoleculeName (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SupportedAlkaneName } from 'fastorganicchemistry';",
                "parameters": [],
                "returnType": "SupportedAlkaneName"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SupportedAlkaneName",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SupportedAlkaneName } from 'fastorganicchemistry';\n\nreturn { exported: typeof SupportedAlkaneName, from: 'fastorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SupportedAlkaneName (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CarbohydrateType } from 'fastorganicchemistry';",
                "parameters": [],
                "returnType": "CarbohydrateType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CarbohydrateType",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CarbohydrateType } from 'fastorganicchemistry';\n\nreturn { exported: typeof CarbohydrateType, from: 'fastorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbohydrateType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CarbohydrateYieldOptions } from 'fastorganicchemistry';",
                "parameters": [],
                "returnType": "CarbohydrateYieldOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CarbohydrateYieldOptions",
                "fields": [
                  {
                    "name": "reaction",
                    "type": "'fermentation' | 'hydrolysis' | 'cellulose-trinitrate' | 'tollens-ag'"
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CarbohydrateYieldOptions } from 'fastorganicchemistry';\n\nreturn { exported: typeof CarbohydrateYieldOptions, from: 'fastorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbohydrateYieldOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CommonAmineName } from 'fastorganicchemistry';",
                "parameters": [],
                "returnType": "CommonAmineName"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CommonAmineName",
                "fields": [],
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CommonAmineName } from 'fastorganicchemistry';\n\nreturn { exported: typeof CommonAmineName, from: 'fastorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CommonAmineName (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CisTransSpec } from 'fastorganicchemistry';",
                "parameters": [],
                "returnType": "CisTransSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CisTransSpec } from 'fastorganicchemistry';\n\nreturn { exported: typeof CisTransSpec, from: 'fastorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CisTransSpec (json) bất biến."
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
