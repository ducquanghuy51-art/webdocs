// Sinh tự động bởi scripts/sync-js-libraries.mjs — không sửa tay.
import type { JsApiItem } from '../../types/atlas';

export const items: Record<string, JsApiItem[]> = {
  "fastcalc-sdk-types": [
    {
      "id": "fastcalc-computeantiderivativeoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeAntiderivativeOptions",
      "title": "ComputeAntiderivativeOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeAntiderivativeOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeAntiderivativeOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeAntiderivativeOptions",
        "fields": [
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "constant",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "at",
            "type": "Point2D | Readonly<{ readonly x: number; readonly y: number; }> | undefined",
            "optional": true
          },
          {
            "name": "lowerBound",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeAntiderivativeOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-deriveantiderivativeoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "DeriveAntiderivativeOptions",
      "title": "DeriveAntiderivativeOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "DeriveAntiderivativeOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { DeriveAntiderivativeOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DeriveAntiderivativeOptions",
        "fields": [
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "constant",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "at",
            "type": "Point2D | Readonly<{ readonly x: number; readonly y: number; }> | undefined",
            "optional": true
          },
          {
            "name": "lowerBound",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { DeriveAntiderivativeOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-antiderivativeresult",
      "groupId": "fastcalc-sdk-types",
      "name": "AntiderivativeResult",
      "title": "AntiderivativeResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "AntiderivativeResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AntiderivativeResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AntiderivativeResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"antiderivative-analysis\""
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "isSymbolic",
            "type": "boolean"
          },
          {
            "name": "integrandExpr",
            "type": "string | null"
          },
          {
            "name": "expr",
            "type": "string | null"
          },
          {
            "name": "latex",
            "type": "string | null"
          },
          {
            "name": "generalExpr",
            "type": "string | null"
          },
          {
            "name": "generalLatex",
            "type": "string | null"
          },
          {
            "name": "constantValue",
            "type": "number | null"
          },
          {
            "name": "exactConstant",
            "type": "ExactScalar | null"
          },
          {
            "name": "verifiedByDerivative",
            "type": "boolean"
          },
          {
            "name": "antiderivativeFunction",
            "type": "BaseEntity<\"function\"> & { readonly expr?: string | undefined; readonly variable: string; readonly params: Readonly<Record<string, number>>; readonly domain?: readonly [number, number] | undefined; readonly evaluate: (x: number, params?: Readonly<Record<string, number>> | undefined) => number; }"
          },
          {
            "name": "evaluate",
            "type": "(x: number, params?: Readonly<Record<string, number>> | undefined) => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AntiderivativeResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-crosssectionshape",
      "groupId": "fastcalc-sdk-types",
      "name": "CrossSectionShape",
      "title": "CrossSectionShape (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CrossSectionShape"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CrossSectionShape } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CrossSectionShape",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CrossSectionShape } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computecrosssectionvolumeoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeCrossSectionVolumeOptions",
      "title": "ComputeCrossSectionVolumeOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeCrossSectionVolumeOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeCrossSectionVolumeOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeCrossSectionVolumeOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "shape",
            "type": "CrossSectionShape | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeCrossSectionVolumeOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-crosssectionvolumeresult",
      "groupId": "fastcalc-sdk-types",
      "name": "CrossSectionVolumeResult",
      "title": "CrossSectionVolumeResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CrossSectionVolumeResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CrossSectionVolumeResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CrossSectionVolumeResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"cross-section-volume\""
          },
          {
            "name": "volume",
            "type": "number"
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "shape",
            "type": "CrossSectionShape"
          },
          {
            "name": "steps",
            "type": "number"
          },
          {
            "name": "minSectionArea",
            "type": "number"
          },
          {
            "name": "maxSectionArea",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CrossSectionVolumeResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-integralequationmode",
      "groupId": "fastcalc-sdk-types",
      "name": "IntegralEquationMode",
      "title": "IntegralEquationMode (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "IntegralEquationMode"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { IntegralEquationMode } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntegralEquationMode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntegralEquationMode } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solveintegralequationspec",
      "groupId": "fastcalc-sdk-types",
      "name": "SolveIntegralEquationSpec",
      "title": "SolveIntegralEquationSpec (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SolveIntegralEquationSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SolveIntegralEquationSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolveIntegralEquationSpec",
        "fields": [
          {
            "name": "equation",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "mode",
            "type": "IntegralEquationMode | undefined",
            "optional": true
          },
          {
            "name": "derivative",
            "type": "string | ((x: number) => number) | undefined",
            "optional": true
          },
          {
            "name": "coeffDerivative",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "coeffFunction",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "rhs",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "at",
            "type": "Point2D | Readonly<{ readonly x: number; readonly y: number; }> | undefined",
            "optional": true
          },
          {
            "name": "evaluateAt",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "integralRange",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SolveIntegralEquationSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solveintegralequationoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SolveIntegralEquationOptions",
      "title": "SolveIntegralEquationOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SolveIntegralEquationOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SolveIntegralEquationOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolveIntegralEquationOptions",
        "fields": [
          {
            "name": "derivative",
            "type": "string | ((x: number) => number) | undefined",
            "optional": true
          },
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "at",
            "type": "Point2D | Readonly<{ readonly x: number; readonly y: number; }> | undefined",
            "optional": true
          },
          {
            "name": "mode",
            "type": "IntegralEquationMode | undefined",
            "optional": true
          },
          {
            "name": "coeffDerivative",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "coeffFunction",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "rhs",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "evaluateAt",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "integralRange",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SolveIntegralEquationOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-integralequationresult",
      "groupId": "fastcalc-sdk-types",
      "name": "IntegralEquationResult",
      "title": "IntegralEquationResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "IntegralEquationResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { IntegralEquationResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntegralEquationResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"integral-equation-solution\""
          },
          {
            "name": "mode",
            "type": "IntegralEquationMode"
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "isSymbolic",
            "type": "boolean"
          },
          {
            "name": "expr",
            "type": "string | null"
          },
          {
            "name": "latex",
            "type": "string | null"
          },
          {
            "name": "constantValue",
            "type": "number | null"
          },
          {
            "name": "exactConstant",
            "type": "ExactScalar | null"
          },
          {
            "name": "solutionFunction",
            "type": "BaseEntity<\"function\"> & { readonly expr?: string | undefined; readonly variable: string; readonly params: Readonly<Record<string, number>>; readonly domain?: readonly [number, number] | undefined; readonly evaluate: (x: number, params?: Readonly<Record<string, number>> | undefined) => number; }"
          },
          {
            "name": "evaluate",
            "type": "(x: number, params?: Readonly<Record<string, number>> | undefined) => number"
          },
          {
            "name": "evaluatedAt",
            "type": "Point2D | null"
          },
          {
            "name": "integralRange",
            "type": "readonly [number, number] | null"
          },
          {
            "name": "integralValue",
            "type": "number | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntegralEquationResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequencelimitstatus",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceLimitStatus",
      "title": "SequenceLimitStatus (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SequenceLimitStatus"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SequenceLimitStatus } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceLimitStatus",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceLimitStatus } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computesequencelimitoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeSequenceLimitOptions",
      "title": "ComputeSequenceLimitOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeSequenceLimitOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeSequenceLimitOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeSequenceLimitOptions",
        "fields": [
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "startIndex",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "maxSteps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "epsilon",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeSequenceLimitOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequencelimitresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceLimitResult",
      "title": "SequenceLimitResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SequenceLimitResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SequenceLimitResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceLimitResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"sequence-limit\""
          },
          {
            "name": "status",
            "type": "SequenceLimitStatus"
          },
          {
            "name": "exists",
            "type": "boolean"
          },
          {
            "name": "value",
            "type": "number | null"
          },
          {
            "name": "exactValue",
            "type": "ExactScalar | null"
          },
          {
            "name": "latex",
            "type": "string | null"
          },
          {
            "name": "method",
            "type": "\"symbolic\" | \"asymptotic\" | \"numeric\""
          },
          {
            "name": "indeterminateForm",
            "type": "string | null"
          },
          {
            "name": "expr",
            "type": "string | null"
          },
          {
            "name": "tailTerms",
            "type": "readonly number[]"
          },
          {
            "name": "convergenceIndex",
            "type": "number | null | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceLimitResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-intervaldiscontinuitypoint",
      "groupId": "fastcalc-sdk-types",
      "name": "IntervalDiscontinuityPoint",
      "title": "IntervalDiscontinuityPoint (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "IntervalDiscontinuityPoint"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { IntervalDiscontinuityPoint } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntervalDiscontinuityPoint",
        "fields": [
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "exactAt",
            "type": "ExactScalar | null"
          },
          {
            "name": "type",
            "type": "\"infinite\" | \"removable\" | \"jump\" | \"missing\" | \"domain-gap\""
          },
          {
            "name": "value",
            "type": "number | null"
          },
          {
            "name": "leftLimit",
            "type": "number | null"
          },
          {
            "name": "rightLimit",
            "type": "number | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntervalDiscontinuityPoint } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeintervalcontinuityoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeIntervalContinuityOptions",
      "title": "ComputeIntervalContinuityOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeIntervalContinuityOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeIntervalContinuityOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeIntervalContinuityOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "leftClosed",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "rightClosed",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeIntervalContinuityOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-intervalcontinuityresult",
      "groupId": "fastcalc-sdk-types",
      "name": "IntervalContinuityResult",
      "title": "IntervalContinuityResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "IntervalContinuityResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { IntervalContinuityResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntervalContinuityResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"interval-continuity\""
          },
          {
            "name": "continuous",
            "type": "boolean"
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "leftClosed",
            "type": "boolean"
          },
          {
            "name": "rightClosed",
            "type": "boolean"
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "isDefinedOnInterval",
            "type": "boolean"
          },
          {
            "name": "discontinuities",
            "type": "readonly IntervalDiscontinuityPoint[]"
          },
          {
            "name": "continuousIntervals",
            "type": "IntervalSetEntity"
          },
          {
            "name": "leftEndpointValue",
            "type": "number | null"
          },
          {
            "name": "rightEndpointValue",
            "type": "number | null"
          },
          {
            "name": "leftEndpointRightLimit",
            "type": "number | null"
          },
          {
            "name": "rightEndpointLeftLimit",
            "type": "number | null"
          },
          {
            "name": "method",
            "type": "\"numeric\" | \"symbolic-hybrid\""
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntervalContinuityResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-verifyintermediatevalueoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "VerifyIntermediateValueOptions",
      "title": "VerifyIntermediateValueOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "VerifyIntermediateValueOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { VerifyIntermediateValueOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VerifyIntermediateValueOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "targetValue",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "rhs",
            "type": "string | ((x: number) => number) | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "maxWitnesses",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { VerifyIntermediateValueOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-intermediatevalueresult",
      "groupId": "fastcalc-sdk-types",
      "name": "IntermediateValueResult",
      "title": "IntermediateValueResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "IntermediateValueResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { IntermediateValueResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntermediateValueResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"intermediate-value-theorem\""
          },
          {
            "name": "holds",
            "type": "boolean"
          },
          {
            "name": "continuousOnClosedInterval",
            "type": "boolean"
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "targetValue",
            "type": "number"
          },
          {
            "name": "leftValue",
            "type": "number | null"
          },
          {
            "name": "rightValue",
            "type": "number | null"
          },
          {
            "name": "diffAtLeft",
            "type": "number | null"
          },
          {
            "name": "diffAtRight",
            "type": "number | null"
          },
          {
            "name": "signChangeGuaranteed",
            "type": "boolean"
          },
          {
            "name": "hasSolution",
            "type": "boolean"
          },
          {
            "name": "witnesses",
            "type": "readonly number[]"
          },
          {
            "name": "residualAtWitnesses",
            "type": "readonly number[]"
          },
          {
            "name": "continuity",
            "type": "IntervalContinuityResult"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntermediateValueResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-explogequationtype",
      "groupId": "fastcalc-sdk-types",
      "name": "ExpLogEquationType",
      "title": "ExpLogEquationType (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ExpLogEquationType"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ExpLogEquationType } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExpLogEquationType",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExpLogEquationType } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-explogequationoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ExpLogEquationOptions",
      "title": "ExpLogEquationOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ExpLogEquationOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ExpLogEquationOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExpLogEquationOptions",
        "fields": [
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExpLogEquationOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-explogequationresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ExpLogEquationResult",
      "title": "ExpLogEquationResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ExpLogEquationResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ExpLogEquationResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExpLogEquationResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"exp-log-equation-solution\""
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "equationType",
            "type": "ExpLogEquationType"
          },
          {
            "name": "status",
            "type": "EquationSolutionStatus"
          },
          {
            "name": "normalizedExpr",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "domain",
            "type": "IntervalSetEntity"
          },
          {
            "name": "domainConditions",
            "type": "readonly string[]"
          },
          {
            "name": "excludedValues",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "solutions",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "extraneousRoots",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "solutionSet",
            "type": "IntervalSetEntity"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExpLogEquationResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-exploginequalityoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ExpLogInequalityOptions",
      "title": "ExpLogInequalityOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ExpLogInequalityOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ExpLogInequalityOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExpLogInequalityOptions",
        "fields": [
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExpLogInequalityOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-exploginequalityresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ExpLogInequalityResult",
      "title": "ExpLogInequalityResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ExpLogInequalityResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ExpLogInequalityResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExpLogInequalityResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"exp-log-inequality-solution\""
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "isSystem",
            "type": "boolean"
          },
          {
            "name": "domain",
            "type": "IntervalSetEntity"
          },
          {
            "name": "domainConditions",
            "type": "readonly string[]"
          },
          {
            "name": "solutionSet",
            "type": "IntervalSetEntity"
          },
          {
            "name": "criticalPoints",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "signSegments",
            "type": "readonly InequalitySignSegment[]"
          },
          {
            "name": "notation",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "contains",
            "type": "(x: number) => boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExpLogInequalityResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-complexinput",
      "groupId": "fastcalc-sdk-types",
      "name": "ComplexInput",
      "title": "ComplexInput (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComplexInput"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComplexInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComplexInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComplexInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-complexnumberresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ComplexNumberResult",
      "title": "ComplexNumberResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComplexNumberResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComplexNumberResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComplexNumberResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"complex-number\""
          },
          {
            "name": "re",
            "type": "number"
          },
          {
            "name": "im",
            "type": "number"
          },
          {
            "name": "exactRe",
            "type": "ExactScalar | null"
          },
          {
            "name": "exactIm",
            "type": "ExactScalar | null"
          },
          {
            "name": "modulus",
            "type": "number"
          },
          {
            "name": "exactModulus",
            "type": "ExactScalar | null"
          },
          {
            "name": "argument",
            "type": "number"
          },
          {
            "name": "argumentDeg",
            "type": "number"
          },
          {
            "name": "conjugate",
            "type": "Readonly<{ readonly re: number; readonly im: number; readonly cartesian: string; readonly latex: string; }>"
          },
          {
            "name": "polarForm",
            "type": "Readonly<{ readonly r: number; readonly theta: number; readonly cartesian: string; readonly latex: string; }>"
          },
          {
            "name": "cartesian",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "isReal",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComplexNumberResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-complexoperationkind",
      "groupId": "fastcalc-sdk-types",
      "name": "ComplexOperationKind",
      "title": "ComplexOperationKind (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComplexOperationKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComplexOperationKind } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComplexOperationKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComplexOperationKind } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computecomplexoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeComplexOptions",
      "title": "ComputeComplexOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeComplexOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeComplexOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeComplexOptions",
        "fields": [
          {
            "name": "op",
            "type": "ComplexOperationKind | undefined",
            "optional": true
          },
          {
            "name": "other",
            "type": "ComplexInput | undefined",
            "optional": true
          },
          {
            "name": "power",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "rootOrder",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "at",
            "type": "ComplexInput | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "equation",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "vars",
            "type": "Readonly<Record<string, ComplexInput>> | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeComplexOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-complexanalysisresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ComplexAnalysisResult",
      "title": "ComplexAnalysisResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComplexAnalysisResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComplexAnalysisResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComplexAnalysisResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"complex-analysis\""
          },
          {
            "name": "operation",
            "type": "ComplexOperationKind"
          },
          {
            "name": "value",
            "type": "ComplexNumberResult"
          },
          {
            "name": "roots",
            "type": "readonly ComplexNumberResult[]"
          },
          {
            "name": "solutions",
            "type": "readonly ComplexNumberResult[]"
          },
          {
            "name": "polynomialCoeffs",
            "type": "readonly ComplexNumberResult[]"
          },
          {
            "name": "discriminant",
            "type": "ComplexNumberResult | null"
          },
          {
            "name": "vieta",
            "type": "Readonly<{ readonly sum: ComplexNumberResult; readonly product: ComplexNumberResult; }> | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComplexAnalysisResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-complexlocustype",
      "groupId": "fastcalc-sdk-types",
      "name": "ComplexLocusType",
      "title": "ComplexLocusType (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComplexLocusType"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComplexLocusType } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComplexLocusType",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComplexLocusType } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-complexlocusextremumspec",
      "groupId": "fastcalc-sdk-types",
      "name": "ComplexLocusExtremumSpec",
      "title": "ComplexLocusExtremumSpec (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComplexLocusExtremumSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComplexLocusExtremumSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComplexLocusExtremumSpec",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComplexLocusExtremumSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computecomplexlocusoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeComplexLocusOptions",
      "title": "ComputeComplexLocusOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeComplexLocusOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeComplexLocusOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeComplexLocusOptions",
        "fields": [
          {
            "name": "extremum",
            "type": "ComplexLocusExtremumSpec | undefined",
            "optional": true
          },
          {
            "name": "kind",
            "type": "\"both\" | \"min\" | \"max\" | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeComplexLocusOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-complexlocusextremumitem",
      "groupId": "fastcalc-sdk-types",
      "name": "ComplexLocusExtremumItem",
      "title": "ComplexLocusExtremumItem (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComplexLocusExtremumItem"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComplexLocusExtremumItem } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComplexLocusExtremumItem",
        "fields": [
          {
            "name": "value",
            "type": "number"
          },
          {
            "name": "exact",
            "type": "ExactScalar | null"
          },
          {
            "name": "z",
            "type": "ComplexNumberResult"
          },
          {
            "name": "point",
            "type": "Point2D"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComplexLocusExtremumItem } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-complexlocusresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ComplexLocusResult",
      "title": "ComplexLocusResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComplexLocusResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComplexLocusResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComplexLocusResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"complex-locus\""
          },
          {
            "name": "locusType",
            "type": "ComplexLocusType"
          },
          {
            "name": "equation",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "center",
            "type": "ComplexNumberResult | null"
          },
          {
            "name": "radius",
            "type": "number | null"
          },
          {
            "name": "exactRadius",
            "type": "ExactScalar | null"
          },
          {
            "name": "line",
            "type": "Readonly<{ readonly a: number; readonly b: number; readonly c: number; readonly equation: string; readonly latex: string; }> | null"
          },
          {
            "name": "ellipse",
            "type": "Readonly<{ readonly foci: readonly [ComplexNumberResult, ComplexNumberResult]; readonly majorRadius: number; readonly minorRadius: number; readonly focalHalfDistance: number; readonly eccentricity: number; }> | null"
          },
          {
            "name": "extremumTarget",
            "type": "string | null"
          },
          {
            "name": "min",
            "type": "ComplexLocusExtremumItem | null"
          },
          {
            "name": "max",
            "type": "ComplexLocusExtremumItem | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComplexLocusResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-coniclineequation",
      "groupId": "fastcalc-sdk-types",
      "name": "ConicLineEquation",
      "title": "ConicLineEquation (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ConicLineEquation"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConicLineEquation } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConicLineEquation",
        "fields": [
          {
            "name": "a",
            "type": "number"
          },
          {
            "name": "b",
            "type": "number"
          },
          {
            "name": "c",
            "type": "number"
          },
          {
            "name": "slope",
            "type": "number | null"
          },
          {
            "name": "intercept",
            "type": "number | null"
          },
          {
            "name": "isVertical",
            "type": "boolean"
          },
          {
            "name": "isHorizontal",
            "type": "boolean"
          },
          {
            "name": "equation",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConicLineEquation } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeconicoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeConicOptions",
      "title": "ComputeConicOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeConicOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeConicOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeConicOptions",
        "fields": [
          {
            "name": "tangentAt",
            "type": "Point2D | undefined",
            "optional": true
          },
          {
            "name": "tangentSlope",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "tangentThrough",
            "type": "Point2D | undefined",
            "optional": true
          },
          {
            "name": "bounds",
            "type": "Bounds | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeConicOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polartangentinfo",
      "groupId": "fastcalc-sdk-types",
      "name": "PolarTangentInfo",
      "title": "PolarTangentInfo (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PolarTangentInfo"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PolarTangentInfo } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolarTangentInfo",
        "fields": [
          {
            "name": "theta",
            "type": "number"
          },
          {
            "name": "r",
            "type": "number"
          },
          {
            "name": "drDtheta",
            "type": "number"
          },
          {
            "name": "point",
            "type": "Point2D"
          },
          {
            "name": "dxDtheta",
            "type": "number"
          },
          {
            "name": "dyDtheta",
            "type": "number"
          },
          {
            "name": "slope",
            "type": "number | null"
          },
          {
            "name": "isVertical",
            "type": "boolean"
          },
          {
            "name": "isHorizontal",
            "type": "boolean"
          },
          {
            "name": "line",
            "type": "ConicLineEquation"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PolarTangentInfo } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computepolaranalysisoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputePolarAnalysisOptions",
      "title": "ComputePolarAnalysisOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputePolarAnalysisOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputePolarAnalysisOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputePolarAnalysisOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "at",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputePolarAnalysisOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polaranalysisresult",
      "groupId": "fastcalc-sdk-types",
      "name": "PolarAnalysisResult",
      "title": "PolarAnalysisResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PolarAnalysisResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PolarAnalysisResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolarAnalysisResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"polar-analysis\""
          },
          {
            "name": "thetaRange",
            "type": "readonly [number, number]"
          },
          {
            "name": "arcLength",
            "type": "number"
          },
          {
            "name": "sectorArea",
            "type": "number"
          },
          {
            "name": "rMin",
            "type": "number"
          },
          {
            "name": "rMax",
            "type": "number"
          },
          {
            "name": "poleAngles",
            "type": "readonly number[]"
          },
          {
            "name": "symmetry",
            "type": "Readonly<{ readonly xAxis: boolean; readonly yAxis: boolean; readonly origin: boolean; }>"
          },
          {
            "name": "bounds",
            "type": "Bounds"
          },
          {
            "name": "tangent",
            "type": "PolarTangentInfo | null"
          },
          {
            "name": "horizontalTangents",
            "type": "readonly PolarTangentInfo[]"
          },
          {
            "name": "verticalTangents",
            "type": "readonly PolarTangentInfo[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PolarAnalysisResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeimplicitanalysisoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeImplicitAnalysisOptions",
      "title": "ComputeImplicitAnalysisOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeImplicitAnalysisOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeImplicitAnalysisOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeImplicitAnalysisOptions",
        "fields": [
          {
            "name": "bounds",
            "type": "Bounds | undefined",
            "optional": true
          },
          {
            "name": "resolution",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "at",
            "type": "Point2D | undefined",
            "optional": true
          },
          {
            "name": "level",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeImplicitAnalysisOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-implicittangentinfo",
      "groupId": "fastcalc-sdk-types",
      "name": "ImplicitTangentInfo",
      "title": "ImplicitTangentInfo (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ImplicitTangentInfo"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ImplicitTangentInfo } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ImplicitTangentInfo",
        "fields": [
          {
            "name": "point",
            "type": "Point2D"
          },
          {
            "name": "value",
            "type": "number"
          },
          {
            "name": "fx",
            "type": "number"
          },
          {
            "name": "fy",
            "type": "number"
          },
          {
            "name": "gradient",
            "type": "Point2D"
          },
          {
            "name": "isSingular",
            "type": "boolean"
          },
          {
            "name": "isVerticalTangent",
            "type": "boolean"
          },
          {
            "name": "isHorizontalTangent",
            "type": "boolean"
          },
          {
            "name": "tangentLine",
            "type": "ConicLineEquation | null"
          },
          {
            "name": "normalLine",
            "type": "ConicLineEquation | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ImplicitTangentInfo } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-implicitanalysisresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ImplicitAnalysisResult",
      "title": "ImplicitAnalysisResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ImplicitAnalysisResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ImplicitAnalysisResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ImplicitAnalysisResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"implicit-analysis\""
          },
          {
            "name": "level",
            "type": "number"
          },
          {
            "name": "bounds",
            "type": "Bounds"
          },
          {
            "name": "resolution",
            "type": "number"
          },
          {
            "name": "segments",
            "type": "readonly (readonly [Point2D, Point2D])[]"
          },
          {
            "name": "contours",
            "type": "readonly (readonly Point2D[])[]"
          },
          {
            "name": "totalArcLength",
            "type": "number"
          },
          {
            "name": "pointsCount",
            "type": "number"
          },
          {
            "name": "tangent",
            "type": "ImplicitTangentInfo | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ImplicitAnalysisResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-continuousdistributionfamily",
      "groupId": "fastcalc-sdk-types",
      "name": "ContinuousDistributionFamily",
      "title": "ContinuousDistributionFamily (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ContinuousDistributionFamily"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ContinuousDistributionFamily } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ContinuousDistributionFamily",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ContinuousDistributionFamily } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-continuousdistributionfamilyspec",
      "groupId": "fastcalc-sdk-types",
      "name": "ContinuousDistributionFamilySpec",
      "title": "ContinuousDistributionFamilySpec (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ContinuousDistributionFamilySpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ContinuousDistributionFamilySpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ContinuousDistributionFamilySpec",
        "fields": [
          {
            "name": "family",
            "type": "ContinuousDistributionFamily | undefined",
            "optional": true
          },
          {
            "name": "pdf",
            "type": "unknown",
            "optional": true
          },
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "a",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "b",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "lambda",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "mean",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "stdDev",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ContinuousDistributionFamilySpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computecontinuousdistributionoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeContinuousDistributionOptions",
      "title": "ComputeContinuousDistributionOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeContinuousDistributionOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeContinuousDistributionOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeContinuousDistributionOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "normalize",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "interval",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "at",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "quantile",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeContinuousDistributionOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-continuousdistributionresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ContinuousDistributionResult",
      "title": "ContinuousDistributionResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ContinuousDistributionResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ContinuousDistributionResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ContinuousDistributionResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"continuous-distribution\""
          },
          {
            "name": "family",
            "type": "ContinuousDistributionFamily"
          },
          {
            "name": "support",
            "type": "readonly [number, number]"
          },
          {
            "name": "rawIntegral",
            "type": "number"
          },
          {
            "name": "normalizationFactor",
            "type": "number"
          },
          {
            "name": "isNormalized",
            "type": "boolean"
          },
          {
            "name": "mean",
            "type": "number"
          },
          {
            "name": "secondMoment",
            "type": "number"
          },
          {
            "name": "variance",
            "type": "number"
          },
          {
            "name": "stdDev",
            "type": "number"
          },
          {
            "name": "median",
            "type": "number"
          },
          {
            "name": "mode",
            "type": "number"
          },
          {
            "name": "skewness",
            "type": "number"
          },
          {
            "name": "pdf",
            "type": "(x: number) => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ContinuousDistributionResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-welfordstatsresult",
      "groupId": "fastcalc-sdk-types",
      "name": "WelfordStatsResult",
      "title": "WelfordStatsResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "WelfordStatsResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { WelfordStatsResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "WelfordStatsResult",
        "fields": [
          {
            "name": "n",
            "type": "number"
          },
          {
            "name": "mean",
            "type": "number"
          },
          {
            "name": "m2",
            "type": "number"
          },
          {
            "name": "varPop",
            "type": "number"
          },
          {
            "name": "varSample",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { WelfordStatsResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-exprnode",
      "groupId": "fastcalc-sdk-types",
      "name": "ExprNode",
      "title": "ExprNode (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ExprNode"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ExprNode } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExprNode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExprNode } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-scalarfn",
      "groupId": "fastcalc-sdk-types",
      "name": "ScalarFn",
      "title": "ScalarFn (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ScalarFn"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ScalarFn } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ScalarFn",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ScalarFn } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-functionentity",
      "groupId": "fastcalc-sdk-types",
      "name": "FunctionEntity",
      "title": "FunctionEntity (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "FunctionEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { FunctionEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "FunctionEntity",
        "fields": [
          {
            "name": "expr",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "params",
            "type": "Readonly<Record<string, number>>"
          },
          {
            "name": "domain",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "evaluate",
            "type": "ScalarFn"
          },
          {
            "name": "kind",
            "type": "\"function\""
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
      "exampleCode": "import type { FunctionEntity } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-piecewisebranch",
      "groupId": "fastcalc-sdk-types",
      "name": "PiecewiseBranch",
      "title": "PiecewiseBranch (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PiecewiseBranch"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PiecewiseBranch } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PiecewiseBranch",
        "fields": [
          {
            "name": "condition",
            "type": "((x: number) => boolean) | undefined",
            "optional": true
          },
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "expr",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "evaluate",
            "type": "ScalarFn"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PiecewiseBranch } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-piecewiseentity",
      "groupId": "fastcalc-sdk-types",
      "name": "PiecewiseEntity",
      "title": "PiecewiseEntity (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PiecewiseEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PiecewiseEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PiecewiseEntity",
        "fields": [
          {
            "name": "branches",
            "type": "readonly PiecewiseBranch[]"
          },
          {
            "name": "evaluate",
            "type": "ScalarFn"
          },
          {
            "name": "kind",
            "type": "\"piecewise\""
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
      "exampleCode": "import type { PiecewiseEntity } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-parametricentity",
      "groupId": "fastcalc-sdk-types",
      "name": "ParametricEntity",
      "title": "ParametricEntity (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ParametricEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ParametricEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ParametricEntity",
        "fields": [
          {
            "name": "xExpr",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "yExpr",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "tRange",
            "type": "readonly [number, number]"
          },
          {
            "name": "params",
            "type": "Readonly<Record<string, number>>"
          },
          {
            "name": "evaluate",
            "type": "(t: number, params?: Readonly<Record<string, number>> | undefined) => Point2D"
          },
          {
            "name": "kind",
            "type": "\"parametric\""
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
      "exampleCode": "import type { ParametricEntity } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polarentity",
      "groupId": "fastcalc-sdk-types",
      "name": "PolarEntity",
      "title": "PolarEntity (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PolarEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PolarEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolarEntity",
        "fields": [
          {
            "name": "rExpr",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "thetaRange",
            "type": "readonly [number, number]"
          },
          {
            "name": "params",
            "type": "Readonly<Record<string, number>>"
          },
          {
            "name": "evaluateRadius",
            "type": "ScalarFn"
          },
          {
            "name": "evaluate",
            "type": "(theta: number, params?: Readonly<Record<string, number>> | undefined) => Point2D"
          },
          {
            "name": "kind",
            "type": "\"polar\""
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
      "exampleCode": "import type { PolarEntity } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-implicitentity",
      "groupId": "fastcalc-sdk-types",
      "name": "ImplicitEntity",
      "title": "ImplicitEntity (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ImplicitEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ImplicitEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ImplicitEntity",
        "fields": [
          {
            "name": "expr",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "params",
            "type": "Readonly<Record<string, number>>"
          },
          {
            "name": "bounds",
            "type": "Readonly<{ x: readonly [number, number]; y: readonly [number, number]; }>"
          },
          {
            "name": "evaluate",
            "type": "(x: number, y: number, params?: Readonly<Record<string, number>> | undefined) => number"
          },
          {
            "name": "kind",
            "type": "\"implicit\""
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
      "exampleCode": "import type { ImplicitEntity } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-conictype",
      "groupId": "fastcalc-sdk-types",
      "name": "ConicType",
      "title": "ConicType (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ConicType"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConicType } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConicType",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConicType } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-conicentity",
      "groupId": "fastcalc-sdk-types",
      "name": "ConicEntity",
      "title": "ConicEntity (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ConicEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConicEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConicEntity",
        "fields": [
          {
            "name": "conicType",
            "type": "ConicType"
          },
          {
            "name": "coeffs",
            "type": "Readonly<{ A: number; B: number; C: number; D: number; E: number; F: number; }>"
          },
          {
            "name": "center",
            "type": "Point2D | undefined",
            "optional": true
          },
          {
            "name": "a",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "b",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "radius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "p",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "rotation",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "orientation",
            "type": "\"vertical\" | \"horizontal\" | undefined",
            "optional": true
          },
          {
            "name": "evaluate",
            "type": "(x: number, y: number) => number"
          },
          {
            "name": "kind",
            "type": "\"conic\""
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
      "exampleCode": "import type { ConicEntity } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polylineentity",
      "groupId": "fastcalc-sdk-types",
      "name": "PolylineEntity",
      "title": "PolylineEntity (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PolylineEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PolylineEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolylineEntity",
        "fields": [
          {
            "name": "points",
            "type": "readonly Point2D[]"
          },
          {
            "name": "closed",
            "type": "boolean"
          },
          {
            "name": "kind",
            "type": "\"polyline\""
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
      "exampleCode": "import type { PolylineEntity } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-splinemode",
      "groupId": "fastcalc-sdk-types",
      "name": "SplineMode",
      "title": "SplineMode (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SplineMode"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SplineMode } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SplineMode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SplineMode } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-splineentity",
      "groupId": "fastcalc-sdk-types",
      "name": "SplineEntity",
      "title": "SplineEntity (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SplineEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SplineEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SplineEntity",
        "fields": [
          {
            "name": "points",
            "type": "readonly Point2D[]"
          },
          {
            "name": "tension",
            "type": "number"
          },
          {
            "name": "closed",
            "type": "boolean"
          },
          {
            "name": "mode",
            "type": "SplineMode"
          },
          {
            "name": "slopes",
            "type": "readonly number[] | undefined",
            "optional": true
          },
          {
            "name": "evaluate",
            "type": "(t: number) => Point2D"
          },
          {
            "name": "kind",
            "type": "\"spline\""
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
      "exampleCode": "import type { SplineEntity } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createfunctionoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateFunctionOptions",
      "title": "CreateFunctionOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreateFunctionOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreateFunctionOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateFunctionOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "params",
            "type": "Readonly<Record<string, number>> | undefined",
            "optional": true
          },
          {
            "name": "domain",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "angleUnit",
            "type": "AngleUnit | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreateFunctionOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-piecewisebranchinput",
      "groupId": "fastcalc-sdk-types",
      "name": "PiecewiseBranchInput",
      "title": "PiecewiseBranchInput (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PiecewiseBranchInput"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PiecewiseBranchInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PiecewiseBranchInput",
        "fields": [
          {
            "name": "condition",
            "type": "((x: number) => boolean) | undefined",
            "optional": true
          },
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "expr",
            "type": "string | ScalarFn"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PiecewiseBranchInput } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createpiecewiseoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreatePiecewiseOptions",
      "title": "CreatePiecewiseOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreatePiecewiseOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreatePiecewiseOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreatePiecewiseOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "params",
            "type": "Readonly<Record<string, number>> | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreatePiecewiseOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createparametricoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateParametricOptions",
      "title": "CreateParametricOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreateParametricOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreateParametricOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateParametricOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "tRange",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "params",
            "type": "Readonly<Record<string, number>> | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreateParametricOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createpolaroptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreatePolarOptions",
      "title": "CreatePolarOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreatePolarOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreatePolarOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreatePolarOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "thetaRange",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "params",
            "type": "Readonly<Record<string, number>> | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreatePolarOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createimplicitoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateImplicitOptions",
      "title": "CreateImplicitOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreateImplicitOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreateImplicitOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateImplicitOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "params",
            "type": "Readonly<Record<string, number>> | undefined",
            "optional": true
          },
          {
            "name": "bounds",
            "type": "Readonly<{ x: readonly [number, number]; y: readonly [number, number]; }> | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreateImplicitOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createconicspec",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateConicSpec",
      "title": "CreateConicSpec (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreateConicSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreateConicSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateConicSpec",
        "fields": [
          {
            "name": "type",
            "type": "ConicType | undefined",
            "optional": true
          },
          {
            "name": "center",
            "type": "Point2D | undefined",
            "optional": true
          },
          {
            "name": "radius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "a",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "b",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "p",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "rotation",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "orientation",
            "type": "\"vertical\" | \"horizontal\" | undefined",
            "optional": true
          },
          {
            "name": "coeffs",
            "type": "Readonly<{ A?: number | undefined; B?: number | undefined; C?: number | undefined; D?: number | undefined; E?: number | undefined; F?: number | undefined; }> | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CreateConicSpec } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createconicoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateConicOptions",
      "title": "CreateConicOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreateConicOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreateConicOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateConicOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreateConicOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createpolylineoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreatePolylineOptions",
      "title": "CreatePolylineOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreatePolylineOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreatePolylineOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreatePolylineOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "closed",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreatePolylineOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createsplineoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateSplineOptions",
      "title": "CreateSplineOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreateSplineOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreateSplineOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateSplineOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "tension",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "closed",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "mode",
            "type": "SplineMode | undefined",
            "optional": true
          },
          {
            "name": "slopes",
            "type": "readonly number[] | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreateSplineOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createaccumulationoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateAccumulationOptions",
      "title": "CreateAccumulationOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreateAccumulationOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreateAccumulationOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateAccumulationOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "lowerBound",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreateAccumulationOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createcompositeoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateCompositeOptions",
      "title": "CreateCompositeOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreateCompositeOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreateCompositeOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateCompositeOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { CreateCompositeOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-transformkind",
      "groupId": "fastcalc-sdk-types",
      "name": "TransformKind",
      "title": "TransformKind (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "TransformKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TransformKind } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TransformKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TransformKind } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createtransformoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateTransformOptions",
      "title": "CreateTransformOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CreateTransformOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CreateTransformOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateTransformOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
            "optional": true
          },
          {
            "name": "meta",
            "type": "Readonly<Record<string, unknown>> | undefined",
            "optional": true
          },
          {
            "name": "dx",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "dy",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "kx",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "ky",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "xScale",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "xShift",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "yScale",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "yShift",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "wrapAbs",
            "type": "\"none\" | \"absY\" | \"absX\" | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CreateTransformOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-derivepiecewisebranchoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "DerivePiecewiseBranchOptions",
      "title": "DerivePiecewiseBranchOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "DerivePiecewiseBranchOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { DerivePiecewiseBranchOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DerivePiecewiseBranchOptions",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "context",
            "type": "ContextStore<BaseEntity<CoreEntityKind>> | undefined",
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
      "exampleCode": "import type { DerivePiecewiseBranchOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-derivedparamsresult",
      "groupId": "fastcalc-sdk-types",
      "name": "DerivedParamsResult",
      "title": "DerivedParamsResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "DerivedParamsResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { DerivedParamsResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DerivedParamsResult",
        "fields": [
          {
            "name": "names",
            "type": "readonly string[]"
          },
          {
            "name": "values",
            "type": "Readonly<Record<string, number>>"
          },
          {
            "name": "unbound",
            "type": "readonly string[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DerivedParamsResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-formatnumberoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "FormatNumberOptions",
      "title": "FormatNumberOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "FormatNumberOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { FormatNumberOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "FormatNumberOptions",
        "fields": [
          {
            "name": "decimals",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "trimTrailingZeros",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "locale",
            "type": "\"vi\" | \"en\" | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { FormatNumberOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-limitstatus",
      "groupId": "fastcalc-sdk-types",
      "name": "LimitStatus",
      "title": "LimitStatus (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LimitStatus"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LimitStatus } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LimitStatus",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LimitStatus } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computelimitoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeLimitOptions",
      "title": "ComputeLimitOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeLimitOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeLimitOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeLimitOptions",
        "fields": [
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "direction",
            "type": "\"right\" | \"left\" | \"both\" | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeLimitOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-limitresult",
      "groupId": "fastcalc-sdk-types",
      "name": "LimitResult",
      "title": "LimitResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LimitResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LimitResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LimitResult",
        "fields": [
          {
            "name": "exists",
            "type": "boolean"
          },
          {
            "name": "value",
            "type": "number | null"
          },
          {
            "name": "left",
            "type": "number | null"
          },
          {
            "name": "right",
            "type": "number | null"
          },
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "direction",
            "type": "\"right\" | \"left\" | \"both\""
          },
          {
            "name": "status",
            "type": "LimitStatus | undefined",
            "optional": true
          },
          {
            "name": "method",
            "type": "\"symbolic\" | \"asymptotic\" | \"numeric\" | undefined",
            "optional": true
          },
          {
            "name": "exactValue",
            "type": "ExactScalar | null | undefined",
            "optional": true
          },
          {
            "name": "latex",
            "type": "string | null | undefined",
            "optional": true
          },
          {
            "name": "indeterminateForm",
            "type": "string | null | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LimitResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computecontinuityoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeContinuityOptions",
      "title": "ComputeContinuityOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeContinuityOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeContinuityOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeContinuityOptions",
        "fields": [
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeContinuityOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-continuityresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ContinuityResult",
      "title": "ContinuityResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ContinuityResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ContinuityResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ContinuityResult",
        "fields": [
          {
            "name": "continuous",
            "type": "boolean"
          },
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "value",
            "type": "number | null"
          },
          {
            "name": "leftLimit",
            "type": "number | null"
          },
          {
            "name": "rightLimit",
            "type": "number | null"
          },
          {
            "name": "discontinuityType",
            "type": "\"none\" | \"infinite\" | \"removable\" | \"jump\" | \"missing\""
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ContinuityResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-evaluabletarget",
      "groupId": "fastcalc-sdk-types",
      "name": "EvaluableTarget",
      "title": "EvaluableTarget (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "EvaluableTarget"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { EvaluableTarget } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "EvaluableTarget",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { EvaluableTarget } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeareaoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeAreaOptions",
      "title": "ComputeAreaOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeAreaOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeAreaOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeAreaOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "second",
            "type": "EvaluableTarget | PolarEntity | undefined",
            "optional": true
          },
          {
            "name": "signed",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeAreaOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-arearesult",
      "groupId": "fastcalc-sdk-types",
      "name": "AreaResult",
      "title": "AreaResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "AreaResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AreaResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AreaResult",
        "fields": [
          {
            "name": "area",
            "type": "number"
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "signed",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AreaResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computedomainoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeDomainOptions",
      "title": "ComputeDomainOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeDomainOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeDomainOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeDomainOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeDomainOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-domainresult",
      "groupId": "fastcalc-sdk-types",
      "name": "DomainResult",
      "title": "DomainResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "DomainResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { DomainResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DomainResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"domain-analysis\""
          },
          {
            "name": "isExact",
            "type": "boolean"
          },
          {
            "name": "domainSet",
            "type": "IntervalSetEntity | null"
          },
          {
            "name": "notation",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "isAllReal",
            "type": "boolean"
          },
          {
            "name": "exactExcludedPoints",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "conditions",
            "type": "readonly DomainCondition[]"
          },
          {
            "name": "contains",
            "type": "(x: number) => boolean"
          },
          {
            "name": "intervals",
            "type": "readonly (readonly [number, number])[]"
          },
          {
            "name": "excludedPoints",
            "type": "readonly number[]"
          },
          {
            "name": "isAllRealInRange",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DomainResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linespec",
      "groupId": "fastcalc-sdk-types",
      "name": "LineSpec",
      "title": "LineSpec (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LineSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LineSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineSpec",
        "fields": [
          {
            "name": "slope",
            "type": "number"
          },
          {
            "name": "intercept",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LineSpec } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computelinerelationoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeLineRelationOptions",
      "title": "ComputeLineRelationOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeLineRelationOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeLineRelationOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeLineRelationOptions",
        "fields": [
          {
            "name": "line",
            "type": "LineSpec"
          },
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "otherLine",
            "type": "LineSpec | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeLineRelationOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linerelationresult",
      "groupId": "fastcalc-sdk-types",
      "name": "LineRelationResult",
      "title": "LineRelationResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LineRelationResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LineRelationResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineRelationResult",
        "fields": [
          {
            "name": "relation",
            "type": "\"tangent\" | \"disjoint\" | \"coincident\" | \"parallel\" | \"perpendicular\" | \"intersecting\""
          },
          {
            "name": "intersections",
            "type": "readonly Point2D[]"
          },
          {
            "name": "angleDeg",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LineRelationResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computevaluetableoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeValueTableOptions",
      "title": "ComputeValueTableOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeValueTableOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeValueTableOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeValueTableOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "xValues",
            "type": "readonly number[] | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeValueTableOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-valuetablerow",
      "groupId": "fastcalc-sdk-types",
      "name": "ValueTableRow",
      "title": "ValueTableRow (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ValueTableRow"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ValueTableRow } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ValueTableRow",
        "fields": [
          {
            "name": "x",
            "type": "number"
          },
          {
            "name": "y",
            "type": "number | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ValueTableRow } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-valuetableresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ValueTableResult",
      "title": "ValueTableResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ValueTableResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ValueTableResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ValueTableResult",
        "fields": [
          {
            "name": "rows",
            "type": "readonly ValueTableRow[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ValueTableResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computesymmetryoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeSymmetryOptions",
      "title": "ComputeSymmetryOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeSymmetryOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeSymmetryOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeSymmetryOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "axis",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "center",
            "type": "Point2D | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeSymmetryOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-symmetryresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SymmetryResult",
      "title": "SymmetryResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SymmetryResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SymmetryResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SymmetryResult",
        "fields": [
          {
            "name": "symmetry",
            "type": "\"even\" | \"odd\" | \"neither\""
          },
          {
            "name": "isEven",
            "type": "boolean"
          },
          {
            "name": "isOdd",
            "type": "boolean"
          },
          {
            "name": "hasSymmetryAxis",
            "type": "boolean"
          },
          {
            "name": "symmetryAxis",
            "type": "SymmetryAxisInfo | null"
          },
          {
            "name": "hasSymmetryCenter",
            "type": "boolean"
          },
          {
            "name": "symmetryCenter",
            "type": "SymmetryCenterInfo | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SymmetryResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computesummaryoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeSummaryOptions",
      "title": "ComputeSummaryOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeSummaryOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeSummaryOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeSummaryOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeSummaryOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-summaryresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SummaryResult",
      "title": "SummaryResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SummaryResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SummaryResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SummaryResult",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "symmetry",
            "type": "\"even\" | \"odd\" | \"neither\""
          },
          {
            "name": "roots",
            "type": "readonly number[]"
          },
          {
            "name": "yIntercept",
            "type": "number | null"
          },
          {
            "name": "min",
            "type": "Point2D | null"
          },
          {
            "name": "max",
            "type": "Point2D | null"
          },
          {
            "name": "area",
            "type": "number | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SummaryResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeintegraloptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeIntegralOptions",
      "title": "ComputeIntegralOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeIntegralOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeIntegralOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeIntegralOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeIntegralOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-integralresult",
      "groupId": "fastcalc-sdk-types",
      "name": "IntegralResult",
      "title": "IntegralResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "IntegralResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { IntegralResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntegralResult",
        "fields": [
          {
            "name": "value",
            "type": "number"
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "steps",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntegralResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-riemannmethod",
      "groupId": "fastcalc-sdk-types",
      "name": "RiemannMethod",
      "title": "RiemannMethod (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "RiemannMethod"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RiemannMethod } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RiemannMethod",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RiemannMethod } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeriemannoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeRiemannOptions",
      "title": "ComputeRiemannOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeRiemannOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeRiemannOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeRiemannOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "method",
            "type": "RiemannMethod | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeRiemannOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-riemanninterval",
      "groupId": "fastcalc-sdk-types",
      "name": "RiemannInterval",
      "title": "RiemannInterval (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "RiemannInterval"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RiemannInterval } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RiemannInterval",
        "fields": [
          {
            "name": "index",
            "type": "number"
          },
          {
            "name": "x0",
            "type": "number"
          },
          {
            "name": "x1",
            "type": "number"
          },
          {
            "name": "sampleX",
            "type": "number"
          },
          {
            "name": "height",
            "type": "number"
          },
          {
            "name": "area",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RiemannInterval } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-riemannresult",
      "groupId": "fastcalc-sdk-types",
      "name": "RiemannResult",
      "title": "RiemannResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "RiemannResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RiemannResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RiemannResult",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "steps",
            "type": "number"
          },
          {
            "name": "method",
            "type": "RiemannMethod"
          },
          {
            "name": "dx",
            "type": "number"
          },
          {
            "name": "sum",
            "type": "number"
          },
          {
            "name": "left",
            "type": "number"
          },
          {
            "name": "right",
            "type": "number"
          },
          {
            "name": "midpoint",
            "type": "number"
          },
          {
            "name": "trapezoid",
            "type": "number"
          },
          {
            "name": "exactIntegral",
            "type": "number"
          },
          {
            "name": "error",
            "type": "number"
          },
          {
            "name": "intervals",
            "type": "readonly RiemannInterval[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RiemannResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computearclengthoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeArcLengthOptions",
      "title": "ComputeArcLengthOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeArcLengthOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeArcLengthOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeArcLengthOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeArcLengthOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-arclengthresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ArcLengthResult",
      "title": "ArcLengthResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ArcLengthResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ArcLengthResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ArcLengthResult",
        "fields": [
          {
            "name": "length",
            "type": "number"
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ArcLengthResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeasymptotesoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeAsymptotesOptions",
      "title": "ComputeAsymptotesOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeAsymptotesOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeAsymptotesOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeAsymptotesOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeAsymptotesOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-obliqueasymptote",
      "groupId": "fastcalc-sdk-types",
      "name": "ObliqueAsymptote",
      "title": "ObliqueAsymptote (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ObliqueAsymptote"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ObliqueAsymptote } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ObliqueAsymptote",
        "fields": [
          {
            "name": "slope",
            "type": "number"
          },
          {
            "name": "intercept",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ObliqueAsymptote } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-asymptotesresult",
      "groupId": "fastcalc-sdk-types",
      "name": "AsymptotesResult",
      "title": "AsymptotesResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "AsymptotesResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AsymptotesResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AsymptotesResult",
        "fields": [
          {
            "name": "vertical",
            "type": "readonly number[]"
          },
          {
            "name": "horizontal",
            "type": "readonly number[]"
          },
          {
            "name": "oblique",
            "type": "readonly ObliqueAsymptote[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AsymptotesResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computecentroidoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeCentroidOptions",
      "title": "ComputeCentroidOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeCentroidOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeCentroidOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeCentroidOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeCentroidOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-centroidresult",
      "groupId": "fastcalc-sdk-types",
      "name": "CentroidResult",
      "title": "CentroidResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CentroidResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CentroidResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CentroidResult",
        "fields": [
          {
            "name": "centroid",
            "type": "Point2D"
          },
          {
            "name": "area",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CentroidResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-concavityinterval",
      "groupId": "fastcalc-sdk-types",
      "name": "ConcavityInterval",
      "title": "ConcavityInterval (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ConcavityInterval"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConcavityInterval } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConcavityInterval",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "concavity",
            "type": "\"linear\" | \"up\" | \"down\""
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConcavityInterval } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeconcavityoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeConcavityOptions",
      "title": "ComputeConcavityOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeConcavityOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeConcavityOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeConcavityOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeConcavityOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-concavityresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ConcavityResult",
      "title": "ConcavityResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ConcavityResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConcavityResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConcavityResult",
        "fields": [
          {
            "name": "intervals",
            "type": "readonly ConcavityInterval[]"
          },
          {
            "name": "inflectionPoints",
            "type": "readonly Point2D[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConcavityResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-conicanalysisresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ConicAnalysisResult",
      "title": "ConicAnalysisResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ConicAnalysisResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConicAnalysisResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConicAnalysisResult",
        "fields": [
          {
            "name": "conicType",
            "type": "string"
          },
          {
            "name": "discriminant",
            "type": "number"
          },
          {
            "name": "center",
            "type": "Point2D"
          },
          {
            "name": "eccentricity",
            "type": "number | null"
          },
          {
            "name": "foci",
            "type": "readonly Point2D[]"
          },
          {
            "name": "vertices",
            "type": "readonly Point2D[]"
          },
          {
            "name": "rotationAngleRad",
            "type": "number"
          },
          {
            "name": "rotationAngleDeg",
            "type": "number"
          },
          {
            "name": "semiMajor",
            "type": "number | null"
          },
          {
            "name": "semiMinor",
            "type": "number | null"
          },
          {
            "name": "focalHalfDistance",
            "type": "number | null"
          },
          {
            "name": "parameter",
            "type": "number | null"
          },
          {
            "name": "latusRectum",
            "type": "number | null"
          },
          {
            "name": "isDegenerate",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConicAnalysisResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computecurveintersectionsoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeCurveIntersectionsOptions",
      "title": "ComputeCurveIntersectionsOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeCurveIntersectionsOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeCurveIntersectionsOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeCurveIntersectionsOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeCurveIntersectionsOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computecurvepathoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeCurvePathOptions",
      "title": "ComputeCurvePathOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeCurvePathOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeCurvePathOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeCurvePathOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "bounds",
            "type": "Bounds | undefined",
            "optional": true
          },
          {
            "name": "resolution",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "level",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeCurvePathOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computedifferentiabilityoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeDifferentiabilityOptions",
      "title": "ComputeDifferentiabilityOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeDifferentiabilityOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeDifferentiabilityOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeDifferentiabilityOptions",
        "fields": [
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeDifferentiabilityOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-differentiabilityresult",
      "groupId": "fastcalc-sdk-types",
      "name": "DifferentiabilityResult",
      "title": "DifferentiabilityResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "DifferentiabilityResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { DifferentiabilityResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DifferentiabilityResult",
        "fields": [
          {
            "name": "differentiable",
            "type": "boolean"
          },
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "derivative",
            "type": "number | null"
          },
          {
            "name": "leftDerivative",
            "type": "number | null"
          },
          {
            "name": "rightDerivative",
            "type": "number | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DifferentiabilityResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeinverseoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeInverseOptions",
      "title": "ComputeInverseOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeInverseOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeInverseOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeInverseOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "domain",
            "type": "IntervalSetInput | readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeInverseOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-inverseresult",
      "groupId": "fastcalc-sdk-types",
      "name": "InverseResult",
      "title": "InverseResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "InverseResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { InverseResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InverseResult",
        "fields": [
          {
            "name": "isMonotonic",
            "type": "boolean"
          },
          {
            "name": "isOneToOne",
            "type": "boolean"
          },
          {
            "name": "direction",
            "type": "\"increasing\" | \"decreasing\" | \"non-monotonic\""
          },
          {
            "name": "isExact",
            "type": "boolean"
          },
          {
            "name": "inverseExpr",
            "type": "string | null"
          },
          {
            "name": "inverseLatex",
            "type": "string | null"
          },
          {
            "name": "inverseFunction",
            "type": "FunctionEntity | null"
          },
          {
            "name": "inverseDomain",
            "type": "IntervalSetEntity | null"
          },
          {
            "name": "inverseRange",
            "type": "IntervalSetEntity | null"
          },
          {
            "name": "points",
            "type": "readonly Point2D[]"
          },
          {
            "name": "evaluateInverse",
            "type": "(y: number) => number | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InverseResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computekinematicsoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeKinematicsOptions",
      "title": "ComputeKinematicsOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeKinematicsOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeKinematicsOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeKinematicsOptions",
        "fields": [
          {
            "name": "at",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeKinematicsOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-kinematicsresult",
      "groupId": "fastcalc-sdk-types",
      "name": "KinematicsResult",
      "title": "KinematicsResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "KinematicsResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { KinematicsResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "KinematicsResult",
        "fields": [
          {
            "name": "t",
            "type": "number"
          },
          {
            "name": "position",
            "type": "Point2D"
          },
          {
            "name": "velocity",
            "type": "Point2D"
          },
          {
            "name": "acceleration",
            "type": "Point2D"
          },
          {
            "name": "speed",
            "type": "number"
          },
          {
            "name": "curvature",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { KinematicsResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computenormaloptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeNormalOptions",
      "title": "ComputeNormalOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeNormalOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeNormalOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeNormalOptions",
        "fields": [
          {
            "name": "at",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeNormalOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lineequationresult",
      "groupId": "fastcalc-sdk-types",
      "name": "LineEquationResult",
      "title": "LineEquationResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LineEquationResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LineEquationResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineEquationResult",
        "fields": [
          {
            "name": "point",
            "type": "Point2D"
          },
          {
            "name": "slope",
            "type": "number"
          },
          {
            "name": "intercept",
            "type": "number"
          },
          {
            "name": "equation",
            "type": "string"
          },
          {
            "name": "evaluate",
            "type": "(x: number) => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LineEquationResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeoptimumoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeOptimumOptions",
      "title": "ComputeOptimumOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeOptimumOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeOptimumOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeOptimumOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeOptimumOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-optimumresult",
      "groupId": "fastcalc-sdk-types",
      "name": "OptimumResult",
      "title": "OptimumResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "OptimumResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { OptimumResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "OptimumResult",
        "fields": [
          {
            "name": "min",
            "type": "Point2D | null"
          },
          {
            "name": "max",
            "type": "Point2D | null"
          },
          {
            "name": "localMinima",
            "type": "readonly Point2D[]"
          },
          {
            "name": "localMaxima",
            "type": "readonly Point2D[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { OptimumResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeparamconditionoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeParamConditionOptions",
      "title": "ComputeParamConditionOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeParamConditionOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeParamConditionOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeParamConditionOptions",
        "fields": [
          {
            "name": "paramName",
            "type": "string"
          },
          {
            "name": "paramRange",
            "type": "readonly [number, number]"
          },
          {
            "name": "xRange",
            "type": "readonly [number, number]"
          },
          {
            "name": "predicate",
            "type": "(rootsCount: number, values: readonly number[]) => boolean"
          },
          {
            "name": "paramSteps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeParamConditionOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-paramconditionresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ParamConditionResult",
      "title": "ParamConditionResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ParamConditionResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ParamConditionResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ParamConditionResult",
        "fields": [
          {
            "name": "paramName",
            "type": "string"
          },
          {
            "name": "matchingValues",
            "type": "readonly number[]"
          },
          {
            "name": "totalTested",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ParamConditionResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeparametricanalysisoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeParametricAnalysisOptions",
      "title": "ComputeParametricAnalysisOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeParametricAnalysisOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeParametricAnalysisOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeParametricAnalysisOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeParametricAnalysisOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-parametricanalysisresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ParametricAnalysisResult",
      "title": "ParametricAnalysisResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ParametricAnalysisResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ParametricAnalysisResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ParametricAnalysisResult",
        "fields": [
          {
            "name": "tRange",
            "type": "readonly [number, number]"
          },
          {
            "name": "arcLength",
            "type": "number"
          },
          {
            "name": "bounds",
            "type": "Readonly<{ x: readonly [number, number]; y: readonly [number, number]; }>"
          },
          {
            "name": "startPoint",
            "type": "Point2D"
          },
          {
            "name": "endPoint",
            "type": "Point2D"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ParametricAnalysisResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computesolidoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeSolidOptions",
      "title": "ComputeSolidOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeSolidOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeSolidOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeSolidOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "second",
            "type": "EvaluableTarget | undefined",
            "optional": true
          },
          {
            "name": "axis",
            "type": "\"x\" | \"y\" | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeSolidOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solidresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SolidResult",
      "title": "SolidResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SolidResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SolidResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolidResult",
        "fields": [
          {
            "name": "volume",
            "type": "number"
          },
          {
            "name": "axis",
            "type": "\"x\" | \"y\""
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SolidResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computesolutionsatoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeSolutionsAtOptions",
      "title": "ComputeSolutionsAtOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeSolutionsAtOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeSolutionsAtOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeSolutionsAtOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "y",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeSolutionsAtOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computespecialpointsoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeSpecialPointsOptions",
      "title": "ComputeSpecialPointsOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeSpecialPointsOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeSpecialPointsOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeSpecialPointsOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeSpecialPointsOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-specialpointsresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SpecialPointsResult",
      "title": "SpecialPointsResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SpecialPointsResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SpecialPointsResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SpecialPointsResult",
        "fields": [
          {
            "name": "xIntercepts",
            "type": "readonly Point2D[]"
          },
          {
            "name": "yIntercept",
            "type": "Point2D | null"
          },
          {
            "name": "extrema",
            "type": "readonly Point2D[]"
          },
          {
            "name": "inflectionPoints",
            "type": "readonly Point2D[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SpecialPointsResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computesurfaceareaoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeSurfaceAreaOptions",
      "title": "ComputeSurfaceAreaOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeSurfaceAreaOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeSurfaceAreaOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeSurfaceAreaOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeSurfaceAreaOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-surfacearearesult",
      "groupId": "fastcalc-sdk-types",
      "name": "SurfaceAreaResult",
      "title": "SurfaceAreaResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SurfaceAreaResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SurfaceAreaResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SurfaceAreaResult",
        "fields": [
          {
            "name": "surfaceArea",
            "type": "number"
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SurfaceAreaResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computetangentsoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeTangentsOptions",
      "title": "ComputeTangentsOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeTangentsOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeTangentsOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeTangentsOptions",
        "fields": [
          {
            "name": "at",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeTangentsOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computetayloroptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeTaylorOptions",
      "title": "ComputeTaylorOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeTaylorOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeTaylorOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeTaylorOptions",
        "fields": [
          {
            "name": "at",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "degree",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeTaylorOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-taylorresult",
      "groupId": "fastcalc-sdk-types",
      "name": "TaylorResult",
      "title": "TaylorResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "TaylorResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TaylorResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TaylorResult",
        "fields": [
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "degree",
            "type": "number"
          },
          {
            "name": "coefficients",
            "type": "readonly number[]"
          },
          {
            "name": "polynomial",
            "type": "FunctionEntity"
          },
          {
            "name": "evaluate",
            "type": "(x: number) => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TaylorResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-variationinterval",
      "groupId": "fastcalc-sdk-types",
      "name": "VariationInterval",
      "title": "VariationInterval (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "VariationInterval"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { VariationInterval } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VariationInterval",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "derivativeSign",
            "type": "\"+\" | \"-\" | \"0\" | \"undef\""
          },
          {
            "name": "trend",
            "type": "\"undefined\" | \"constant\" | \"increasing\" | \"decreasing\""
          },
          {
            "name": "inDomain",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { VariationInterval } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-variationpoint",
      "groupId": "fastcalc-sdk-types",
      "name": "VariationPoint",
      "title": "VariationPoint (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "VariationPoint"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { VariationPoint } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VariationPoint",
        "fields": [
          {
            "name": "x",
            "type": "number"
          },
          {
            "name": "xLatex",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "y",
            "type": "number | null"
          },
          {
            "name": "yLatex",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "leftLimit",
            "type": "number | null | undefined",
            "optional": true
          },
          {
            "name": "leftLimitLatex",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "rightLimit",
            "type": "number | null | undefined",
            "optional": true
          },
          {
            "name": "rightLimitLatex",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "derivative",
            "type": "number | null"
          },
          {
            "name": "kind",
            "type": "\"extremum\" | \"boundary\" | \"stationary\" | \"discontinuity\""
          },
          {
            "name": "doubleBar",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { VariationPoint } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computevariationtableoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeVariationTableOptions",
      "title": "ComputeVariationTableOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComputeVariationTableOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeVariationTableOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeVariationTableOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "samples",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeVariationTableOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-variationtableresult",
      "groupId": "fastcalc-sdk-types",
      "name": "VariationTableResult",
      "title": "VariationTableResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "VariationTableResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { VariationTableResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VariationTableResult",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "points",
            "type": "readonly VariationPoint[]"
          },
          {
            "name": "intervals",
            "type": "readonly VariationInterval[]"
          },
          {
            "name": "derivativeExpr",
            "type": "string | null | undefined",
            "optional": true
          },
          {
            "name": "domain",
            "type": "IntervalSetEntity | undefined",
            "optional": true
          },
          {
            "name": "excludedPoints",
            "type": "readonly number[] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { VariationTableResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-oderhs",
      "groupId": "fastcalc-sdk-types",
      "name": "OdeRhs",
      "title": "OdeRhs (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "OdeRhs"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { OdeRhs } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "OdeRhs",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { OdeRhs } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-slopefieldoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SlopeFieldOptions",
      "title": "SlopeFieldOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SlopeFieldOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SlopeFieldOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SlopeFieldOptions",
        "fields": [
          {
            "name": "xSteps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "ySteps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "xRange",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "yRange",
            "type": "readonly [number, number] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SlopeFieldOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-slopefieldpoint",
      "groupId": "fastcalc-sdk-types",
      "name": "SlopeFieldPoint",
      "title": "SlopeFieldPoint (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SlopeFieldPoint"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SlopeFieldPoint } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SlopeFieldPoint",
        "fields": [
          {
            "name": "x",
            "type": "number"
          },
          {
            "name": "y",
            "type": "number"
          },
          {
            "name": "slope",
            "type": "number"
          },
          {
            "name": "angle",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SlopeFieldPoint } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solveoderk4options",
      "groupId": "fastcalc-sdk-types",
      "name": "SolveOdeRk4Options",
      "title": "SolveOdeRk4Options (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SolveOdeRk4Options"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SolveOdeRk4Options } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolveOdeRk4Options",
        "fields": [
          {
            "name": "x0",
            "type": "number"
          },
          {
            "name": "y0",
            "type": "number"
          },
          {
            "name": "xEnd",
            "type": "number"
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "slopeField",
            "type": "boolean | SlopeFieldOptions | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SolveOdeRk4Options } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-oderesult",
      "groupId": "fastcalc-sdk-types",
      "name": "OdeResult",
      "title": "OdeResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "OdeResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { OdeResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "OdeResult",
        "fields": [
          {
            "name": "method",
            "type": "\"rk4\" | \"euler\""
          },
          {
            "name": "points",
            "type": "readonly Point2D[]"
          },
          {
            "name": "finalPoint",
            "type": "Point2D"
          },
          {
            "name": "steps",
            "type": "number"
          },
          {
            "name": "slopeField",
            "type": "readonly SlopeFieldPoint[] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { OdeResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solveodeoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SolveOdeOptions",
      "title": "SolveOdeOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SolveOdeOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SolveOdeOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolveOdeOptions",
        "fields": [
          {
            "name": "method",
            "type": "\"rk4\" | \"euler\" | undefined",
            "optional": true
          },
          {
            "name": "x0",
            "type": "number"
          },
          {
            "name": "y0",
            "type": "number"
          },
          {
            "name": "xEnd",
            "type": "number"
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "slopeField",
            "type": "boolean | SlopeFieldOptions | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SolveOdeOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-simpleinterestoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SimpleInterestOptions",
      "title": "SimpleInterestOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SimpleInterestOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SimpleInterestOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SimpleInterestOptions",
        "fields": [
          {
            "name": "principal",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "rate",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "time",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "amount",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SimpleInterestOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-simpleinterestresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SimpleInterestResult",
      "title": "SimpleInterestResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SimpleInterestResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SimpleInterestResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SimpleInterestResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"simple-interest\""
          },
          {
            "name": "principal",
            "type": "number"
          },
          {
            "name": "rate",
            "type": "number"
          },
          {
            "name": "time",
            "type": "number"
          },
          {
            "name": "interest",
            "type": "number"
          },
          {
            "name": "amount",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SimpleInterestResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-compoundinterestoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CompoundInterestOptions",
      "title": "CompoundInterestOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CompoundInterestOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CompoundInterestOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CompoundInterestOptions",
        "fields": [
          {
            "name": "principal",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "rate",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "time",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "amount",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "compoundingPerYear",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "continuous",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "inflationRate",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CompoundInterestOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-compoundinterestresult",
      "groupId": "fastcalc-sdk-types",
      "name": "CompoundInterestResult",
      "title": "CompoundInterestResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CompoundInterestResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CompoundInterestResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CompoundInterestResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"compound-interest\""
          },
          {
            "name": "principal",
            "type": "number"
          },
          {
            "name": "rate",
            "type": "number"
          },
          {
            "name": "time",
            "type": "number"
          },
          {
            "name": "compoundingPerYear",
            "type": "number | null"
          },
          {
            "name": "continuous",
            "type": "boolean"
          },
          {
            "name": "interest",
            "type": "number"
          },
          {
            "name": "amount",
            "type": "number"
          },
          {
            "name": "effectiveAnnualRate",
            "type": "number"
          },
          {
            "name": "realPurchasingPower",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CompoundInterestResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-savingsplanoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SavingsPlanOptions",
      "title": "SavingsPlanOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SavingsPlanOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SavingsPlanOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SavingsPlanOptions",
        "fields": [
          {
            "name": "deposit",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "ratePerPeriod",
            "type": "number"
          },
          {
            "name": "periods",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "targetAmount",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "initialPrincipal",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "timing",
            "type": "\"end\" | \"begin\" | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SavingsPlanOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-savingsplanresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SavingsPlanResult",
      "title": "SavingsPlanResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SavingsPlanResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SavingsPlanResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SavingsPlanResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"savings-plan\""
          },
          {
            "name": "deposit",
            "type": "number"
          },
          {
            "name": "ratePerPeriod",
            "type": "number"
          },
          {
            "name": "periods",
            "type": "number"
          },
          {
            "name": "timing",
            "type": "\"end\" | \"begin\""
          },
          {
            "name": "initialPrincipal",
            "type": "number"
          },
          {
            "name": "totalDeposited",
            "type": "number"
          },
          {
            "name": "totalInterest",
            "type": "number"
          },
          {
            "name": "finalBalance",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SavingsPlanResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-loanscheduleoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "LoanScheduleOptions",
      "title": "LoanScheduleOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LoanScheduleOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LoanScheduleOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LoanScheduleOptions",
        "fields": [
          {
            "name": "principal",
            "type": "number"
          },
          {
            "name": "ratePerPeriod",
            "type": "number"
          },
          {
            "name": "periods",
            "type": "number"
          },
          {
            "name": "method",
            "type": "\"equal-payment\" | \"equal-principal\" | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LoanScheduleOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-loanschedulerow",
      "groupId": "fastcalc-sdk-types",
      "name": "LoanScheduleRow",
      "title": "LoanScheduleRow (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LoanScheduleRow"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LoanScheduleRow } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LoanScheduleRow",
        "fields": [
          {
            "name": "period",
            "type": "number"
          },
          {
            "name": "beginningBalance",
            "type": "number"
          },
          {
            "name": "payment",
            "type": "number"
          },
          {
            "name": "principalPaid",
            "type": "number"
          },
          {
            "name": "interestPaid",
            "type": "number"
          },
          {
            "name": "endingBalance",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LoanScheduleRow } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-loanscheduleresult",
      "groupId": "fastcalc-sdk-types",
      "name": "LoanScheduleResult",
      "title": "LoanScheduleResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LoanScheduleResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LoanScheduleResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LoanScheduleResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"loan-schedule\""
          },
          {
            "name": "method",
            "type": "\"equal-payment\" | \"equal-principal\""
          },
          {
            "name": "principal",
            "type": "number"
          },
          {
            "name": "ratePerPeriod",
            "type": "number"
          },
          {
            "name": "periods",
            "type": "number"
          },
          {
            "name": "firstPayment",
            "type": "number"
          },
          {
            "name": "lastPayment",
            "type": "number"
          },
          {
            "name": "totalPayment",
            "type": "number"
          },
          {
            "name": "totalInterest",
            "type": "number"
          },
          {
            "name": "schedule",
            "type": "readonly LoanScheduleRow[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LoanScheduleResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-annuityoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "AnnuityOptions",
      "title": "AnnuityOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "AnnuityOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AnnuityOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AnnuityOptions",
        "fields": [
          {
            "name": "principal",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "withdrawal",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "ratePerPeriod",
            "type": "number"
          },
          {
            "name": "periods",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "timing",
            "type": "\"end\" | \"begin\" | undefined",
            "optional": true
          },
          {
            "name": "cashFlows",
            "type": "readonly number[] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AnnuityOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-annuityresult",
      "groupId": "fastcalc-sdk-types",
      "name": "AnnuityResult",
      "title": "AnnuityResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "AnnuityResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AnnuityResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AnnuityResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"annuity\""
          },
          {
            "name": "ratePerPeriod",
            "type": "number"
          },
          {
            "name": "presentValue",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "maxWithdrawal",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "maxPeriods",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "endingBalance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "npv",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AnnuityResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-financialplansummary",
      "groupId": "fastcalc-sdk-types",
      "name": "FinancialPlanSummary",
      "title": "FinancialPlanSummary (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "FinancialPlanSummary"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { FinancialPlanSummary } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "FinancialPlanSummary",
        "fields": [
          {
            "name": "name",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "totalInterest",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "finalBalance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "amount",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "totalPayment",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { FinancialPlanSummary } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-compareplansresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ComparePlansResult",
      "title": "ComparePlansResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComparePlansResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComparePlansResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComparePlansResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"financial-comparison\""
          },
          {
            "name": "goal",
            "type": "\"maximize-balance\" | \"minimize-cost\""
          },
          {
            "name": "interestDiff",
            "type": "number"
          },
          {
            "name": "balanceDiff",
            "type": "number"
          },
          {
            "name": "paymentDiff",
            "type": "number"
          },
          {
            "name": "betterPlan",
            "type": "\"A\" | \"B\" | \"equal\""
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComparePlansResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-meanvaluetheoremoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "MeanValueTheoremOptions",
      "title": "MeanValueTheoremOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "MeanValueTheoremOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { MeanValueTheoremOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "MeanValueTheoremOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "type",
            "type": "\"rolle\" | \"lagrange\" | \"cauchy\" | undefined",
            "optional": true
          },
          {
            "name": "secondFn",
            "type": "ScalarTarget | undefined",
            "optional": true
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { MeanValueTheoremOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-meanvaluetheoremresult",
      "groupId": "fastcalc-sdk-types",
      "name": "MeanValueTheoremResult",
      "title": "MeanValueTheoremResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "MeanValueTheoremResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { MeanValueTheoremResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "MeanValueTheoremResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"mean-value-theorem\""
          },
          {
            "name": "theorem",
            "type": "\"rolle\" | \"lagrange\" | \"cauchy\""
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "targetSlope",
            "type": "number"
          },
          {
            "name": "satisfied",
            "type": "boolean"
          },
          {
            "name": "pointsC",
            "type": "readonly number[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { MeanValueTheoremResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-darbouxoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "DarbouxOptions",
      "title": "DarbouxOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "DarbouxOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { DarbouxOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DarbouxOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "targetSlope",
            "type": "number"
          },
          {
            "name": "steps",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DarbouxOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-darbouxresult",
      "groupId": "fastcalc-sdk-types",
      "name": "DarbouxResult",
      "title": "DarbouxResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "DarbouxResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { DarbouxResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DarbouxResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"darboux-property\""
          },
          {
            "name": "leftDerivative",
            "type": "number"
          },
          {
            "name": "rightDerivative",
            "type": "number"
          },
          {
            "name": "targetSlope",
            "type": "number"
          },
          {
            "name": "inInterval",
            "type": "boolean"
          },
          {
            "name": "pointsC",
            "type": "readonly number[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DarbouxResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-taylorremainderoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "TaylorRemainderOptions",
      "title": "TaylorRemainderOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "TaylorRemainderOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TaylorRemainderOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TaylorRemainderOptions",
        "fields": [
          {
            "name": "at",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "x",
            "type": "number"
          },
          {
            "name": "degree",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TaylorRemainderOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-taylorremainderresult",
      "groupId": "fastcalc-sdk-types",
      "name": "TaylorRemainderResult",
      "title": "TaylorRemainderResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "TaylorRemainderResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TaylorRemainderResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TaylorRemainderResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"taylor-remainder\""
          },
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "x",
            "type": "number"
          },
          {
            "name": "degree",
            "type": "number"
          },
          {
            "name": "polynomialExpr",
            "type": "string"
          },
          {
            "name": "approximation",
            "type": "number"
          },
          {
            "name": "exactValue",
            "type": "number"
          },
          {
            "name": "actualError",
            "type": "number"
          },
          {
            "name": "lagrangeBound",
            "type": "number"
          },
          {
            "name": "integralRemainder",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TaylorRemainderResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lhopitalstep",
      "groupId": "fastcalc-sdk-types",
      "name": "LhopitalStep",
      "title": "LhopitalStep (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LhopitalStep"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LhopitalStep } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LhopitalStep",
        "fields": [
          {
            "name": "order",
            "type": "number"
          },
          {
            "name": "numExpr",
            "type": "string"
          },
          {
            "name": "denExpr",
            "type": "string"
          },
          {
            "name": "numAt",
            "type": "number"
          },
          {
            "name": "denAt",
            "type": "number"
          },
          {
            "name": "indeterminateForm",
            "type": "\"none\" | \"0/0\" | \"inf/inf\""
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LhopitalStep } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lhopitalstepsresult",
      "groupId": "fastcalc-sdk-types",
      "name": "LhopitalStepsResult",
      "title": "LhopitalStepsResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "LhopitalStepsResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LhopitalStepsResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LhopitalStepsResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"lhopital-steps\""
          },
          {
            "name": "at",
            "type": "number"
          },
          {
            "name": "steps",
            "type": "readonly LhopitalStep[]"
          },
          {
            "name": "limitValue",
            "type": "number | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LhopitalStepsResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polyinterpspec",
      "groupId": "fastcalc-sdk-types",
      "name": "PolyInterpSpec",
      "title": "PolyInterpSpec (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PolyInterpSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PolyInterpSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolyInterpSpec",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PolyInterpSpec } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polyinterpresult",
      "groupId": "fastcalc-sdk-types",
      "name": "PolyInterpResult",
      "title": "PolyInterpResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PolyInterpResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PolyInterpResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolyInterpResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"polynomial-interpolation\""
          },
          {
            "name": "mode",
            "type": "string"
          },
          {
            "name": "degree",
            "type": "number"
          },
          {
            "name": "coefficients",
            "type": "readonly number[]"
          },
          {
            "name": "expr",
            "type": "string"
          },
          {
            "name": "evaluate",
            "type": "(x: number) => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PolyInterpResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sturmrootsresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SturmRootsResult",
      "title": "SturmRootsResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SturmRootsResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SturmRootsResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SturmRootsResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"sturm-roots-count\""
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "rootCount",
            "type": "number"
          },
          {
            "name": "signChangesA",
            "type": "number"
          },
          {
            "name": "signChangesB",
            "type": "number"
          },
          {
            "name": "chainLength",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SturmRootsResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-complexroot",
      "groupId": "fastcalc-sdk-types",
      "name": "ComplexRoot",
      "title": "ComplexRoot (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "ComplexRoot"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComplexRoot } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComplexRoot",
        "fields": [
          {
            "name": "re",
            "type": "number"
          },
          {
            "name": "im",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComplexRoot } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-gausslucasresult",
      "groupId": "fastcalc-sdk-types",
      "name": "GaussLucasResult",
      "title": "GaussLucasResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "GaussLucasResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { GaussLucasResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "GaussLucasResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"gauss-lucas\""
          },
          {
            "name": "polynomialRoots",
            "type": "readonly ComplexRoot[]"
          },
          {
            "name": "derivativeRoots",
            "type": "readonly ComplexRoot[]"
          },
          {
            "name": "convexHull",
            "type": "readonly ComplexRoot[]"
          },
          {
            "name": "allInsideConvexHull",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { GaussLucasResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-testverdict",
      "groupId": "fastcalc-sdk-types",
      "name": "TestVerdict",
      "title": "TestVerdict (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "TestVerdict"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TestVerdict } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TestVerdict",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TestVerdict } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-infiniteseriesoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "InfiniteSeriesOptions",
      "title": "InfiniteSeriesOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "InfiniteSeriesOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { InfiniteSeriesOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InfiniteSeriesOptions",
        "fields": [
          {
            "name": "startIndex",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "partialTerms",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InfiniteSeriesOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-infiniteseriesresult",
      "groupId": "fastcalc-sdk-types",
      "name": "InfiniteSeriesResult",
      "title": "InfiniteSeriesResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "InfiniteSeriesResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { InfiniteSeriesResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InfiniteSeriesResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"infinite-series\""
          },
          {
            "name": "startIndex",
            "type": "number"
          },
          {
            "name": "partialTerms",
            "type": "number"
          },
          {
            "name": "partialSum",
            "type": "number"
          },
          {
            "name": "partialSums",
            "type": "readonly number[]"
          },
          {
            "name": "acceleratedEstimate",
            "type": "number | null"
          },
          {
            "name": "convergence",
            "type": "\"divergent\" | \"convergent\" | \"conditionally-convergent\" | \"inconclusive\""
          },
          {
            "name": "tests",
            "type": "{ readonly nthTermPasses: boolean; readonly dAlembertRatio: number | null; readonly dAlembertVerdict: TestVerdict; readonly cauchyRoot: number | null; readonly cauchyVerdict: TestVerdict; readonly raabeValue: number | null; readonly raabeVerdict: TestVerdict; readonly leibnizAlternating: boolean; }"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InfiniteSeriesResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-powerseriesoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "PowerSeriesOptions",
      "title": "PowerSeriesOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PowerSeriesOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PowerSeriesOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PowerSeriesOptions",
        "fields": [
          {
            "name": "center",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "startIndex",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "x",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "termsCount",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PowerSeriesOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-powerseriesresult",
      "groupId": "fastcalc-sdk-types",
      "name": "PowerSeriesResult",
      "title": "PowerSeriesResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PowerSeriesResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PowerSeriesResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PowerSeriesResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"power-series\""
          },
          {
            "name": "center",
            "type": "number"
          },
          {
            "name": "radius",
            "type": "number"
          },
          {
            "name": "intervalNotation",
            "type": "string"
          },
          {
            "name": "valueAtX",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PowerSeriesResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-fourierseriesoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "FourierSeriesOptions",
      "title": "FourierSeriesOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "FourierSeriesOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { FourierSeriesOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "FourierSeriesOptions",
        "fields": [
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "harmonics",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "integrationSteps",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { FourierSeriesOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-fourierseriesresult",
      "groupId": "fastcalc-sdk-types",
      "name": "FourierSeriesResult",
      "title": "FourierSeriesResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "FourierSeriesResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { FourierSeriesResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "FourierSeriesResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"fourier-series\""
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "period",
            "type": "number"
          },
          {
            "name": "harmonics",
            "type": "number"
          },
          {
            "name": "a0",
            "type": "number"
          },
          {
            "name": "an",
            "type": "readonly number[]"
          },
          {
            "name": "bn",
            "type": "readonly number[]"
          },
          {
            "name": "evaluate",
            "type": "(x: number) => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { FourierSeriesResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-infiniteproductoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "InfiniteProductOptions",
      "title": "InfiniteProductOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "InfiniteProductOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { InfiniteProductOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InfiniteProductOptions",
        "fields": [
          {
            "name": "startIndex",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "partialTerms",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "mode",
            "type": "\"one-plus-an\" | \"direct\" | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InfiniteProductOptions } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-infiniteproductresult",
      "groupId": "fastcalc-sdk-types",
      "name": "InfiniteProductResult",
      "title": "InfiniteProductResult (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "InfiniteProductResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { InfiniteProductResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InfiniteProductResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"infinite-product\""
          },
          {
            "name": "startIndex",
            "type": "number"
          },
          {
            "name": "partialTerms",
            "type": "number"
          },
          {
            "name": "partialProduct",
            "type": "number"
          },
          {
            "name": "partialProducts",
            "type": "readonly number[]"
          },
          {
            "name": "logSeriesSum",
            "type": "number | null"
          },
          {
            "name": "converges",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InfiniteProductResult } from 'fastcalc';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    }
  ],
  "fastcalc-internal-modules": [
    {
      "id": "fastcalc-internal-math-index-ts",
      "groupId": "fastcalc-internal-modules",
      "name": "internal/math/index.ts",
      "title": "Module nội bộ math/index.ts",
      "kind": "const",
      "subpath": "src/internal",
      "summary": "Module nội bộ tại src/internal/math/index.ts (không thuộc public exports).",
      "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastcalc.",
      "modules": [
        {
          "name": "src/internal/math/index.ts",
          "purpose": "Tầng nội bộ (Internal)"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "// Internal module: src/internal/math/index.ts (not publicly exported)",
        "parameters": []
      },
      "exampleCode": "// Module nội bộ: src/internal/math/index.ts"
    },
    {
      "id": "fastcalc-internal-parser-index-ts",
      "groupId": "fastcalc-internal-modules",
      "name": "internal/parser/index.ts",
      "title": "Module nội bộ parser/index.ts",
      "kind": "const",
      "subpath": "src/internal",
      "summary": "Module nội bộ tại src/internal/parser/index.ts (không thuộc public exports).",
      "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastcalc.",
      "modules": [
        {
          "name": "src/internal/parser/index.ts",
          "purpose": "Tầng nội bộ (Internal)"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "// Internal module: src/internal/parser/index.ts (not publicly exported)",
        "parameters": []
      },
      "exampleCode": "// Module nội bộ: src/internal/parser/index.ts"
    },
    {
      "id": "fastcalc-internal-scene-viewport-ts",
      "groupId": "fastcalc-internal-modules",
      "name": "internal/scene-viewport.ts",
      "title": "Module nội bộ scene-viewport.ts",
      "kind": "const",
      "subpath": "src/internal",
      "summary": "Module nội bộ tại src/internal/scene-viewport.ts (không thuộc public exports).",
      "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastcalc.",
      "modules": [
        {
          "name": "src/internal/scene-viewport.ts",
          "purpose": "Tầng nội bộ (Internal)"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "// Internal module: src/internal/scene-viewport.ts (not publicly exported)",
        "parameters": []
      },
      "exampleCode": "// Module nội bộ: src/internal/scene-viewport.ts"
    },
    {
      "id": "fastcalc-internal-utils-freeze-ts",
      "groupId": "fastcalc-internal-modules",
      "name": "internal/utils/freeze.ts",
      "title": "Module nội bộ utils/freeze.ts",
      "kind": "const",
      "subpath": "src/internal",
      "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
      "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastcalc.",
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
      "id": "fastcalc-internal-validation-index-ts",
      "groupId": "fastcalc-internal-modules",
      "name": "internal/validation/index.ts",
      "title": "Module nội bộ validation/index.ts",
      "kind": "const",
      "subpath": "src/internal",
      "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
      "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastcalc.",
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
};
