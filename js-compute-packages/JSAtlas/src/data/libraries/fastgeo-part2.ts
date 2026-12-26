// Sinh tự động bởi scripts/sync-js-libraries.mjs — không sửa tay.
import type { JsApiItem } from '../../types/atlas';

export const items: Record<string, JsApiItem[]> = {
  "fastgeo-sdk-themes": [
    {
      "id": "fastgeo-gettheme",
      "groupId": "fastgeo-sdk-themes",
      "name": "getTheme",
      "title": "getTheme (fastgeo/themes)",
      "kind": "function",
      "subpath": "fastgeo/themes",
      "exportSubpaths": [
        "fastgeo/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "theme",
        "targetObject": "Theme"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgeo/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/themes) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/themes",
          "purpose": "Subpath export fastgeo/themes"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "getTheme(id: string): ThemeSpec",
        "parameters": [
          {
            "name": "id",
            "type": "string",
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
            "type": "string"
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
      "exampleCode": "import { getTheme } from 'fastgeo/themes';\n\nconst theme = getTheme('sgk-vietnam');\nreturn { id: theme.id, name: theme.name, primary: theme.slots.primary };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
    },
    {
      "id": "fastgeo-definetheme",
      "groupId": "fastgeo-sdk-themes",
      "name": "defineTheme",
      "title": "defineTheme (fastgeo/themes)",
      "kind": "function",
      "subpath": "fastgeo/themes",
      "exportSubpaths": [
        "fastgeo/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "theme",
        "targetObject": "defineTheme"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgeo/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/themes) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/themes",
          "purpose": "Subpath export fastgeo/themes"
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
            "type": "string"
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
      "exampleCode": "import { THEMES, defineTheme, getTheme } from 'fastgeo/themes';\n\nconst base = THEMES['sgk-vietnam'];\nconst custom = defineTheme('custom-emerald', {\n  ...base,\n  name: 'Custom Emerald',\n  slots: { ...base.slots, primary: '#047857' },\n});\nreturn { id: custom.id, primary: getTheme('custom-emerald').slots.primary };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
    },
    {
      "id": "fastgeo-resolvetheme",
      "groupId": "fastgeo-sdk-themes",
      "name": "resolveTheme",
      "title": "resolveTheme (fastgeo/themes)",
      "kind": "function",
      "subpath": "fastgeo/themes",
      "exportSubpaths": [
        "fastgeo/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "theme",
        "targetObject": "resolveTheme"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgeo/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/themes) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/themes",
          "purpose": "Subpath export fastgeo/themes"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "resolveTheme(themeOrId?: string | ThemeSpec, overrides?: Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']>; }): ThemeSpec",
        "parameters": [
          {
            "name": "themeOrId",
            "type": "string | ThemeSpec",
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
            "type": "string"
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
      "exampleCode": "import { resolveTheme } from 'fastgeo/themes';\n\nconst resolved = resolveTheme('sgk-vietnam', { slots: { primary: '#9333ea' } });\nreturn { id: resolved.id, overriddenPrimary: resolved.slots.primary };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
    },
    {
      "id": "fastgeo-withtheme",
      "groupId": "fastgeo-sdk-themes",
      "name": "withTheme",
      "title": "withTheme (fastgeo/themes)",
      "kind": "function",
      "subpath": "fastgeo/themes",
      "exportSubpaths": [
        "fastgeo/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "theme",
        "targetObject": "withTheme"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgeo/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/themes) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/themes",
          "purpose": "Subpath export fastgeo/themes"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "withTheme(themeOrId: string | ThemeSpec, fn: (active: ThemeSpec) => T): T",
        "parameters": [
          {
            "name": "themeOrId",
            "type": "string | ThemeSpec",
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
      "exampleCode": "import { withTheme } from 'fastgeo/themes';\n\nconst result = withTheme('sgk-vietnam', (active) => ({\n  id: active.id,\n  strokeWidth: active.strokeWidth,\n  accent: active.slots.accent,\n}));\nreturn result;",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
    },
    {
      "id": "fastgeo-tothemecssvars",
      "groupId": "fastgeo-sdk-themes",
      "name": "toThemeCssVars",
      "title": "toThemeCssVars (fastgeo/themes)",
      "kind": "function",
      "subpath": "fastgeo/themes",
      "exportSubpaths": [
        "fastgeo/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "theme",
        "targetObject": "toThemeCssVars"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgeo/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/themes) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/themes",
          "purpose": "Subpath export fastgeo/themes"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "toThemeCssVars(themeOrId?: string | ThemeSpec): Readonly<Record<string, string>>",
        "parameters": [
          {
            "name": "themeOrId",
            "type": "string | ThemeSpec",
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
      "exampleCode": "import { toThemeCssVars } from 'fastgeo/themes';\n\nconst vars = toThemeCssVars('sgk-vietnam');\nreturn { varCount: Object.keys(vars).length, backgroundVar: vars['--fg-background'] };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
    },
    {
      "id": "fastgeo-theme-ids",
      "groupId": "fastgeo-sdk-themes",
      "name": "THEME_IDS",
      "title": "THEME_IDS (fastgeo/themes)",
      "kind": "const",
      "subpath": "fastgeo/themes",
      "exportSubpaths": [
        "fastgeo/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "theme",
        "targetObject": "_IDS"
      },
      "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgeo/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/themes) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/themes",
          "purpose": "Subpath export fastgeo/themes"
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
      "exampleCode": "import { THEME_IDS } from 'fastgeo/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeId[]."
    },
    {
      "id": "fastgeo-themes",
      "groupId": "fastgeo-sdk-themes",
      "name": "THEMES",
      "title": "THEMES (fastgeo/themes)",
      "kind": "const",
      "subpath": "fastgeo/themes",
      "exportSubpaths": [
        "fastgeo/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "theme",
        "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
      },
      "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgeo/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/themes) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/themes",
          "purpose": "Subpath export fastgeo/themes"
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
          },
          {
            "name": "manuscript-parchment",
            "type": "ThemeSpec"
          },
          {
            "name": "exam-universal",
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
            "blueprint-cad",
            "chalkboard-atelier",
            "cinema-dark",
            "obsidian-glass",
            "risograph-studio",
            "manuscript-parchment",
            "exam-universal"
          ]
        },
        "consumerHint": "Đặc tả theme; dùng id trong RenderOptions.themeId hoặc toThemeCssVars()."
      },
      "exampleCode": "import { THEMES } from 'fastgeo/themes';\n\nconst sgk = THEMES['sgk-vietnam'];\nreturn { available: Object.keys(THEMES), sgkBackground: sgk.slots.background };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
    }
  ],
  "fastgeo-sdk-errors": [
    {
      "id": "fastgeo-isfastgeoerror",
      "groupId": "fastgeo-sdk-errors",
      "name": "isFastGeoError",
      "title": "isFastGeoError (fastgeo/errors)",
      "kind": "function",
      "subpath": "fastgeo/errors",
      "exportSubpaths": [
        "fastgeo/errors"
      ],
      "importSource": "/errors",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "error",
        "targetObject": "boolean"
      },
      "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastgeo/errors\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/errors) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/errors",
          "purpose": "Subpath export fastgeo/errors"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "isFastGeoError(value: unknown): boolean",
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
      "exampleCode": "import { FASTGEO_ERROR_CODES, FastGeoError, isFastGeoError } from 'fastgeo/errors';\n\nconst err = new FastGeoError(FASTGEO_ERROR_CODES.NOT_FOUND, 'getTheme', 'Missing theme');\nreturn { isFgErr: isFastGeoError(err), isPlainErr: isFastGeoError(new Error('x')) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
    },
    {
      "id": "fastgeo-isfastgeoerrorcode",
      "groupId": "fastgeo-sdk-errors",
      "name": "isFastGeoErrorCode",
      "title": "isFastGeoErrorCode (fastgeo/errors)",
      "kind": "function",
      "subpath": "fastgeo/errors",
      "exportSubpaths": [
        "fastgeo/errors"
      ],
      "importSource": "/errors",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "error",
        "targetObject": "boolean"
      },
      "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastgeo/errors\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/errors) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/errors",
          "purpose": "Subpath export fastgeo/errors"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "isFastGeoErrorCode(value: unknown): boolean",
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
      "exampleCode": "import { isFastGeoErrorCode } from 'fastgeo/errors';\n\nreturn { valid: isFastGeoErrorCode('INVALID_INPUT'), invalid: isFastGeoErrorCode('UNKNOWN_CODE') };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
    },
    {
      "id": "fastgeo-fastgeo-error-codes",
      "groupId": "fastgeo-sdk-errors",
      "name": "FASTGEO_ERROR_CODES",
      "title": "FASTGEO_ERROR_CODES (fastgeo/errors)",
      "kind": "const",
      "subpath": "fastgeo/errors",
      "exportSubpaths": [
        "fastgeo/errors"
      ],
      "importSource": "/errors",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "error",
        "targetObject": "FASTGEO_ERROR_CODES"
      },
      "summary": "Biểu tượng const thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastgeo/errors\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/errors) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/errors",
          "purpose": "Subpath export fastgeo/errors"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "const FASTGEO_ERROR_CODES: Readonly<Record<ErrorCode, ErrorCode>>",
        "parameters": [],
        "returnType": "Readonly<Record<ErrorCode, ErrorCode>>"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "Readonly<Record<ErrorCode, ErrorCode>>",
        "fields": [
          {
            "name": "INVALID_OPTION",
            "type": "ErrorCode"
          },
          {
            "name": "INVALID_ID",
            "type": "ErrorCode"
          },
          {
            "name": "MISSING_FIELD",
            "type": "ErrorCode"
          },
          {
            "name": "NOT_FOUND",
            "type": "ErrorCode"
          },
          {
            "name": "DUPLICATE_ID",
            "type": "ErrorCode"
          },
          {
            "name": "WRONG_KIND",
            "type": "ErrorCode"
          },
          {
            "name": "INVALID_INPUT",
            "type": "ErrorCode"
          },
          {
            "name": "PARSE_ERROR",
            "type": "ErrorCode"
          },
          {
            "name": "COMPUTATION_FAILED",
            "type": "ErrorCode"
          },
          {
            "name": "LIMIT_EXCEEDED",
            "type": "ErrorCode"
          },
          {
            "name": "ABORTED",
            "type": "ErrorCode"
          },
          {
            "name": "IO_ERROR",
            "type": "ErrorCode"
          },
          {
            "name": "INVALID_SCENE",
            "type": "ErrorCode"
          },
          {
            "name": "SCHEMA_VERSION_UNSUPPORTED",
            "type": "ErrorCode"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "INVALID_OPTION",
            "INVALID_ID",
            "MISSING_FIELD",
            "NOT_FOUND",
            "DUPLICATE_ID",
            "WRONG_KIND",
            "INVALID_INPUT",
            "PARSE_ERROR",
            "COMPUTATION_FAILED",
            "LIMIT_EXCEEDED",
            "ABORTED",
            "IO_ERROR",
            "INVALID_SCENE",
            "SCHEMA_VERSION_UNSUPPORTED",
            "PACKAGE_ID_MISMATCH",
            "INVALID_CANVAS_TARGET",
            "UNSUPPORTED_LAYER",
            "RENDER_FAILED"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { FASTGEO_ERROR_CODES } from 'fastgeo/errors';\n\nreturn { codes: Object.values(FASTGEO_ERROR_CODES), count: Object.keys(FASTGEO_ERROR_CODES).length };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ErrorCode, ErrorCode>>."
    },
    {
      "id": "fastgeo-fastgeoerror",
      "groupId": "fastgeo-sdk-errors",
      "name": "FastGeoError",
      "title": "FastGeoError (fastgeo/errors)",
      "kind": "class",
      "subpath": "fastgeo/errors",
      "exportSubpaths": [
        "fastgeo/errors"
      ],
      "importSource": "/errors",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "error",
        "targetObject": "FastGeoError"
      },
      "summary": "Biểu tượng class thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastgeo/errors\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/errors) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/errors",
          "purpose": "Subpath export fastgeo/errors"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "new FastGeoError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
        "returnType": "FastGeoError"
      },
      "outputContract": {
        "kind": "error",
        "typeName": "FastGeoError",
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
            "type": "Readonly<Record<string, unknown>> | undefined"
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
      "exampleCode": "import { FASTGEO_ERROR_CODES, FastGeoError } from 'fastgeo/errors';\n\nconst err = new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, 'createCircle', 'Radius must be positive.');\nreturn { name: err.name, code: err.code, message: err.message };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastGeoError."
    }
  ],
  "fastgeo-sdk-types": [
    {
      "id": "fastgeo-canvasrenderoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "CanvasRenderOptions",
      "title": "CanvasRenderOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/canvas",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "CanvasRenderOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/canvas",
          "purpose": "Subpath export fastgeo/canvas"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CanvasRenderOptions } from 'fastgeo';",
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
      "exampleCode": "import type { CanvasRenderOptions } from 'fastgeo/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-canvasrendersummary",
      "groupId": "fastgeo-sdk-types",
      "name": "CanvasRenderSummary",
      "title": "CanvasRenderSummary (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/canvas",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "CanvasRenderSummary"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/canvas",
          "purpose": "Subpath export fastgeo/canvas"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CanvasRenderSummary } from 'fastgeo';",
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
      "exampleCode": "import type { CanvasRenderSummary } from 'fastgeo/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-canvaslike",
      "groupId": "fastgeo-sdk-types",
      "name": "CanvasLike",
      "title": "CanvasLike (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/canvas",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "CanvasLike"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/canvas",
          "purpose": "Subpath export fastgeo/canvas"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CanvasLike } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CanvasLike",
        "fields": [
          {
            "name": "getContext",
            "type": "(contextId: \"2d\") => Canvas2DContextLike | null"
          },
          {
            "name": "setAttribute",
            "type": "((name: string, value: string) => void) | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CanvasLike } from 'fastgeo/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-canvas2dcontextlike",
      "groupId": "fastgeo-sdk-types",
      "name": "Canvas2DContextLike",
      "title": "Canvas2DContextLike (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/canvas",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Canvas2DContextLike"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/canvas",
          "purpose": "Subpath export fastgeo/canvas"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Canvas2DContextLike } from 'fastgeo';",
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
            "name": "lineCap",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "lineJoin",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "globalAlpha",
            "type": "number | undefined",
            "optional": true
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
            "name": "setTransform",
            "type": "(a: number, b: number, c: number, d: number, e: number, f: number) => void"
          },
          {
            "name": "clearRect",
            "type": "(x: number, y: number, w: number, h: number) => void"
          },
          {
            "name": "beginPath",
            "type": "() => void"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Canvas2DContextLike } from 'fastgeo/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-renderoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "RenderOptions",
      "title": "RenderOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/canvas",
        "fastgeo/svg",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RenderOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/canvas",
          "purpose": "Subpath export fastgeo/canvas"
        },
        {
          "name": "fastgeo/svg",
          "purpose": "Subpath export fastgeo/svg"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RenderOptions } from 'fastgeo';",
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
      "exampleCode": "import type { RenderOptions } from 'fastgeo/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-packageid",
      "groupId": "fastgeo-sdk-types",
      "name": "PackageId",
      "title": "PackageId (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/ir",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "PackageId"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PackageId } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PackageId",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PackageId } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-sceneir",
      "groupId": "fastgeo-sdk-types",
      "name": "SceneIR",
      "title": "SceneIR (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/ir",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SceneIR"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneIR } from 'fastgeo';",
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
            "type": "\"fastgeo\""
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
      "exampleCode": "import type { SceneIR } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-sceneviewport",
      "groupId": "fastgeo-sdk-types",
      "name": "SceneViewport",
      "title": "SceneViewport (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/ir",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SceneViewport"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneViewport } from 'fastgeo';",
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
      "exampleCode": "import type { SceneViewport } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-scenelayer",
      "groupId": "fastgeo-sdk-types",
      "name": "SceneLayer",
      "title": "SceneLayer (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/ir",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SceneLayer"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneLayer } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SceneLayer",
        "fields": [
          {
            "name": "id",
            "type": "string"
          },
          {
            "name": "kind",
            "type": "\"layer\""
          },
          {
            "name": "visible",
            "type": "boolean"
          },
          {
            "name": "primitives",
            "type": "readonly ScenePrimitive[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SceneLayer } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-scenelayerbase",
      "groupId": "fastgeo-sdk-types",
      "name": "SceneLayerBase",
      "title": "SceneLayerBase (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/ir",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SceneLayerBase"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneLayerBase } from 'fastgeo';",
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
      "exampleCode": "import type { SceneLayerBase } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-scenemetadatavalue",
      "groupId": "fastgeo-sdk-types",
      "name": "SceneMetadataValue",
      "title": "SceneMetadataValue (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/ir",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SceneMetadataValue"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneMetadataValue } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SceneMetadataValue",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SceneMetadataValue } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-buildsceneinput",
      "groupId": "fastgeo-sdk-types",
      "name": "BuildSceneInput",
      "title": "BuildSceneInput (fastgeo/ir)",
      "kind": "type",
      "subpath": "fastgeo/ir",
      "exportSubpaths": [
        "fastgeo/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "BuildSceneInput"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { BuildSceneInput } from 'fastgeo/ir';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "BuildSceneInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { BuildSceneInput } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-scenebuilder",
      "groupId": "fastgeo-sdk-types",
      "name": "SceneBuilder",
      "title": "SceneBuilder (fastgeo/ir)",
      "kind": "type",
      "subpath": "fastgeo/ir",
      "exportSubpaths": [
        "fastgeo/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SceneBuilder"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneBuilder } from 'fastgeo/ir';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SceneBuilder",
        "fields": [
          {
            "name": "setViewport",
            "type": "(boundsOrPoints: Bounds | readonly Point2D[], options?: ViewportOptions | undefined) => SceneBuilder"
          },
          {
            "name": "addLayer",
            "type": "(layer: Layer) => SceneBuilder"
          },
          {
            "name": "addLine",
            "type": "(line: Omit<LinePrimitive, \"kind\">) => SceneBuilder"
          },
          {
            "name": "addPolyline",
            "type": "(polyline: Omit<PolylinePrimitive, \"kind\">) => SceneBuilder"
          },
          {
            "name": "addCircle",
            "type": "(circle: Omit<CirclePrimitive, \"kind\">) => SceneBuilder"
          },
          {
            "name": "addRect",
            "type": "(rect: Omit<RectPrimitive, \"kind\">) => SceneBuilder"
          },
          {
            "name": "addText",
            "type": "(text: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
          },
          {
            "name": "addLegend",
            "type": "(items: readonly LegendItem[]) => SceneBuilder"
          },
          {
            "name": "build",
            "type": "() => SceneIR"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SceneBuilder } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-markspec",
      "groupId": "fastgeo-sdk-types",
      "name": "MarkSpec",
      "title": "MarkSpec (fastgeo/ir)",
      "kind": "type",
      "subpath": "fastgeo/ir",
      "exportSubpaths": [
        "fastgeo/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "MarkSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { MarkSpec } from 'fastgeo/ir';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "MarkSpec",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "at",
            "type": "Point2D"
          },
          {
            "name": "radiusPx",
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
      "exampleCode": "import type { MarkSpec } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-labelspec",
      "groupId": "fastgeo-sdk-types",
      "name": "LabelSpec",
      "title": "LabelSpec (fastgeo/ir)",
      "kind": "type",
      "subpath": "fastgeo/ir",
      "exportSubpaths": [
        "fastgeo/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "LabelSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/ir",
          "purpose": "Subpath export fastgeo/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LabelSpec } from 'fastgeo/ir';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LabelSpec",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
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
            "name": "dx",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "dy",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LabelSpec } from 'fastgeo/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-buildlegendoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "BuildLegendOptions",
      "title": "BuildLegendOptions (fastgeo/serialization)",
      "kind": "type",
      "subpath": "fastgeo/serialization",
      "exportSubpaths": [
        "fastgeo/serialization"
      ],
      "importSource": "/serialization",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "BuildLegendOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo/serialization\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo/serialization) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo/serialization",
          "purpose": "Subpath export fastgeo/serialization"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { BuildLegendOptions } from 'fastgeo/serialization';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "BuildLegendOptions",
        "fields": [
          {
            "name": "title",
            "type": "string | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { BuildLegendOptions } from 'fastgeo/serialization';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-svgrenderoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "SvgRenderOptions",
      "title": "SvgRenderOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/svg",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SvgRenderOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/svg",
          "purpose": "Subpath export fastgeo/svg"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SvgRenderOptions } from 'fastgeo';",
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
      "exampleCode": "import type { SvgRenderOptions } from 'fastgeo/svg';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-identifier",
      "groupId": "fastgeo-sdk-types",
      "name": "Identifier",
      "title": "Identifier (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Identifier"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Identifier } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Identifier",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Identifier } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-coreentitykind",
      "groupId": "fastgeo-sdk-types",
      "name": "CoreEntityKind",
      "title": "CoreEntityKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "CoreEntityKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CoreEntityKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CoreEntityKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CoreEntityKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-baseentity",
      "groupId": "fastgeo-sdk-types",
      "name": "BaseEntity",
      "title": "BaseEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "BaseEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { BaseEntity } from 'fastgeo';",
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
      "exampleCode": "import type { BaseEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-payload",
      "groupId": "fastgeo-sdk-types",
      "name": "Payload",
      "title": "Payload (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Payload"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Payload } from 'fastgeo';",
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
      "exampleCode": "import type { Payload } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-mathvalue",
      "groupId": "fastgeo-sdk-types",
      "name": "MathValue",
      "title": "MathValue (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "MathValue"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { MathValue } from 'fastgeo';",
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
      "exampleCode": "import type { MathValue } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-bigrat",
      "groupId": "fastgeo-sdk-types",
      "name": "BigRat",
      "title": "BigRat (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "BigRat"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { BigRat } from 'fastgeo';",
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
      "exampleCode": "import type { BigRat } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-abortsignallike",
      "groupId": "fastgeo-sdk-types",
      "name": "AbortSignalLike",
      "title": "AbortSignalLike (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "AbortSignalLike"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AbortSignalLike } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AbortSignalLike",
        "fields": [
          {
            "name": "aborted",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AbortSignalLike } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-errorcode",
      "groupId": "fastgeo-sdk-types",
      "name": "ErrorCode",
      "title": "ErrorCode (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ErrorCode"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ErrorCode } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ErrorCode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ErrorCode } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-errordetails",
      "groupId": "fastgeo-sdk-types",
      "name": "ErrorDetails",
      "title": "ErrorDetails (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ErrorDetails"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ErrorDetails } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ErrorDetails",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ErrorDetails } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-globalsetupoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "GlobalSetupOptions",
      "title": "GlobalSetupOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "GlobalSetupOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { GlobalSetupOptions } from 'fastgeo';",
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
            "type": "string | undefined",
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
      "exampleCode": "import type { GlobalSetupOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-contextoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "ContextOptions",
      "title": "ContextOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ContextOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ContextOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ContextOptions",
        "fields": [
          {
            "name": "locale",
            "type": "\"vi\" | \"en\" | undefined",
            "optional": true
          },
          {
            "name": "theme",
            "type": "string | undefined",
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
      "exampleCode": "import type { ContextOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-contextsettings",
      "groupId": "fastgeo-sdk-types",
      "name": "ContextSettings",
      "title": "ContextSettings (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ContextSettings"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ContextSettings } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ContextSettings",
        "fields": [
          {
            "name": "locale",
            "type": "\"vi\" | \"en\""
          },
          {
            "name": "theme",
            "type": "string"
          },
          {
            "name": "tolerance",
            "type": "number"
          },
          {
            "name": "seed",
            "type": "number | undefined",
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
      "exampleCode": "import type { ContextSettings } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-scopeoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "ScopeOptions",
      "title": "ScopeOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ScopeOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ScopeOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ScopeOptions",
        "fields": [
          {
            "name": "restoreSetup",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "isolateSeed",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ScopeOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-configureglobalfn",
      "groupId": "fastgeo-sdk-types",
      "name": "ConfigureGlobalFn",
      "title": "ConfigureGlobalFn (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ConfigureGlobalFn"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConfigureGlobalFn } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConfigureGlobalFn",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConfigureGlobalFn } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-contextstore",
      "groupId": "fastgeo-sdk-types",
      "name": "ContextStore",
      "title": "ContextStore (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ContextStore"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ContextStore } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ContextStore",
        "fields": [
          {
            "name": "register",
            "type": "(entity: T) => T"
          },
          {
            "name": "set",
            "type": "(id: string, entity: T) => T"
          },
          {
            "name": "get",
            "type": "(id: string) => T | undefined"
          },
          {
            "name": "has",
            "type": "(id: string) => boolean"
          },
          {
            "name": "delete",
            "type": "(id: string) => boolean"
          },
          {
            "name": "list",
            "type": "() => readonly string[]"
          },
          {
            "name": "clear",
            "type": "() => void"
          },
          {
            "name": "clone",
            "type": "() => ContextStore<T>"
          },
          {
            "name": "configure",
            "type": "(options: ContextOptions) => ContextSettings"
          },
          {
            "name": "getSettings",
            "type": "() => ContextSettings"
          },
          {
            "name": "pushSetup",
            "type": "(options?: ContextOptions | undefined) => ContextSettings"
          },
          {
            "name": "popSetup",
            "type": "() => ContextSettings"
          },
          {
            "name": "withSetup",
            "type": "<R>(options: ContextOptions, fn: (settings: ContextSettings, ctx: ContextStore<T>) => R) => R"
          },
          {
            "name": "getSetupDepth",
            "type": "() => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ContextStore } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-stroke",
      "groupId": "fastgeo-sdk-types",
      "name": "Stroke",
      "title": "Stroke (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Stroke"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Stroke } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Stroke",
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
      "exampleCode": "import type { Stroke } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-themeslot",
      "groupId": "fastgeo-sdk-types",
      "name": "ThemeSlot",
      "title": "ThemeSlot (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ThemeSlot"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ThemeSlot } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ThemeSlot",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ThemeSlot } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-thememeta",
      "groupId": "fastgeo-sdk-types",
      "name": "ThemeMeta",
      "title": "ThemeMeta (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ThemeMeta"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ThemeMeta } from 'fastgeo';",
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
            "type": "\"editorial\" | \"textbook\" | \"technical\" | \"presentation\""
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ThemeMeta } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-themeslots",
      "groupId": "fastgeo-sdk-types",
      "name": "ThemeSlots",
      "title": "ThemeSlots (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ThemeSlots"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ThemeSlots } from 'fastgeo';",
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
      "exampleCode": "import type { ThemeSlots } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-themespec",
      "groupId": "fastgeo-sdk-types",
      "name": "ThemeSpec",
      "title": "ThemeSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ThemeSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ThemeSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ThemeSpec",
        "fields": [
          {
            "name": "id",
            "type": "string"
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
      "exampleCode": "import type { ThemeSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-themeid",
      "groupId": "fastgeo-sdk-types",
      "name": "ThemeId",
      "title": "ThemeId (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ThemeId"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ThemeId } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ThemeId",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ThemeId } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-point2d",
      "groupId": "fastgeo-sdk-types",
      "name": "Point2D",
      "title": "Point2D (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Point2D"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Point2D } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Point2D",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Point2D } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-bounds",
      "groupId": "fastgeo-sdk-types",
      "name": "Bounds",
      "title": "Bounds (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Bounds"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Bounds } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Bounds",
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
      "exampleCode": "import type { Bounds } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-tickset",
      "groupId": "fastgeo-sdk-types",
      "name": "TickSet",
      "title": "TickSet (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TickSet"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TickSet } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TickSet",
        "fields": [
          {
            "name": "step",
            "type": "number"
          },
          {
            "name": "values",
            "type": "readonly number[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TickSet } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-viewportoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "ViewportOptions",
      "title": "ViewportOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ViewportOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ViewportOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ViewportOptions",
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
            "name": "padding",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "xMin",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "xMax",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "yMin",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "yMax",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "grid",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ViewportOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-viewport",
      "groupId": "fastgeo-sdk-types",
      "name": "Viewport",
      "title": "Viewport (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Viewport"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Viewport } from 'fastgeo';",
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
            "type": "number"
          },
          {
            "name": "bounds",
            "type": "Bounds"
          },
          {
            "name": "grid",
            "type": "boolean"
          },
          {
            "name": "xTicks",
            "type": "TickSet"
          },
          {
            "name": "yTicks",
            "type": "TickSet"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Viewport } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-lineprimitive",
      "groupId": "fastgeo-sdk-types",
      "name": "LinePrimitive",
      "title": "LinePrimitive (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "LinePrimitive"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LinePrimitive } from 'fastgeo';",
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
            "name": "id",
            "type": "string | undefined",
            "optional": true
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
      "exampleCode": "import type { LinePrimitive } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-polylineprimitive",
      "groupId": "fastgeo-sdk-types",
      "name": "PolylinePrimitive",
      "title": "PolylinePrimitive (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "PolylinePrimitive"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PolylinePrimitive } from 'fastgeo';",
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
            "name": "id",
            "type": "string | undefined",
            "optional": true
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
      "exampleCode": "import type { PolylinePrimitive } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-circleprimitive",
      "groupId": "fastgeo-sdk-types",
      "name": "CirclePrimitive",
      "title": "CirclePrimitive (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "CirclePrimitive"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CirclePrimitive } from 'fastgeo';",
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
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "center",
            "type": "Point2D"
          },
          {
            "name": "radiusPx",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "radius",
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
            "name": "width",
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
      "exampleCode": "import type { CirclePrimitive } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-rectprimitive",
      "groupId": "fastgeo-sdk-types",
      "name": "RectPrimitive",
      "title": "RectPrimitive (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RectPrimitive"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RectPrimitive } from 'fastgeo';",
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
            "name": "id",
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
            "name": "width",
            "type": "number"
          },
          {
            "name": "height",
            "type": "number"
          },
          {
            "name": "isPixelSpace",
            "type": "boolean | undefined",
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
      "exampleCode": "import type { RectPrimitive } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-textprimitive",
      "groupId": "fastgeo-sdk-types",
      "name": "TextPrimitive",
      "title": "TextPrimitive (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TextPrimitive"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TextPrimitive } from 'fastgeo';",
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
            "name": "id",
            "type": "string | undefined",
            "optional": true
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
            "name": "align",
            "type": "\"start\" | \"middle\" | \"end\" | undefined",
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
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TextPrimitive } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-sceneprimitive",
      "groupId": "fastgeo-sdk-types",
      "name": "ScenePrimitive",
      "title": "ScenePrimitive (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ScenePrimitive"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ScenePrimitive } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ScenePrimitive",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ScenePrimitive } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-layer",
      "groupId": "fastgeo-sdk-types",
      "name": "Layer",
      "title": "Layer (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Layer"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Layer } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Layer",
        "fields": [
          {
            "name": "kind",
            "type": "\"layer\""
          },
          {
            "name": "id",
            "type": "string"
          },
          {
            "name": "primitives",
            "type": "readonly ScenePrimitive[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Layer } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-legenditem",
      "groupId": "fastgeo-sdk-types",
      "name": "LegendItem",
      "title": "LegendItem (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "LegendItem"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LegendItem } from 'fastgeo';",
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
      "exampleCode": "import type { LegendItem } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-sceneoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "SceneOptions",
      "title": "SceneOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SceneOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SceneOptions",
        "fields": [
          {
            "name": "theme",
            "type": "string | ThemeSpec | undefined",
            "optional": true
          },
          {
            "name": "title",
            "type": "string | undefined",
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
            "name": "bounds",
            "type": "Bounds | undefined",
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
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SceneOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-hittestresult",
      "groupId": "fastgeo-sdk-types",
      "name": "HitTestResult",
      "title": "HitTestResult (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "HitTestResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { HitTestResult } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "HitTestResult",
        "fields": [
          {
            "name": "hit",
            "type": "boolean"
          },
          {
            "name": "layerId",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "targetId",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "primitiveKind",
            "type": "\"line\" | \"circle\" | \"text\" | \"polyline\" | \"rect\" | undefined",
            "optional": true
          },
          {
            "name": "distance",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { HitTestResult } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-latexlabel",
      "groupId": "fastgeo-sdk-types",
      "name": "LatexLabel",
      "title": "LatexLabel (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "LatexLabel"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LatexLabel } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LatexLabel",
        "fields": [
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "layerId",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "text",
            "type": "string"
          },
          {
            "name": "pixel",
            "type": "Point2D"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LatexLabel } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-table",
      "groupId": "fastgeo-sdk-types",
      "name": "Table",
      "title": "Table (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Table"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Table } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Table",
        "fields": [
          {
            "name": "kind",
            "type": "\"table\""
          },
          {
            "name": "headers",
            "type": "readonly string[]"
          },
          {
            "name": "rows",
            "type": "readonly (readonly (string | number | boolean | null)[])[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Table } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-tableoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "TableOptions",
      "title": "TableOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TableOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TableOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TableOptions",
        "fields": [
          {
            "name": "columns",
            "type": "readonly string[] | undefined",
            "optional": true
          },
          {
            "name": "headers",
            "type": "readonly string[] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TableOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-delimitedoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "DelimitedOptions",
      "title": "DelimitedOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "DelimitedOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { DelimitedOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DelimitedOptions",
        "fields": [
          {
            "name": "delimiter",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "includeHeader",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DelimitedOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-geoentitykind",
      "groupId": "fastgeo-sdk-types",
      "name": "GeoEntityKind",
      "title": "GeoEntityKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "GeoEntityKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { GeoEntityKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "GeoEntityKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { GeoEntityKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-point3d",
      "groupId": "fastgeo-sdk-types",
      "name": "Point3D",
      "title": "Point3D (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Point3D"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Point3D } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Point3D",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Point3D } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-pointentity",
      "groupId": "fastgeo-sdk-types",
      "name": "PointEntity",
      "title": "PointEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "PointEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PointEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PointEntity",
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
            "name": "z",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "coords",
            "type": "Point2D | Point3D"
          },
          {
            "name": "kind",
            "type": "\"point\""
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
      "exampleCode": "import type { PointEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-lineentity",
      "groupId": "fastgeo-sdk-types",
      "name": "LineEntity",
      "title": "LineEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "LineEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LineEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineEntity",
        "fields": [
          {
            "name": "p1",
            "type": "PointEntity"
          },
          {
            "name": "p2",
            "type": "PointEntity"
          },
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
            "name": "direction",
            "type": "Point3D | undefined",
            "optional": true
          },
          {
            "name": "is3D",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "segment",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "kind",
            "type": "\"line\""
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
      "exampleCode": "import type { LineEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-circleentity",
      "groupId": "fastgeo-sdk-types",
      "name": "CircleEntity",
      "title": "CircleEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "CircleEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CircleEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CircleEntity",
        "fields": [
          {
            "name": "center",
            "type": "PointEntity"
          },
          {
            "name": "radius",
            "type": "number"
          },
          {
            "name": "normal",
            "type": "Point3D | undefined",
            "optional": true
          },
          {
            "name": "is3D",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "kind",
            "type": "\"circle\""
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
      "exampleCode": "import type { CircleEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-arcentity",
      "groupId": "fastgeo-sdk-types",
      "name": "ArcEntity",
      "title": "ArcEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ArcEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ArcEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ArcEntity",
        "fields": [
          {
            "name": "center",
            "type": "PointEntity"
          },
          {
            "name": "radius",
            "type": "number"
          },
          {
            "name": "startAngle",
            "type": "number"
          },
          {
            "name": "endAngle",
            "type": "number"
          },
          {
            "name": "anticlockwise",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "kind",
            "type": "\"arc\""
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
      "exampleCode": "import type { ArcEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-sectorkind",
      "groupId": "fastgeo-sdk-types",
      "name": "SectorKind",
      "title": "SectorKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SectorKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SectorKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SectorKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SectorKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-sectorentity",
      "groupId": "fastgeo-sdk-types",
      "name": "SectorEntity",
      "title": "SectorEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SectorEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SectorEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SectorEntity",
        "fields": [
          {
            "name": "center",
            "type": "PointEntity"
          },
          {
            "name": "radius",
            "type": "number"
          },
          {
            "name": "startAngle",
            "type": "number"
          },
          {
            "name": "endAngle",
            "type": "number"
          },
          {
            "name": "anticlockwise",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "sectorType",
            "type": "SectorKind | undefined",
            "optional": true
          },
          {
            "name": "innerRadius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "kind",
            "type": "\"sector\""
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
      "exampleCode": "import type { SectorEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-triangleentity",
      "groupId": "fastgeo-sdk-types",
      "name": "TriangleEntity",
      "title": "TriangleEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TriangleEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TriangleEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TriangleEntity",
        "fields": [
          {
            "name": "vertices",
            "type": "readonly [PointEntity, PointEntity, PointEntity]"
          },
          {
            "name": "kind",
            "type": "\"triangle\""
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
      "exampleCode": "import type { TriangleEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-vectorentity",
      "groupId": "fastgeo-sdk-types",
      "name": "VectorEntity",
      "title": "VectorEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "VectorEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { VectorEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VectorEntity",
        "fields": [
          {
            "name": "dx",
            "type": "number"
          },
          {
            "name": "dy",
            "type": "number"
          },
          {
            "name": "dz",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "origin",
            "type": "PointEntity | undefined",
            "optional": true
          },
          {
            "name": "kind",
            "type": "\"vector\""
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
      "exampleCode": "import type { VectorEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-conictype",
      "groupId": "fastgeo-sdk-types",
      "name": "ConicType",
      "title": "ConicType (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ConicType"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConicType } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConicType",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConicType } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-conicentity",
      "groupId": "fastgeo-sdk-types",
      "name": "ConicEntity",
      "title": "ConicEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ConicEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConicEntity } from 'fastgeo';",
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
            "name": "center",
            "type": "PointEntity"
          },
          {
            "name": "semiMajor",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "semiMinor",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "focalLength",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "rotation",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "coefficients",
            "type": "readonly [number, number, number, number, number, number] | undefined",
            "optional": true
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
      "exampleCode": "import type { ConicEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-planeentity",
      "groupId": "fastgeo-sdk-types",
      "name": "PlaneEntity",
      "title": "PlaneEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "PlaneEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PlaneEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PlaneEntity",
        "fields": [
          {
            "name": "normal",
            "type": "Point3D"
          },
          {
            "name": "d",
            "type": "number"
          },
          {
            "name": "point",
            "type": "PointEntity"
          },
          {
            "name": "kind",
            "type": "\"plane\""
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
      "exampleCode": "import type { PlaneEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-sphereentity",
      "groupId": "fastgeo-sdk-types",
      "name": "SphereEntity",
      "title": "SphereEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SphereEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SphereEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SphereEntity",
        "fields": [
          {
            "name": "center",
            "type": "PointEntity"
          },
          {
            "name": "radius",
            "type": "number"
          },
          {
            "name": "kind",
            "type": "\"sphere\""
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
      "exampleCode": "import type { SphereEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-geoentity",
      "groupId": "fastgeo-sdk-types",
      "name": "GeoEntity",
      "title": "GeoEntity (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "GeoEntity"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { GeoEntity } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "GeoEntity",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { GeoEntity } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-trianglecenterkind",
      "groupId": "fastgeo-sdk-types",
      "name": "TriangleCenterKind",
      "title": "TriangleCenterKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TriangleCenterKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TriangleCenterKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TriangleCenterKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TriangleCenterKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-specialcirclekind",
      "groupId": "fastgeo-sdk-types",
      "name": "SpecialCircleKind",
      "title": "SpecialCircleKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SpecialCircleKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SpecialCircleKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SpecialCircleKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SpecialCircleKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-tangentcircleproblemkind",
      "groupId": "fastgeo-sdk-types",
      "name": "TangentCircleProblemKind",
      "title": "TangentCircleProblemKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TangentCircleProblemKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TangentCircleProblemKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TangentCircleProblemKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TangentCircleProblemKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-apolloniuscontactmode",
      "groupId": "fastgeo-sdk-types",
      "name": "ApolloniusContactMode",
      "title": "ApolloniusContactMode (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ApolloniusContactMode"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ApolloniusContactMode } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ApolloniusContactMode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ApolloniusContactMode } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-trianglevertexkind",
      "groupId": "fastgeo-sdk-types",
      "name": "TriangleVertexKind",
      "title": "TriangleVertexKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TriangleVertexKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TriangleVertexKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TriangleVertexKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TriangleVertexKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-trianglesidekind",
      "groupId": "fastgeo-sdk-types",
      "name": "TriangleSideKind",
      "title": "TriangleSideKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TriangleSideKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TriangleSideKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TriangleSideKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TriangleSideKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-touchpointcirclekind",
      "groupId": "fastgeo-sdk-types",
      "name": "TouchpointCircleKind",
      "title": "TouchpointCircleKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TouchpointCircleKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TouchpointCircleKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TouchpointCircleKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TouchpointCircleKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-theoremlinekind",
      "groupId": "fastgeo-sdk-types",
      "name": "TheoremLineKind",
      "title": "TheoremLineKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TheoremLineKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TheoremLineKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TheoremLineKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TheoremLineKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-bitangentbranch",
      "groupId": "fastgeo-sdk-types",
      "name": "BitangentBranch",
      "title": "BitangentBranch (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "BitangentBranch"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { BitangentBranch } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "BitangentBranch",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { BitangentBranch } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-conjugatekind",
      "groupId": "fastgeo-sdk-types",
      "name": "ConjugateKind",
      "title": "ConjugateKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ConjugateKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ConjugateKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConjugateKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConjugateKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-randompointmode",
      "groupId": "fastgeo-sdk-types",
      "name": "RandomPointMode",
      "title": "RandomPointMode (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RandomPointMode"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RandomPointMode } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RandomPointMode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RandomPointMode } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-randompointsspec",
      "groupId": "fastgeo-sdk-types",
      "name": "RandomPointsSpec",
      "title": "RandomPointsSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RandomPointsSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RandomPointsSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RandomPointsSpec",
        "fields": [
          {
            "name": "mode",
            "type": "RandomPointMode | undefined",
            "optional": true
          },
          {
            "name": "on",
            "type": "GeoEntity | undefined",
            "optional": true
          },
          {
            "name": "in",
            "type": "GeoEntity | { readonly rangeX: readonly [number, number]; readonly rangeY: readonly [number, number]; readonly rangeZ?: readonly [number, number] | undefined; } | undefined",
            "optional": true
          },
          {
            "name": "segment",
            "type": "LineEntity | readonly [PointEntity | Point2D | Point3D, PointEntity | Point2D | Point3D] | undefined",
            "optional": true
          },
          {
            "name": "line",
            "type": "LineEntity | undefined",
            "optional": true
          },
          {
            "name": "circle",
            "type": "CircleEntity | undefined",
            "optional": true
          },
          {
            "name": "triangle",
            "type": "TriangleEntity | undefined",
            "optional": true
          },
          {
            "name": "arc",
            "type": "ArcEntity | undefined",
            "optional": true
          },
          {
            "name": "conic",
            "type": "ConicEntity | undefined",
            "optional": true
          },
          {
            "name": "sphere",
            "type": "SphereEntity | undefined",
            "optional": true
          },
          {
            "name": "rangeX",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "rangeY",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "rangeZ",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "tRange",
            "type": "readonly [number, number] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RandomPointsSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-similaritycenterkind",
      "groupId": "fastgeo-sdk-types",
      "name": "SimilarityCenterKind",
      "title": "SimilarityCenterKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SimilarityCenterKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SimilarityCenterKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SimilarityCenterKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SimilarityCenterKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-rotateaxisspec",
      "groupId": "fastgeo-sdk-types",
      "name": "RotateAxisSpec",
      "title": "RotateAxisSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RotateAxisSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RotateAxisSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RotateAxisSpec",
        "fields": [
          {
            "name": "point",
            "type": "PointEntity | Point2D | Point3D"
          },
          {
            "name": "direction",
            "type": "Point3D | VectorEntity"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RotateAxisSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-rotateoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "RotateOptions",
      "title": "RotateOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RotateOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RotateOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RotateOptions",
        "fields": [
          {
            "name": "center",
            "type": "PointEntity | Point2D | Point3D | undefined",
            "optional": true
          },
          {
            "name": "axis",
            "type": "Point3D | LineEntity | VectorEntity | RotateAxisSpec | undefined",
            "optional": true
          },
          {
            "name": "unit",
            "type": "AngleUnit | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RotateOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-inversionspec",
      "groupId": "fastgeo-sdk-types",
      "name": "InversionSpec",
      "title": "InversionSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "InversionSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { InversionSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InversionSpec",
        "fields": [
          {
            "name": "center",
            "type": "PointEntity | Point2D | Point3D"
          },
          {
            "name": "radius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "power",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InversionSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-coordinatesystemkind",
      "groupId": "fastgeo-sdk-types",
      "name": "CoordinateSystemKind",
      "title": "CoordinateSystemKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "CoordinateSystemKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CoordinateSystemKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CoordinateSystemKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CoordinateSystemKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-relationkind",
      "groupId": "fastgeo-sdk-types",
      "name": "RelationKind",
      "title": "RelationKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RelationKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RelationKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RelationKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RelationKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-insideoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "InsideOptions",
      "title": "InsideOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "InsideOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { InsideOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InsideOptions",
        "fields": [
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "strict",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InsideOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-checkvalueoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "CheckValueOptions",
      "title": "CheckValueOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "CheckValueOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CheckValueOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CheckValueOptions",
        "fields": [
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "relative",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CheckValueOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-assertrelationoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "AssertRelationOptions",
      "title": "AssertRelationOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "AssertRelationOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AssertRelationOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AssertRelationOptions",
        "fields": [
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "strict",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "external",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "relative",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "unit",
            "type": "AngleUnit | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AssertRelationOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-assertresult",
      "groupId": "fastgeo-sdk-types",
      "name": "AssertResult",
      "title": "AssertResult (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "AssertResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AssertResult } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AssertResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"assert-result\""
          },
          {
            "name": "relation",
            "type": "string"
          },
          {
            "name": "passed",
            "type": "boolean"
          },
          {
            "name": "residual",
            "type": "number"
          },
          {
            "name": "tolerance",
            "type": "number"
          },
          {
            "name": "message",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AssertResult } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-projector3doptions",
      "groupId": "fastgeo-sdk-types",
      "name": "Projector3DOptions",
      "title": "Projector3DOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Projector3DOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Projector3DOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Projector3DOptions",
        "fields": [
          {
            "name": "yaw",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "pitch",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "zoom",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "distance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "perspective",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "center",
            "type": "Point3D | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Projector3DOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-projector3d",
      "groupId": "fastgeo-sdk-types",
      "name": "Projector3D",
      "title": "Projector3D (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "Projector3D"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Projector3D } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Projector3D",
        "fields": [
          {
            "name": "kind",
            "type": "\"projector-3d\""
          },
          {
            "name": "yaw",
            "type": "number"
          },
          {
            "name": "pitch",
            "type": "number"
          },
          {
            "name": "zoom",
            "type": "number"
          },
          {
            "name": "distance",
            "type": "number"
          },
          {
            "name": "perspective",
            "type": "boolean"
          },
          {
            "name": "center",
            "type": "Point3D"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Projector3D } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-legendspec",
      "groupId": "fastgeo-sdk-types",
      "name": "LegendSpec",
      "title": "LegendSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "LegendSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LegendSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LegendSpec",
        "fields": [
          {
            "name": "kind",
            "type": "\"legend\""
          },
          {
            "name": "title",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "items",
            "type": "readonly LegendItem[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LegendSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-trianglelengthkind",
      "groupId": "fastgeo-sdk-types",
      "name": "TriangleLengthKind",
      "title": "TriangleLengthKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TriangleLengthKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TriangleLengthKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TriangleLengthKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TriangleLengthKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-specialquadrilateralkind",
      "groupId": "fastgeo-sdk-types",
      "name": "SpecialQuadrilateralKind",
      "title": "SpecialQuadrilateralKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SpecialQuadrilateralKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SpecialQuadrilateralKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SpecialQuadrilateralKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SpecialQuadrilateralKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-trigratiosresult",
      "groupId": "fastgeo-sdk-types",
      "name": "TrigRatiosResult",
      "title": "TrigRatiosResult (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "TrigRatiosResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { TrigRatiosResult } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TrigRatiosResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"trig-ratios\""
          },
          {
            "name": "angle",
            "type": "MathValue"
          },
          {
            "name": "sin",
            "type": "MathValue"
          },
          {
            "name": "cos",
            "type": "MathValue"
          },
          {
            "name": "tan",
            "type": "MathValue"
          },
          {
            "name": "cot",
            "type": "MathValue"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TrigRatiosResult } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-righttriangleinput",
      "groupId": "fastgeo-sdk-types",
      "name": "RightTriangleInput",
      "title": "RightTriangleInput (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RightTriangleInput"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RightTriangleInput } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RightTriangleInput",
        "fields": [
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
            "name": "c",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "h",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "bPrime",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "cPrime",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "angleB",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "angleC",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "triangle",
            "type": "TriangleEntity | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RightTriangleInput } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-righttrianglemetrics",
      "groupId": "fastgeo-sdk-types",
      "name": "RightTriangleMetrics",
      "title": "RightTriangleMetrics (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RightTriangleMetrics"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RightTriangleMetrics } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RightTriangleMetrics",
        "fields": [
          {
            "name": "kind",
            "type": "\"right-triangle-metrics\""
          },
          {
            "name": "a",
            "type": "MathValue"
          },
          {
            "name": "b",
            "type": "MathValue"
          },
          {
            "name": "c",
            "type": "MathValue"
          },
          {
            "name": "h",
            "type": "MathValue"
          },
          {
            "name": "bPrime",
            "type": "MathValue"
          },
          {
            "name": "cPrime",
            "type": "MathValue"
          },
          {
            "name": "angleB",
            "type": "MathValue"
          },
          {
            "name": "angleC",
            "type": "MathValue"
          },
          {
            "name": "area",
            "type": "MathValue"
          },
          {
            "name": "perimeter",
            "type": "MathValue"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RightTriangleMetrics } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-regularpolygonspec",
      "groupId": "fastgeo-sdk-types",
      "name": "RegularPolygonSpec",
      "title": "RegularPolygonSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RegularPolygonSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RegularPolygonSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RegularPolygonSpec",
        "fields": [
          {
            "name": "side",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "circumradius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "inradius",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RegularPolygonSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-regularpolygonmetrics",
      "groupId": "fastgeo-sdk-types",
      "name": "RegularPolygonMetrics",
      "title": "RegularPolygonMetrics (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RegularPolygonMetrics"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RegularPolygonMetrics } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RegularPolygonMetrics",
        "fields": [
          {
            "name": "kind",
            "type": "\"regular-polygon-metrics\""
          },
          {
            "name": "sides",
            "type": "number"
          },
          {
            "name": "sideLength",
            "type": "MathValue"
          },
          {
            "name": "circumradius",
            "type": "MathValue"
          },
          {
            "name": "inradius",
            "type": "MathValue"
          },
          {
            "name": "perimeter",
            "type": "MathValue"
          },
          {
            "name": "area",
            "type": "MathValue"
          },
          {
            "name": "interiorAngle",
            "type": "MathValue"
          },
          {
            "name": "exteriorAngle",
            "type": "MathValue"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RegularPolygonMetrics } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-specialquadrilateralspec",
      "groupId": "fastgeo-sdk-types",
      "name": "SpecialQuadrilateralSpec",
      "title": "SpecialQuadrilateralSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SpecialQuadrilateralSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SpecialQuadrilateralSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SpecialQuadrilateralSpec",
        "fields": [
          {
            "name": "side",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "diagonal",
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
            "name": "length",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "base",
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
            "name": "angle",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "d1",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "d2",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "base1",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "base2",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "leg1",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SpecialQuadrilateralSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-quadrilateralmetrics",
      "groupId": "fastgeo-sdk-types",
      "name": "QuadrilateralMetrics",
      "title": "QuadrilateralMetrics (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "QuadrilateralMetrics"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { QuadrilateralMetrics } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "QuadrilateralMetrics",
        "fields": [
          {
            "name": "kind",
            "type": "\"quadrilateral-metrics\""
          },
          {
            "name": "shape",
            "type": "SpecialQuadrilateralKind"
          },
          {
            "name": "area",
            "type": "MathValue"
          },
          {
            "name": "perimeter",
            "type": "MathValue"
          },
          {
            "name": "diagonal",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "side",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "height",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "midsegment",
            "type": "MathValue | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { QuadrilateralMetrics } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-vectorinput",
      "groupId": "fastgeo-sdk-types",
      "name": "VectorInput",
      "title": "VectorInput (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "VectorInput"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { VectorInput } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VectorInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { VectorInput } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-solidkind",
      "groupId": "fastgeo-sdk-types",
      "name": "SolidKind",
      "title": "SolidKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SolidKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SolidKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolidKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SolidKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-solidspec",
      "groupId": "fastgeo-sdk-types",
      "name": "SolidSpec",
      "title": "SolidSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SolidSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SolidSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolidSpec",
        "fields": [
          {
            "name": "radius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "diameter",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "radius1",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "radius2",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "r1",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "r2",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "height",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "slantHeight",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "apexAngle",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "halfAngle",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "side",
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
            "name": "c",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SolidSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-solidmetrics",
      "groupId": "fastgeo-sdk-types",
      "name": "SolidMetrics",
      "title": "SolidMetrics (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SolidMetrics"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SolidMetrics } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolidMetrics",
        "fields": [
          {
            "name": "kind",
            "type": "\"solid-metrics\""
          },
          {
            "name": "shape",
            "type": "SolidKind"
          },
          {
            "name": "volume",
            "type": "MathValue"
          },
          {
            "name": "totalArea",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "lateralArea",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "baseArea",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "topArea",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "height",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "slantHeight",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "radius",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "radius2",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "diagonal",
            "type": "MathValue | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SolidMetrics } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-distanceextremaresult",
      "groupId": "fastgeo-sdk-types",
      "name": "DistanceExtremaResult",
      "title": "DistanceExtremaResult (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "DistanceExtremaResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { DistanceExtremaResult } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DistanceExtremaResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"distance-extrema\""
          },
          {
            "name": "minDistance",
            "type": "MathValue"
          },
          {
            "name": "closestPoint",
            "type": "PointEntity"
          },
          {
            "name": "maxDistance",
            "type": "MathValue | undefined",
            "optional": true
          },
          {
            "name": "farthestPoint",
            "type": "PointEntity | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DistanceExtremaResult } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-lineplaneextremaobjective",
      "groupId": "fastgeo-sdk-types",
      "name": "LinePlaneExtremaObjective",
      "title": "LinePlaneExtremaObjective (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "LinePlaneExtremaObjective"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LinePlaneExtremaObjective } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinePlaneExtremaObjective",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinePlaneExtremaObjective } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-lineplaneextremaoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "LinePlaneExtremaOptions",
      "title": "LinePlaneExtremaOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "LinePlaneExtremaOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LinePlaneExtremaOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinePlaneExtremaOptions",
        "fields": [
          {
            "name": "objective",
            "type": "LinePlaneExtremaObjective | undefined",
            "optional": true
          },
          {
            "name": "weights",
            "type": "readonly number[] | undefined",
            "optional": true
          },
          {
            "name": "id",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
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
      "exampleCode": "import type { LinePlaneExtremaOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-lineplaneextremaresult",
      "groupId": "fastgeo-sdk-types",
      "name": "LinePlaneExtremaResult",
      "title": "LinePlaneExtremaResult (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "LinePlaneExtremaResult"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { LinePlaneExtremaResult } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinePlaneExtremaResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"line-plane-extrema\""
          },
          {
            "name": "objective",
            "type": "LinePlaneExtremaObjective"
          },
          {
            "name": "mode",
            "type": "\"min\" | \"max\""
          },
          {
            "name": "value",
            "type": "MathValue"
          },
          {
            "name": "point",
            "type": "PointEntity"
          },
          {
            "name": "weights",
            "type": "readonly number[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinePlaneExtremaResult } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-optimizeoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "OptimizeOptions",
      "title": "OptimizeOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "OptimizeOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { OptimizeOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "OptimizeOptions",
        "fields": [
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "maxIterations",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          },
          {
            "name": "mode",
            "type": "\"min\" | \"max\" | undefined",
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
      "exampleCode": "import type { OptimizeOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-intersectiondomain",
      "groupId": "fastgeo-sdk-types",
      "name": "IntersectionDomain",
      "title": "IntersectionDomain (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "IntersectionDomain"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { IntersectionDomain } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntersectionDomain",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntersectionDomain } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-intersectionselector",
      "groupId": "fastgeo-sdk-types",
      "name": "IntersectionSelector",
      "title": "IntersectionSelector (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "IntersectionSelector"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { IntersectionSelector } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntersectionSelector",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntersectionSelector } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-angleunit",
      "groupId": "fastgeo-sdk-types",
      "name": "AngleUnit",
      "title": "AngleUnit (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "AngleUnit"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AngleUnit } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AngleUnit",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AngleUnit } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-computeangleoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "ComputeAngleOptions",
      "title": "ComputeAngleOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ComputeAngleOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ComputeAngleOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeAngleOptions",
        "fields": [
          {
            "name": "unit",
            "type": "AngleUnit | undefined",
            "optional": true
          },
          {
            "name": "signed",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "directed",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "normal",
            "type": "VectorInput | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeAngleOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-areaoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "AreaOptions",
      "title": "AreaOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "AreaOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { AreaOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AreaOptions",
        "fields": [
          {
            "name": "signed",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "normal",
            "type": "VectorInput | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AreaOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-segmentratiomode",
      "groupId": "fastgeo-sdk-types",
      "name": "SegmentRatioMode",
      "title": "SegmentRatioMode (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SegmentRatioMode"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SegmentRatioMode } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SegmentRatioMode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SegmentRatioMode } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-segmentratiooptions",
      "groupId": "fastgeo-sdk-types",
      "name": "SegmentRatioOptions",
      "title": "SegmentRatioOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "SegmentRatioOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SegmentRatioOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SegmentRatioOptions",
        "fields": [
          {
            "name": "mode",
            "type": "SegmentRatioMode | undefined",
            "optional": true
          },
          {
            "name": "signed",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "tolerance",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SegmentRatioOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-valueformatkind",
      "groupId": "fastgeo-sdk-types",
      "name": "ValueFormatKind",
      "title": "ValueFormatKind (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ValueFormatKind"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ValueFormatKind } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ValueFormatKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ValueFormatKind } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-getvalueoptions",
      "groupId": "fastgeo-sdk-types",
      "name": "GetValueOptions",
      "title": "GetValueOptions (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "GetValueOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { GetValueOptions } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "GetValueOptions",
        "fields": [
          {
            "name": "strict",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "unit",
            "type": "AngleUnit | undefined",
            "optional": true
          },
          {
            "name": "format",
            "type": "ValueFormatKind | undefined",
            "optional": true
          },
          {
            "name": "precision",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "parenthesized",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "maxDenominator",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { GetValueOptions } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-exprscopevalue",
      "groupId": "fastgeo-sdk-types",
      "name": "ExprScopeValue",
      "title": "ExprScopeValue (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "ExprScopeValue"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { ExprScopeValue } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExprScopeValue",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExprScopeValue } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-geosolvespec",
      "groupId": "fastgeo-sdk-types",
      "name": "GeoSolveSpec",
      "title": "GeoSolveSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "GeoSolveSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { GeoSolveSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "GeoSolveSpec",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { GeoSolveSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-realizetrianglespec",
      "groupId": "fastgeo-sdk-types",
      "name": "RealizeTriangleSpec",
      "title": "RealizeTriangleSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RealizeTriangleSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RealizeTriangleSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RealizeTriangleSpec",
        "fields": [
          {
            "name": "kind",
            "type": "\"triangle\" | undefined",
            "optional": true
          },
          {
            "name": "id",
            "type": "string"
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
            "name": "c",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "sides",
            "type": "readonly [number, number, number] | undefined",
            "optional": true
          },
          {
            "name": "angleA",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "angleB",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "angleC",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "equilateral",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "unit",
            "type": "AngleUnit | undefined",
            "optional": true
          },
          {
            "name": "anchor",
            "type": "PointEntity | Point2D | Point3D | undefined",
            "optional": true
          },
          {
            "name": "rotation",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "orientation",
            "type": "\"ccw\" | \"cw\" | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RealizeTriangleSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-realizecirclespec",
      "groupId": "fastgeo-sdk-types",
      "name": "RealizeCircleSpec",
      "title": "RealizeCircleSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RealizeCircleSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RealizeCircleSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RealizeCircleSpec",
        "fields": [
          {
            "name": "kind",
            "type": "\"circle\""
          },
          {
            "name": "id",
            "type": "string"
          },
          {
            "name": "center",
            "type": "PointEntity | Point2D | Point3D | undefined",
            "optional": true
          },
          {
            "name": "radius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "diameter",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "area",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "circumference",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "normal",
            "type": "Point3D | undefined",
            "optional": true
          },
          {
            "name": "register",
            "type": "boolean | undefined",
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
      "exampleCode": "import type { RealizeCircleSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-realizespherespec",
      "groupId": "fastgeo-sdk-types",
      "name": "RealizeSphereSpec",
      "title": "RealizeSphereSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RealizeSphereSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RealizeSphereSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RealizeSphereSpec",
        "fields": [
          {
            "name": "kind",
            "type": "\"sphere\""
          },
          {
            "name": "id",
            "type": "string"
          },
          {
            "name": "center",
            "type": "PointEntity | Point2D | Point3D | undefined",
            "optional": true
          },
          {
            "name": "radius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "diameter",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "surfaceArea",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "volume",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "register",
            "type": "boolean | undefined",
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
      "exampleCode": "import type { RealizeSphereSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-realizeregularpolygonspec",
      "groupId": "fastgeo-sdk-types",
      "name": "RealizeRegularPolygonSpec",
      "title": "RealizeRegularPolygonSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RealizeRegularPolygonSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RealizeRegularPolygonSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RealizeRegularPolygonSpec",
        "fields": [
          {
            "name": "kind",
            "type": "\"regular-polygon\""
          },
          {
            "name": "idPrefix",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "sides",
            "type": "number"
          },
          {
            "name": "sideLength",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "circumradius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "radius",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "apothem",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "area",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "center",
            "type": "PointEntity | Point2D | Point3D | undefined",
            "optional": true
          },
          {
            "name": "rotation",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "unit",
            "type": "AngleUnit | undefined",
            "optional": true
          },
          {
            "name": "register",
            "type": "boolean | undefined",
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
      "exampleCode": "import type { RealizeRegularPolygonSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-realizepointspec",
      "groupId": "fastgeo-sdk-types",
      "name": "RealizePointSpec",
      "title": "RealizePointSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RealizePointSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RealizePointSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RealizePointSpec",
        "fields": [
          {
            "name": "kind",
            "type": "\"point\""
          },
          {
            "name": "id",
            "type": "string"
          },
          {
            "name": "point",
            "type": "PointEntity | Point2D | Point3D | undefined",
            "optional": true
          },
          {
            "name": "random",
            "type": "RandomPointsSpec | undefined",
            "optional": true
          },
          {
            "name": "register",
            "type": "boolean | undefined",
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
      "exampleCode": "import type { RealizePointSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastgeo-realizespec",
      "groupId": "fastgeo-sdk-types",
      "name": "RealizeSpec",
      "title": "RealizeSpec (fastgeo)",
      "kind": "type",
      "subpath": "fastgeo",
      "exportSubpaths": [
        "fastgeo",
        "fastgeo/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "geo",
        "intent": "type",
        "targetObject": "RealizeSpec"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgeo\".",
      "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
      "modules": [
        {
          "name": "fastgeo",
          "purpose": "Subpath export fastgeo"
        },
        {
          "name": "fastgeo/types",
          "purpose": "Subpath export fastgeo/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RealizeSpec } from 'fastgeo';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RealizeSpec",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RealizeSpec } from 'fastgeo/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    }
  ],
  "fastgeo-internal-modules": [
    {
      "id": "fastgeo-internal-math-index-ts",
      "groupId": "fastgeo-internal-modules",
      "name": "internal/math/index.ts",
      "title": "Module nội bộ math/index.ts",
      "kind": "const",
      "subpath": "src/internal",
      "summary": "Module nội bộ tại src/internal/math/index.ts (không thuộc public exports).",
      "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgeo.",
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
      "id": "fastgeo-internal-scene-viewport-ts",
      "groupId": "fastgeo-internal-modules",
      "name": "internal/scene-viewport.ts",
      "title": "Module nội bộ scene-viewport.ts",
      "kind": "const",
      "subpath": "src/internal",
      "summary": "Module nội bộ tại src/internal/scene-viewport.ts (không thuộc public exports).",
      "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgeo.",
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
      "id": "fastgeo-internal-utils-freeze-ts",
      "groupId": "fastgeo-internal-modules",
      "name": "internal/utils/freeze.ts",
      "title": "Module nội bộ utils/freeze.ts",
      "kind": "const",
      "subpath": "src/internal",
      "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
      "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgeo.",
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
      "id": "fastgeo-internal-validation-index-ts",
      "groupId": "fastgeo-internal-modules",
      "name": "internal/validation/index.ts",
      "title": "Module nội bộ validation/index.ts",
      "kind": "const",
      "subpath": "src/internal",
      "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
      "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgeo.",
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
