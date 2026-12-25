// Sinh tự động bởi scripts/sync-js-libraries.mjs — không sửa tay.
import type { JsApiItem } from '../../types/atlas';

export const items: Record<string, JsApiItem[]> = {
  "fastcalc-graphics-tables-io": [
    {
      "id": "fastcalc-decodejson",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "decodeJson",
      "title": "decodeJson (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/serialization"
      ],
      "importSource": "/serialization",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "format",
        "targetObject": "Json"
      },
      "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/serialization",
          "purpose": "Subpath export fastcalc/serialization"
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
      "exampleCode": "import { encodeJson, decodeJson } from 'fastcalc/serialization';\n\nconst encoded = encodeJson({ label: 'exact', count: String(123n), limit: Infinity });\nconst decoded = decodeJson(encoded);\nreturn { label: decoded.label, count: String(decoded.count), isInfinite: decoded.limit === Infinity };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<T>."
    },
    {
      "id": "fastcalc-exporttable",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "exportTable",
      "title": "exportTable (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/serialization"
      ],
      "importSource": "/serialization",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "format",
        "targetObject": "exportTable"
      },
      "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/serialization",
          "purpose": "Subpath export fastcalc/serialization"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "exportTable(records: readonly Record<string, string | number | boolean | null>[], options?: TableOptions): Table",
        "parameters": [
          {
            "name": "records",
            "type": "readonly Record<string, string | number | boolean | null>[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "TableOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "Table"
      },
      "outputContract": {
        "kind": "table",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "headers",
            "rows"
          ]
        },
        "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
      },
      "exampleCode": "import { exportTable } from 'fastcalc/serialization';\n\nconst tbl = exportTable([\n  { x: 0, fx: 1 },\n  { x: 1, fx: 2.718 },\n], { columns: ['x', 'fx'], headers: ['x', 'exp(x)'] });\nreturn { kind: tbl.kind, headers: tbl.headers, rows: tbl.rows.length };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Table."
    },
    {
      "id": "fastcalc-exportdelimited",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "exportDelimited",
      "title": "exportDelimited (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/serialization"
      ],
      "importSource": "/serialization",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "format",
        "targetObject": "exportDelimited"
      },
      "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/serialization",
          "purpose": "Subpath export fastcalc/serialization"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "exportDelimited(tableOrRecords: Table | readonly Record<string, string | number | boolean | null>[], options?: DelimitedOptions): string",
        "parameters": [
          {
            "name": "tableOrRecords",
            "type": "Table | readonly Record<string, string | number | boolean | null>[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "DelimitedOptions",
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
      "exampleCode": "import { exportDelimited } from 'fastcalc/serialization';\n\nconst csv = exportDelimited([\n  { x: -1, y: 1 },\n  { x: 0, y: 0 },\n  { x: 2, y: 4 },\n], { delimiter: ',', includeHeader: true });\nreturn { lines: csv.split('\\n').length, preview: csv.split('\\n')[0] };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
    },
    {
      "id": "fastcalc-buildvariationmodel",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "buildVariationModel",
      "title": "Dựng mô hình Bảng biến thiên chuẩn SGK (cột ||, ±∞, Markdown & LaTeX)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/serialization"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "VariationModel"
      },
      "summary": "Chuyển kết quả khảo sát biến thiên hoặc hàm số thành mô hình Bảng biến thiên bất biến hỗ trợ ±∞, cột gián đoạn ||, dòng dấu y', chiều biến thiên và định dạng Markdown/LaTeX.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/serialization",
          "purpose": "Subpath export fastcalc/serialization"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "buildVariationModel(targetOrTable: VariationTableResult | EvaluableTarget, range?: readonly [number, number]): VariationModel",
        "parameters": [
          {
            "name": "targetOrTable",
            "type": "VariationTableResult | EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "range",
            "type": "readonly [number, number]",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "VariationModel"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "VariationModel",
        "fields": [
          {
            "name": "kind",
            "type": "\"variation-model\""
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "xValues",
            "type": "readonly string[]"
          },
          {
            "name": "derivativeSigns",
            "type": "readonly string[]"
          },
          {
            "name": "yValues",
            "type": "readonly string[]"
          },
          {
            "name": "trends",
            "type": "readonly (\"undefined\" | \"constant\" | \"increasing\" | \"decreasing\")[]"
          },
          {
            "name": "doubleBarIndices",
            "type": "readonly number[]"
          },
          {
            "name": "columns",
            "type": "readonly VariationModelColumn[]"
          },
          {
            "name": "markdown",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "range",
            "xValues",
            "derivativeSigns",
            "yValues",
            "trends",
            "doubleBarIndices",
            "columns",
            "markdown",
            "latex"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { buildVariationModel } from 'fastcalc';\n\nconst model = buildVariationModel('(2*x + 1)/(x - 1)');\nreturn {\n  xValues: model.xValues,\n  derivativeSigns: model.derivativeSigns,\n  yValues: model.yValues,\n  doubleBarIndices: model.doubleBarIndices,\n  markdown: model.markdown,\n};",
      "exampleOutput": "table",
      "exampleCaption": "Kết quả ví dụ: bảng dữ liệu (tab Bảng biểu)."
    },
    {
      "id": "fastcalc-buildsigntable",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "buildSignTable",
      "title": "buildSignTable (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/serialization"
      ],
      "importSource": "/serialization",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SignTable"
      },
      "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/serialization",
          "purpose": "Subpath export fastcalc/serialization"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "buildSignTable(target: EvaluableTarget, range?: readonly [number, number]): Table",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "range",
            "type": "readonly [number, number]",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "Table"
      },
      "outputContract": {
        "kind": "table",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "headers",
            "rows"
          ]
        },
        "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
      },
      "exampleCode": "import { createFunction } from 'fastcalc';\nimport { buildSignTable } from 'fastcalc/serialization';\n\nconst fn = createFunction('x^2 - 1', { id: 'signQuad' });\nconst table = buildSignTable(fn, [-3, 3]);\nreturn { kind: table.kind, headers: table.headers, rowCount: table.rows.length };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Table."
    },
    {
      "id": "fastcalc-buildpiecewisetable",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "buildPiecewiseTable",
      "title": "buildPiecewiseTable (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/serialization"
      ],
      "importSource": "/serialization",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "PiecewiseTable"
      },
      "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/serialization",
          "purpose": "Subpath export fastcalc/serialization"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "buildPiecewiseTable(piecewise: PiecewiseEntity): Table",
        "parameters": [
          {
            "name": "piecewise",
            "type": "PiecewiseEntity",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "Table"
      },
      "outputContract": {
        "kind": "table",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "headers",
            "rows"
          ]
        },
        "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
      },
      "exampleCode": "import { createPiecewise } from 'fastcalc';\nimport { buildPiecewiseTable } from 'fastcalc/serialization';\n\nconst pw = createPiecewise([\n  { range: [-4, 0], expr: '-x' },\n  { range: [0, 4], expr: 'x^2' },\n], { id: 'pwTbl' });\nconst table = buildPiecewiseTable(pw);\nreturn { kind: table.kind, headers: table.headers, rowCount: table.rows.length };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Table."
    },
    {
      "id": "fastcalc-formatnumber",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "formatNumber",
      "title": "formatNumber (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "format",
        "targetObject": "Number"
      },
      "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "formatNumber(value: number, options?: FormatNumberOptions): string",
        "parameters": [
          {
            "name": "value",
            "type": "number",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "FormatNumberOptions",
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
      "exampleCode": "import { formatNumber } from 'fastcalc';\n\nreturn {\n  cleanZero: formatNumber(-0),\n  rounded: formatNumber(Math.PI, { decimals: 3, trimTrailingZeros: true }),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
    },
    {
      "id": "fastcalc-computevaluetable",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "computeValueTable",
      "title": "computeValueTable (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "ValueTable"
      },
      "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeValueTable(target: EvaluableTarget, options?: ComputeValueTableOptions): ValueTableResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeValueTableOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ValueTableResult"
      },
      "outputContract": {
        "kind": "table",
        "typeName": "ValueTableResult",
        "fields": [
          {
            "name": "rows",
            "type": "readonly ValueTableRow[]"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "rows"
          ]
        },
        "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
      },
      "exampleCode": "import { createFunction, computeValueTable } from 'fastcalc';\n\nconst recip = createFunction('1 / (x - 1)', { id: 'recipFn' });\nconst tbl = computeValueTable(recip, { xValues: [-1, 0, 1, 2, 3] });\nreturn { rowCount: tbl.rows.length, atOne: tbl.rows[2].y };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ValueTableResult."
    },
    {
      "id": "fastcalc-computevariationtable",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "computeVariationTable",
      "title": "Lập Bảng biến thiên đầy đủ trên R hoặc đoạn [a, b] (kể cả ±∞ & cột tiệm cận ||)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "VariationTable"
      },
      "summary": "Phân tích tập xác định, điểm tới hạn symbolic, khoảng đơn điệu, cực trị, giới hạn tại ±∞ và cột gián đoạn tiệm cận đứng (doubleBar || kèm giới hạn trái/phải) trên toàn trục thực hoặc đoạn [a, b].",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeVariationTable(target: EvaluableTarget, options?: ComputeVariationTableOptions): VariationTableResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeVariationTableOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "VariationTableResult"
      },
      "outputContract": {
        "kind": "table",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "range",
            "points",
            "intervals"
          ]
        },
        "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
      },
      "exampleCode": "import { computeVariationTable } from 'fastcalc';\n\nconst cubic = computeVariationTable('x^3 - 3*x + 1');\nconst homo = computeVariationTable('(2*x + 1)/(x - 1)');\nreturn {\n  cubicPoints: cubic.points.map((p) => ({ x: p.x, y: p.y, kind: p.kind })),\n  cubicTrends: cubic.intervals.map((iv) => iv.trend),\n  homoPole: homo.points[1],\n  homoSigns: homo.intervals.map((iv) => iv.derivativeSign),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả VariationTableResult."
    }
  ],
  "fastcalc-sdk-config": [
    {
      "id": "fastcalc-version",
      "groupId": "fastcalc-sdk-config",
      "name": "VERSION",
      "title": "VERSION (fastcalc)",
      "kind": "const",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "VERSION"
      },
      "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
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
      "exampleCode": "import { VERSION } from 'fastcalc';\n\nreturn { package: 'fastcalc', version: VERSION, major: Number(VERSION.split('.')[0]) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
    },
    {
      "id": "fastcalc-version-date",
      "groupId": "fastcalc-sdk-config",
      "name": "VERSION_DATE",
      "title": "VERSION_DATE (fastcalc)",
      "kind": "const",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "VERSION_DATE"
      },
      "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "const VERSION_DATE: \"2026-12-05\"",
        "parameters": [],
        "returnType": "\"2026-12-05\""
      },
      "outputContract": {
        "kind": "string",
        "typeName": "\"2026-12-05\"",
        "fields": [],
        "runtime": {
          "types": [
            "string"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { VERSION_DATE } from 'fastcalc';\n\nreturn { releaseDate: VERSION_DATE, year: Number(VERSION_DATE.slice(0, 4)) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-05\"."
    },
    {
      "id": "fastcalc-requireversion",
      "groupId": "fastcalc-sdk-config",
      "name": "requireVersion",
      "title": "requireVersion (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "requireVersion"
      },
      "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "requireVersion(minVersion: string): void",
        "parameters": [
          {
            "name": "minVersion",
            "type": "string",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "void"
      },
      "outputContract": {
        "kind": "void",
        "typeName": "void",
        "fields": [],
        "runtime": {
          "types": [
            "undefined"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { requireVersion, VERSION } from 'fastcalc';\n\nrequireVersion('2.0.0');\nreturn { verifiedMin: '2.0.0', activeVersion: VERSION, compatible: true };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả void."
    },
    {
      "id": "fastcalc-configureglobal",
      "groupId": "fastcalc-sdk-config",
      "name": "configureGlobal",
      "title": "configureGlobal (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "configureGlobal"
      },
      "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "configureGlobal(options: GlobalSetupOptions): ContextSettings",
        "parameters": [
          {
            "name": "options",
            "type": "GlobalSetupOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "ContextSettings"
      },
      "outputContract": {
        "kind": "json",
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
            "name": "angleUnit",
            "type": "AngleUnit"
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
            "angleUnit"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastcalc';\n\nconst updated = configureGlobal({ theme: 'nordic-textbook', tolerance: 1e-7 });\nreturn { appliedTheme: updated.theme, tolerance: getGlobalSetup().tolerance };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContextSettings."
    },
    {
      "id": "fastcalc-getglobalsetup",
      "groupId": "fastcalc-sdk-config",
      "name": "getGlobalSetup",
      "title": "getGlobalSetup (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "GlobalSetup"
      },
      "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "getGlobalSetup(): ContextSettings",
        "parameters": [],
        "returnType": "ContextSettings"
      },
      "outputContract": {
        "kind": "json",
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
            "name": "angleUnit",
            "type": "AngleUnit"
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
            "angleUnit"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { getGlobalSetup } from 'fastcalc';\n\nconst cfg = getGlobalSetup();\nreturn { locale: cfg.locale, theme: cfg.theme, tolerance: cfg.tolerance };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContextSettings."
    },
    {
      "id": "fastcalc-fastcalccontext",
      "groupId": "fastcalc-sdk-config",
      "name": "FastCalcContext",
      "title": "Khởi tạo ngữ cảnh giải tích FastCalcContext",
      "kind": "class",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "FastCalcContext"
      },
      "summary": "Khởi tạo trực tiếp lớp FastCalcContext độc lập và tính tóm tắt hàm số.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "new FastCalcContext(options?: ContextOptions)",
        "parameters": [
          {
            "name": "options",
            "type": "ContextOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FastCalcContext"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "FastCalcContext",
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
            "type": "() => FastCalcContext<T>"
          },
          {
            "name": "configure",
            "type": "(options: ContextOptions) => ContextSettings"
          },
          {
            "name": "getSettings",
            "type": "() => ContextSettings"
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
      "exampleCode": "import { FastCalcContext, createFunction, computeSummary } from 'fastcalc';\n\nconst isolated = new FastCalcContext({ locale: 'en' });\ncreateFunction('x^3 - 3*x', { id: 'isoCubic', context: isolated });\nconst summary = computeSummary(isolated.get('isoCubic'), { range: [-2, 2] });\nreturn { stored: isolated.list(), range: summary.range, roots: summary.roots };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastCalcContext."
    },
    {
      "id": "fastcalc-createcontext",
      "groupId": "fastcalc-sdk-config",
      "name": "createContext",
      "title": "createContext (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "Context"
      },
      "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createContext(options?: ContextOptions): FastCalcContext<T>",
        "parameters": [
          {
            "name": "options",
            "type": "ContextOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FastCalcContext<T>"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "FastCalcContext<T>",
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
            "type": "() => FastCalcContext<T>"
          },
          {
            "name": "configure",
            "type": "(options: ContextOptions) => ContextSettings"
          },
          {
            "name": "getSettings",
            "type": "() => ContextSettings"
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
      "exampleCode": "import { createContext, createFunction, computeDomain } from 'fastcalc';\n\nconst calcCtx = createContext({ locale: 'vi' });\nconst fn = createFunction('sqrt(x - 2)', { id: 'ctxSqrt', context: calcCtx });\nconst dom = computeDomain(fn, { range: [0, 8] });\nreturn { id: fn.id, intervals: dom.intervals, contextType: calcCtx.constructor.name };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastCalcContext<T>."
    },
    {
      "id": "fastcalc-defaultcontext",
      "groupId": "fastcalc-sdk-config",
      "name": "defaultContext",
      "title": "defaultContext (fastcalc)",
      "kind": "const",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "defaultContext"
      },
      "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "const defaultContext: FastCalcContext<BaseEntity<CoreEntityKind>>",
        "parameters": [],
        "returnType": "FastCalcContext<BaseEntity<CoreEntityKind>>"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "FastCalcContext<BaseEntity<CoreEntityKind>>",
        "fields": [
          {
            "name": "register",
            "type": "(entity: BaseEntity<CoreEntityKind>) => BaseEntity<CoreEntityKind>"
          },
          {
            "name": "set",
            "type": "(id: string, entity: BaseEntity<CoreEntityKind>) => BaseEntity<CoreEntityKind>"
          },
          {
            "name": "get",
            "type": "(id: string) => BaseEntity<CoreEntityKind> | undefined"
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
            "type": "() => FastCalcContext<BaseEntity<CoreEntityKind>>"
          },
          {
            "name": "configure",
            "type": "(options: ContextOptions) => ContextSettings"
          },
          {
            "name": "getSettings",
            "type": "() => ContextSettings"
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
      "exampleCode": "import { defaultContext, createFunction } from 'fastcalc';\n\nconst fn = createFunction('x^2 - 4*x + 3', { id: 'defQuad', context: defaultContext });\nreturn { registeredId: fn.id, hasDefault: defaultContext.has('defQuad') };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastCalcContext<BaseEntity<CoreEntityKind>>."
    },
    {
      "id": "fastcalc-max-expression-length",
      "groupId": "fastcalc-sdk-config",
      "name": "MAX_EXPRESSION_LENGTH",
      "title": "MAX_EXPRESSION_LENGTH (fastcalc)",
      "kind": "const",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "MAX_EXPRESSION_LENGTH"
      },
      "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "const MAX_EXPRESSION_LENGTH: 512",
        "parameters": [],
        "returnType": "512"
      },
      "outputContract": {
        "kind": "number",
        "typeName": "512",
        "fields": [],
        "runtime": {
          "types": [
            "number"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { MAX_EXPRESSION_LENGTH, parseExpression } from 'fastcalc';\n\nconst expr = 'x^3 - 2*x + 5';\nconst ast = parseExpression(expr);\nreturn { maxLen: MAX_EXPRESSION_LENGTH, exprLen: expr.length, parsedKind: ast.kind };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả 512."
    },
    {
      "id": "fastcalc-max-ast-depth",
      "groupId": "fastcalc-sdk-config",
      "name": "MAX_AST_DEPTH",
      "title": "MAX_AST_DEPTH (fastcalc)",
      "kind": "const",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "sdk",
        "targetObject": "MAX_AST_DEPTH"
      },
      "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "const MAX_AST_DEPTH: 32",
        "parameters": [],
        "returnType": "32"
      },
      "outputContract": {
        "kind": "number",
        "typeName": "32",
        "fields": [],
        "runtime": {
          "types": [
            "number"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { MAX_AST_DEPTH, parseExpression } from 'fastcalc';\n\nconst ast = parseExpression('sin(x^2 + 1)');\nreturn { maxDepth: MAX_AST_DEPTH, rootKind: ast.kind };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả 32."
    }
  ],
  "fastcalc-sdk-themes": [
    {
      "id": "fastcalc-relativeluminance",
      "groupId": "fastcalc-sdk-themes",
      "name": "relativeLuminance",
      "title": "relativeLuminance (fastcalc/themes)",
      "kind": "function",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "relativeLuminance"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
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
      "exampleCode": "import { relativeLuminance } from 'fastcalc/themes';\n\nreturn {\n  white: relativeLuminance('#ffffff'),\n  black: relativeLuminance('#000000'),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
    },
    {
      "id": "fastcalc-contrastratio",
      "groupId": "fastcalc-sdk-themes",
      "name": "contrastRatio",
      "title": "contrastRatio (fastcalc/themes)",
      "kind": "function",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "contrastRatio"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "contrastRatio(fg: string, bg: string): number",
        "parameters": [
          {
            "name": "fg",
            "type": "string",
            "required": true,
            "description": ""
          },
          {
            "name": "bg",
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
      "exampleCode": "import { contrastRatio } from 'fastcalc/themes';\n\nconst ratio = contrastRatio('#0f172a', '#ffffff');\nreturn { ratio: Number(ratio.toFixed(2)), aaPass: ratio >= 4.5 };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
    },
    {
      "id": "fastcalc-resolvecontrastsafecolor",
      "groupId": "fastcalc-sdk-themes",
      "name": "resolveContrastSafeColor",
      "title": "resolveContrastSafeColor (fastcalc/themes)",
      "kind": "function",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "resolveContrastSafeColor"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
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
      "exampleCode": "import { resolveContrastSafeColor } from 'fastcalc/themes';\n\nconst safe = resolveContrastSafeColor('#e2e8f0', '#0f172a', '#ffffff', 4.5);\nreturn { chosenColor: safe };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
    },
    {
      "id": "fastcalc-gettheme",
      "groupId": "fastcalc-sdk-themes",
      "name": "getTheme",
      "title": "getTheme (fastcalc/themes)",
      "kind": "function",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "Theme"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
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
      "exampleCode": "import { getTheme } from 'fastcalc/themes';\n\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, primary: theme.slots.primary, mode: theme.meta.mode };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
    },
    {
      "id": "fastcalc-definetheme",
      "groupId": "fastcalc-sdk-themes",
      "name": "defineTheme",
      "title": "defineTheme (fastcalc/themes)",
      "kind": "function",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "defineTheme"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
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
      "exampleCode": "import { defineTheme, getTheme } from 'fastcalc/themes';\n\nconst base = getTheme('nordic-textbook');\nconst custom = defineTheme('atlas-custom', {\n  ...base,\n  id: 'atlas-custom',\n  meta: { ...base.meta, name: 'Atlas Custom' },\n  slots: { ...base.slots, primary: '#0f766e' },\n});\nreturn { id: custom.id, primary: custom.slots.primary };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
    },
    {
      "id": "fastcalc-resolvetheme",
      "groupId": "fastcalc-sdk-themes",
      "name": "resolveTheme",
      "title": "resolveTheme (fastcalc/themes)",
      "kind": "function",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "resolveTheme"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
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
      "exampleCode": "import { resolveTheme } from 'fastcalc/themes';\n\nconst resolved = resolveTheme('ams-classic', { slots: { accent: '#b91c1c' } });\nreturn { id: resolved.id, accent: resolved.slots.accent };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
    },
    {
      "id": "fastcalc-withtheme",
      "groupId": "fastcalc-sdk-themes",
      "name": "withTheme",
      "title": "withTheme (fastcalc/themes)",
      "kind": "function",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "withTheme"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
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
      "exampleCode": "import { withTheme } from 'fastcalc/themes';\n\nconst out = withTheme('cinema-dark', (active) => ({\n  id: active.id,\n  canvas: active.slots.canvas,\n}));\nreturn out;",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
    },
    {
      "id": "fastcalc-tothemecssvars",
      "groupId": "fastcalc-sdk-themes",
      "name": "toThemeCssVars",
      "title": "toThemeCssVars (fastcalc/themes)",
      "kind": "function",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "toThemeCssVars"
      },
      "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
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
      "exampleCode": "import { toThemeCssVars } from 'fastcalc/themes';\n\nconst vars = toThemeCssVars('sgk-vietnam');\nreturn { keys: Object.keys(vars).slice(0, 4), primary: vars['--fc-primary'] };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
    },
    {
      "id": "fastcalc-theme-ids",
      "groupId": "fastcalc-sdk-themes",
      "name": "THEME_IDS",
      "title": "THEME_IDS (fastcalc/themes)",
      "kind": "const",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "_IDS"
      },
      "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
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
      "exampleCode": "import { THEME_IDS } from 'fastcalc/themes';\n\nreturn { count: THEME_IDS.length, sample: THEME_IDS.slice(0, 4) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeId[]."
    },
    {
      "id": "fastcalc-themes",
      "groupId": "fastcalc-sdk-themes",
      "name": "THEMES",
      "title": "THEMES (fastcalc/themes)",
      "kind": "const",
      "subpath": "fastcalc/themes",
      "exportSubpaths": [
        "fastcalc/themes"
      ],
      "importSource": "/themes",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "theme",
        "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
      },
      "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastcalc/themes\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/themes",
          "purpose": "Subpath export fastcalc/themes"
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
      "exampleCode": "import { THEMES } from 'fastcalc/themes';\n\nreturn {\n  sgkMode: THEMES['sgk-vietnam'].meta.mode,\n  darkMode: THEMES['cinema-dark'].meta.mode,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
    }
  ],
  "fastcalc-sdk-errors": [
    {
      "id": "fastcalc-isfastcalcerror",
      "groupId": "fastcalc-sdk-errors",
      "name": "isFastCalcError",
      "title": "isFastCalcError (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/errors"
      ],
      "importSource": "/errors",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "error",
        "targetObject": "boolean"
      },
      "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/errors",
          "purpose": "Subpath export fastcalc/errors"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "isFastCalcError(value: unknown): boolean",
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
      "exampleCode": "import { FastCalcError, FASTCALC_ERROR_CODES, isFastCalcError } from 'fastcalc/errors';\n\nconst err = new FastCalcError(FASTCALC_ERROR_CODES.NOT_FOUND, 'context.get', 'Missing entity');\nreturn { isFcError: isFastCalcError(err), plainError: isFastCalcError(new Error('x')) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
    },
    {
      "id": "fastcalc-isfastcalcerrorcode",
      "groupId": "fastcalc-sdk-errors",
      "name": "isFastCalcErrorCode",
      "title": "isFastCalcErrorCode (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/errors"
      ],
      "importSource": "/errors",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "error",
        "targetObject": "boolean"
      },
      "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/errors",
          "purpose": "Subpath export fastcalc/errors"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "isFastCalcErrorCode(value: unknown): boolean",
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
      "exampleCode": "import { isFastCalcErrorCode } from 'fastcalc/errors';\n\nreturn {\n  valid: isFastCalcErrorCode('PARSE_ERROR'),\n  invalid: isFastCalcErrorCode('UNKNOWN_CODE'),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
    },
    {
      "id": "fastcalc-fastcalc-error-codes",
      "groupId": "fastcalc-sdk-errors",
      "name": "FASTCALC_ERROR_CODES",
      "title": "FASTCALC_ERROR_CODES (fastcalc)",
      "kind": "const",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/errors"
      ],
      "importSource": "/errors",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "error",
        "targetObject": "FASTCALC_ERROR_CODES"
      },
      "summary": "Biểu tượng const thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/errors",
          "purpose": "Subpath export fastcalc/errors"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "const FASTCALC_ERROR_CODES: Readonly<Record<ErrorCode, ErrorCode>>",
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
      "exampleCode": "import { FASTCALC_ERROR_CODES } from 'fastcalc/errors';\n\nconst codes = Object.keys(FASTCALC_ERROR_CODES);\nreturn { total: codes.length, sample: codes.slice(0, 4) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ErrorCode, ErrorCode>>."
    },
    {
      "id": "fastcalc-fastcalcerror",
      "groupId": "fastcalc-sdk-errors",
      "name": "FastCalcError",
      "title": "FastCalcError (fastcalc)",
      "kind": "class",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/errors"
      ],
      "importSource": "/errors",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "error",
        "targetObject": "FastCalcError"
      },
      "summary": "Biểu tượng class thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/errors",
          "purpose": "Subpath export fastcalc/errors"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "new FastCalcError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
        "returnType": "FastCalcError"
      },
      "outputContract": {
        "kind": "error",
        "typeName": "FastCalcError",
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
      "exampleCode": "import { FastCalcError, FASTCALC_ERROR_CODES } from 'fastcalc/errors';\n\nconst err = new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeLimit', 'Non-finite target point');\nreturn { name: err.name, code: err.code, operation: err.operation };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastCalcError."
    }
  ],
  "fastcalc-sdk-types": [
    {
      "id": "fastcalc-canvasrenderoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CanvasRenderOptions",
      "title": "CanvasRenderOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/canvas",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CanvasRenderOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/canvas",
          "purpose": "Subpath export fastcalc/canvas"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CanvasRenderOptions } from 'fastcalc';",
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
      "exampleCode": "import type { CanvasRenderOptions } from 'fastcalc/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-canvasrendersummary",
      "groupId": "fastcalc-sdk-types",
      "name": "CanvasRenderSummary",
      "title": "CanvasRenderSummary (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/canvas",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CanvasRenderSummary"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/canvas",
          "purpose": "Subpath export fastcalc/canvas"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CanvasRenderSummary } from 'fastcalc';",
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
      "exampleCode": "import type { CanvasRenderSummary } from 'fastcalc/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-canvaslike",
      "groupId": "fastcalc-sdk-types",
      "name": "CanvasLike",
      "title": "CanvasLike (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/canvas",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "CanvasLike"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/canvas",
          "purpose": "Subpath export fastcalc/canvas"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { CanvasLike } from 'fastcalc';",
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
      "exampleCode": "import type { CanvasLike } from 'fastcalc/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-canvas2dcontextlike",
      "groupId": "fastcalc-sdk-types",
      "name": "Canvas2DContextLike",
      "title": "Canvas2DContextLike (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/canvas",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "Canvas2DContextLike"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/canvas",
          "purpose": "Subpath export fastcalc/canvas"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { Canvas2DContextLike } from 'fastcalc';",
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
      "exampleCode": "import type { Canvas2DContextLike } from 'fastcalc/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-renderoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "RenderOptions",
      "title": "RenderOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/canvas",
        "fastcalc/svg",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "RenderOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/canvas",
          "purpose": "Subpath export fastcalc/canvas"
        },
        {
          "name": "fastcalc/svg",
          "purpose": "Subpath export fastcalc/svg"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { RenderOptions } from 'fastcalc';",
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
      "exampleCode": "import type { RenderOptions } from 'fastcalc/canvas';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-packageid",
      "groupId": "fastcalc-sdk-types",
      "name": "PackageId",
      "title": "PackageId (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/ir",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "PackageId"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { PackageId } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PackageId",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PackageId } from 'fastcalc/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sceneir",
      "groupId": "fastcalc-sdk-types",
      "name": "SceneIR",
      "title": "SceneIR (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/ir",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SceneIR"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneIR } from 'fastcalc';",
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
            "type": "\"fastcalc\""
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
      "exampleCode": "import type { SceneIR } from 'fastcalc/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sceneviewport",
      "groupId": "fastcalc-sdk-types",
      "name": "SceneViewport",
      "title": "SceneViewport (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/ir",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SceneViewport"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneViewport } from 'fastcalc';",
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
      "exampleCode": "import type { SceneViewport } from 'fastcalc/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-scenelayer",
      "groupId": "fastcalc-sdk-types",
      "name": "SceneLayer",
      "title": "SceneLayer (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/ir",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SceneLayer"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneLayer } from 'fastcalc';",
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
      "exampleCode": "import type { SceneLayer } from 'fastcalc/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-scenelayerbase",
      "groupId": "fastcalc-sdk-types",
      "name": "SceneLayerBase",
      "title": "SceneLayerBase (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/ir",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SceneLayerBase"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneLayerBase } from 'fastcalc';",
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
      "exampleCode": "import type { SceneLayerBase } from 'fastcalc/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-scenemetadatavalue",
      "groupId": "fastcalc-sdk-types",
      "name": "SceneMetadataValue",
      "title": "SceneMetadataValue (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/ir",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SceneMetadataValue"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneMetadataValue } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SceneMetadataValue",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SceneMetadataValue } from 'fastcalc/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-buildsceneinput",
      "groupId": "fastcalc-sdk-types",
      "name": "BuildSceneInput",
      "title": "BuildSceneInput (fastcalc/ir)",
      "kind": "type",
      "subpath": "fastcalc/ir",
      "exportSubpaths": [
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "BuildSceneInput"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { BuildSceneInput } from 'fastcalc/ir';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "BuildSceneInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { BuildSceneInput } from 'fastcalc/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-scenebuilder",
      "groupId": "fastcalc-sdk-types",
      "name": "SceneBuilder",
      "title": "SceneBuilder (fastcalc/ir)",
      "kind": "type",
      "subpath": "fastcalc/ir",
      "exportSubpaths": [
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SceneBuilder"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SceneBuilder } from 'fastcalc/ir';",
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
      "exampleCode": "import type { SceneBuilder } from 'fastcalc/ir';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-variationmodel",
      "groupId": "fastcalc-sdk-types",
      "name": "VariationModel",
      "title": "VariationModel (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/serialization"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "VariationModel"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/serialization",
          "purpose": "Subpath export fastcalc/serialization"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { VariationModel } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VariationModel",
        "fields": [
          {
            "name": "kind",
            "type": "\"variation-model\""
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "xValues",
            "type": "readonly string[]"
          },
          {
            "name": "derivativeSigns",
            "type": "readonly string[]"
          },
          {
            "name": "yValues",
            "type": "readonly string[]"
          },
          {
            "name": "trends",
            "type": "readonly (\"undefined\" | \"constant\" | \"increasing\" | \"decreasing\")[]"
          },
          {
            "name": "doubleBarIndices",
            "type": "readonly number[]"
          },
          {
            "name": "columns",
            "type": "readonly VariationModelColumn[]"
          },
          {
            "name": "markdown",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { VariationModel } from 'fastcalc/serialization';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-svgrenderoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SvgRenderOptions",
      "title": "SvgRenderOptions (fastcalc)",
      "kind": "type",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/svg",
        "fastcalc/types"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "type",
        "targetObject": "SvgRenderOptions"
      },
      "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/svg",
          "purpose": "Subpath export fastcalc/svg"
        },
        {
          "name": "fastcalc/types",
          "purpose": "Subpath export fastcalc/types"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "import type { SvgRenderOptions } from 'fastcalc';",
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
      "exampleCode": "import type { SvgRenderOptions } from 'fastcalc/svg';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-identifier",
      "groupId": "fastcalc-sdk-types",
      "name": "Identifier",
      "title": "Identifier (fastcalc)",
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
        "targetObject": "Identifier"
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
        "signature": "import type { Identifier } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Identifier",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Identifier } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-coreentitykind",
      "groupId": "fastcalc-sdk-types",
      "name": "CoreEntityKind",
      "title": "CoreEntityKind (fastcalc)",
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
        "targetObject": "CoreEntityKind"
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
        "signature": "import type { CoreEntityKind } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CoreEntityKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CoreEntityKind } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-baseentity",
      "groupId": "fastcalc-sdk-types",
      "name": "BaseEntity",
      "title": "BaseEntity (fastcalc)",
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
        "targetObject": "BaseEntity"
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
        "signature": "import type { BaseEntity } from 'fastcalc';",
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
      "exampleCode": "import type { BaseEntity } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-payload",
      "groupId": "fastcalc-sdk-types",
      "name": "Payload",
      "title": "Payload (fastcalc)",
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
        "targetObject": "Payload"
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
        "signature": "import type { Payload } from 'fastcalc';",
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
      "exampleCode": "import type { Payload } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-mathvalue",
      "groupId": "fastcalc-sdk-types",
      "name": "MathValue",
      "title": "MathValue (fastcalc)",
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
        "targetObject": "MathValue"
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
        "signature": "import type { MathValue } from 'fastcalc';",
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
      "exampleCode": "import type { MathValue } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-bigrat",
      "groupId": "fastcalc-sdk-types",
      "name": "BigRat",
      "title": "BigRat (fastcalc)",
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
        "targetObject": "BigRat"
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
        "signature": "import type { BigRat } from 'fastcalc';",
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
      "exampleCode": "import type { BigRat } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-abortsignallike",
      "groupId": "fastcalc-sdk-types",
      "name": "AbortSignalLike",
      "title": "AbortSignalLike (fastcalc)",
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
        "targetObject": "AbortSignalLike"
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
        "signature": "import type { AbortSignalLike } from 'fastcalc';",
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
      "exampleCode": "import type { AbortSignalLike } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-errorcode",
      "groupId": "fastcalc-sdk-types",
      "name": "ErrorCode",
      "title": "ErrorCode (fastcalc)",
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
        "targetObject": "ErrorCode"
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
        "signature": "import type { ErrorCode } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ErrorCode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ErrorCode } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-errordetails",
      "groupId": "fastcalc-sdk-types",
      "name": "ErrorDetails",
      "title": "ErrorDetails (fastcalc)",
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
        "targetObject": "ErrorDetails"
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
        "signature": "import type { ErrorDetails } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ErrorDetails",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ErrorDetails } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-angleunit",
      "groupId": "fastcalc-sdk-types",
      "name": "AngleUnit",
      "title": "AngleUnit (fastcalc)",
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
        "targetObject": "AngleUnit"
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
        "signature": "import type { AngleUnit } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AngleUnit",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AngleUnit } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-globalsetupoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "GlobalSetupOptions",
      "title": "GlobalSetupOptions (fastcalc)",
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
        "targetObject": "GlobalSetupOptions"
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
        "signature": "import type { GlobalSetupOptions } from 'fastcalc';",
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
            "name": "angleUnit",
            "type": "AngleUnit | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { GlobalSetupOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-contextoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ContextOptions",
      "title": "ContextOptions (fastcalc)",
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
        "targetObject": "ContextOptions"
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
        "signature": "import type { ContextOptions } from 'fastcalc';",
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
            "name": "angleUnit",
            "type": "AngleUnit | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ContextOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-contextsettings",
      "groupId": "fastcalc-sdk-types",
      "name": "ContextSettings",
      "title": "ContextSettings (fastcalc)",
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
        "targetObject": "ContextSettings"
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
        "signature": "import type { ContextSettings } from 'fastcalc';",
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
            "name": "angleUnit",
            "type": "AngleUnit"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ContextSettings } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-contextstore",
      "groupId": "fastcalc-sdk-types",
      "name": "ContextStore",
      "title": "ContextStore (fastcalc)",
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
        "targetObject": "ContextStore"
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
        "signature": "import type { ContextStore } from 'fastcalc';",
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
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ContextStore } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-stroke",
      "groupId": "fastcalc-sdk-types",
      "name": "Stroke",
      "title": "Stroke (fastcalc)",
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
        "targetObject": "Stroke"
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
        "signature": "import type { Stroke } from 'fastcalc';",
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
      "exampleCode": "import type { Stroke } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-themeslot",
      "groupId": "fastcalc-sdk-types",
      "name": "ThemeSlot",
      "title": "ThemeSlot (fastcalc)",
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
        "targetObject": "ThemeSlot"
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
        "signature": "import type { ThemeSlot } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ThemeSlot",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ThemeSlot } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-thememeta",
      "groupId": "fastcalc-sdk-types",
      "name": "ThemeMeta",
      "title": "ThemeMeta (fastcalc)",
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
        "targetObject": "ThemeMeta"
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
        "signature": "import type { ThemeMeta } from 'fastcalc';",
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
      "exampleCode": "import type { ThemeMeta } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-themeslots",
      "groupId": "fastcalc-sdk-types",
      "name": "ThemeSlots",
      "title": "ThemeSlots (fastcalc)",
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
        "targetObject": "ThemeSlots"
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
        "signature": "import type { ThemeSlots } from 'fastcalc';",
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
      "exampleCode": "import type { ThemeSlots } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-themespec",
      "groupId": "fastcalc-sdk-types",
      "name": "ThemeSpec",
      "title": "ThemeSpec (fastcalc)",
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
        "targetObject": "ThemeSpec"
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
        "signature": "import type { ThemeSpec } from 'fastcalc';",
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
      "exampleCode": "import type { ThemeSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-themeid",
      "groupId": "fastcalc-sdk-types",
      "name": "ThemeId",
      "title": "ThemeId (fastcalc)",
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
        "targetObject": "ThemeId"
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
        "signature": "import type { ThemeId } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ThemeId",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ThemeId } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-point2d",
      "groupId": "fastcalc-sdk-types",
      "name": "Point2D",
      "title": "Point2D (fastcalc)",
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
        "targetObject": "Point2D"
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
        "signature": "import type { Point2D } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Point2D",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Point2D } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-bounds",
      "groupId": "fastcalc-sdk-types",
      "name": "Bounds",
      "title": "Bounds (fastcalc)",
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
        "targetObject": "Bounds"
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
        "signature": "import type { Bounds } from 'fastcalc';",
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
      "exampleCode": "import type { Bounds } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-tickset",
      "groupId": "fastcalc-sdk-types",
      "name": "TickSet",
      "title": "TickSet (fastcalc)",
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
        "targetObject": "TickSet"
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
        "signature": "import type { TickSet } from 'fastcalc';",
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
      "exampleCode": "import type { TickSet } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-viewportoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ViewportOptions",
      "title": "ViewportOptions (fastcalc)",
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
        "targetObject": "ViewportOptions"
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
        "signature": "import type { ViewportOptions } from 'fastcalc';",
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
      "exampleCode": "import type { ViewportOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-viewport",
      "groupId": "fastcalc-sdk-types",
      "name": "Viewport",
      "title": "Viewport (fastcalc)",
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
        "targetObject": "Viewport"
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
        "signature": "import type { Viewport } from 'fastcalc';",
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
      "exampleCode": "import type { Viewport } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lineprimitive",
      "groupId": "fastcalc-sdk-types",
      "name": "LinePrimitive",
      "title": "LinePrimitive (fastcalc)",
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
        "targetObject": "LinePrimitive"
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
        "signature": "import type { LinePrimitive } from 'fastcalc';",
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
      "exampleCode": "import type { LinePrimitive } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polylineprimitive",
      "groupId": "fastcalc-sdk-types",
      "name": "PolylinePrimitive",
      "title": "PolylinePrimitive (fastcalc)",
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
        "targetObject": "PolylinePrimitive"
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
        "signature": "import type { PolylinePrimitive } from 'fastcalc';",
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
      "exampleCode": "import type { PolylinePrimitive } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-circleprimitive",
      "groupId": "fastcalc-sdk-types",
      "name": "CirclePrimitive",
      "title": "CirclePrimitive (fastcalc)",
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
        "targetObject": "CirclePrimitive"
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
        "signature": "import type { CirclePrimitive } from 'fastcalc';",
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
            "name": "opacity",
            "type": "number | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { CirclePrimitive } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-rectprimitive",
      "groupId": "fastcalc-sdk-types",
      "name": "RectPrimitive",
      "title": "RectPrimitive (fastcalc)",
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
        "targetObject": "RectPrimitive"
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
        "signature": "import type { RectPrimitive } from 'fastcalc';",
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
      "exampleCode": "import type { RectPrimitive } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-textprimitive",
      "groupId": "fastcalc-sdk-types",
      "name": "TextPrimitive",
      "title": "TextPrimitive (fastcalc)",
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
        "targetObject": "TextPrimitive"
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
        "signature": "import type { TextPrimitive } from 'fastcalc';",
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
            "type": "\"end\" | \"start\" | \"middle\" | undefined",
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
      "exampleCode": "import type { TextPrimitive } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sceneprimitive",
      "groupId": "fastcalc-sdk-types",
      "name": "ScenePrimitive",
      "title": "ScenePrimitive (fastcalc)",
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
        "targetObject": "ScenePrimitive"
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
        "signature": "import type { ScenePrimitive } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ScenePrimitive",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ScenePrimitive } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-layer",
      "groupId": "fastcalc-sdk-types",
      "name": "Layer",
      "title": "Layer (fastcalc)",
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
        "targetObject": "Layer"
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
        "signature": "import type { Layer } from 'fastcalc';",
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
      "exampleCode": "import type { Layer } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-legenditem",
      "groupId": "fastcalc-sdk-types",
      "name": "LegendItem",
      "title": "LegendItem (fastcalc)",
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
        "targetObject": "LegendItem"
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
        "signature": "import type { LegendItem } from 'fastcalc';",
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
      "exampleCode": "import type { LegendItem } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sceneoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SceneOptions",
      "title": "SceneOptions (fastcalc)",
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
        "targetObject": "SceneOptions"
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
        "signature": "import type { SceneOptions } from 'fastcalc';",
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
      "exampleCode": "import type { SceneOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-hittestresult",
      "groupId": "fastcalc-sdk-types",
      "name": "HitTestResult",
      "title": "HitTestResult (fastcalc)",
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
        "targetObject": "HitTestResult"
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
        "signature": "import type { HitTestResult } from 'fastcalc';",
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
            "type": "\"polyline\" | \"circle\" | \"line\" | \"text\" | \"rect\" | undefined",
            "optional": true
          },
          {
            "name": "distance",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { HitTestResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-latexlabel",
      "groupId": "fastcalc-sdk-types",
      "name": "LatexLabel",
      "title": "LatexLabel (fastcalc)",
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
        "targetObject": "LatexLabel"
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
        "signature": "import type { LatexLabel } from 'fastcalc';",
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
      "exampleCode": "import type { LatexLabel } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-table",
      "groupId": "fastcalc-sdk-types",
      "name": "Table",
      "title": "Table (fastcalc)",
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
        "targetObject": "Table"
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
        "signature": "import type { Table } from 'fastcalc';",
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
      "exampleCode": "import type { Table } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-tableoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "TableOptions",
      "title": "TableOptions (fastcalc)",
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
        "targetObject": "TableOptions"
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
        "signature": "import type { TableOptions } from 'fastcalc';",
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
      "exampleCode": "import type { TableOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-delimitedoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "DelimitedOptions",
      "title": "DelimitedOptions (fastcalc)",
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
        "targetObject": "DelimitedOptions"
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
        "signature": "import type { DelimitedOptions } from 'fastcalc';",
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
      "exampleCode": "import type { DelimitedOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-numbersetid",
      "groupId": "fastcalc-sdk-types",
      "name": "NumberSetId",
      "title": "NumberSetId (fastcalc)",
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
        "targetObject": "NumberSetId"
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
        "signature": "import type { NumberSetId } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "NumberSetId",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { NumberSetId } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-numberinput",
      "groupId": "fastcalc-sdk-types",
      "name": "NumberInput",
      "title": "NumberInput (fastcalc)",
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
        "targetObject": "NumberInput"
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
        "signature": "import type { NumberInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "NumberInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { NumberInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-numberclassificationresult",
      "groupId": "fastcalc-sdk-types",
      "name": "NumberClassificationResult",
      "title": "NumberClassificationResult (fastcalc)",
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
        "targetObject": "NumberClassificationResult"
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
        "signature": "import type { NumberClassificationResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "NumberClassificationResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"number-classification\""
          },
          {
            "name": "value",
            "type": "number"
          },
          {
            "name": "exact",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "inN",
            "type": "boolean"
          },
          {
            "name": "inNStar",
            "type": "boolean"
          },
          {
            "name": "inZ",
            "type": "boolean"
          },
          {
            "name": "inQ",
            "type": "boolean"
          },
          {
            "name": "inR",
            "type": "boolean"
          },
          {
            "name": "isIrrational",
            "type": "boolean"
          },
          {
            "name": "isEven",
            "type": "boolean | null"
          },
          {
            "name": "isOdd",
            "type": "boolean | null"
          },
          {
            "name": "isPrime",
            "type": "boolean | null"
          },
          {
            "name": "isPerfectSquare",
            "type": "boolean | null"
          },
          {
            "name": "sets",
            "type": "readonly NumberSetId[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { NumberClassificationResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-simplifyradicaloptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SimplifyRadicalOptions",
      "title": "SimplifyRadicalOptions (fastcalc)",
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
        "targetObject": "SimplifyRadicalOptions"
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
        "signature": "import type { SimplifyRadicalOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SimplifyRadicalOptions",
        "fields": [
          {
            "name": "index",
            "type": "2 | 3 | undefined",
            "optional": true
          },
          {
            "name": "coeff",
            "type": "NumberInput | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SimplifyRadicalOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-radicalresult",
      "groupId": "fastcalc-sdk-types",
      "name": "RadicalResult",
      "title": "RadicalResult (fastcalc)",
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
        "targetObject": "RadicalResult"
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
        "signature": "import type { RadicalResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RadicalResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"radical\""
          },
          {
            "name": "index",
            "type": "2 | 3"
          },
          {
            "name": "coeff",
            "type": "BigRat"
          },
          {
            "name": "radicand",
            "type": "bigint"
          },
          {
            "name": "isRational",
            "type": "boolean"
          },
          {
            "name": "exact",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "value",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RadicalResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-realinterval",
      "groupId": "fastcalc-sdk-types",
      "name": "RealInterval",
      "title": "RealInterval (fastcalc)",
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
        "targetObject": "RealInterval"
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
        "signature": "import type { RealInterval } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RealInterval",
        "fields": [
          {
            "name": "start",
            "type": "number"
          },
          {
            "name": "end",
            "type": "number"
          },
          {
            "name": "startOpen",
            "type": "boolean"
          },
          {
            "name": "endOpen",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RealInterval } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-realintervalinput",
      "groupId": "fastcalc-sdk-types",
      "name": "RealIntervalInput",
      "title": "RealIntervalInput (fastcalc)",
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
        "targetObject": "RealIntervalInput"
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
        "signature": "import type { RealIntervalInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RealIntervalInput",
        "fields": [
          {
            "name": "start",
            "type": "number"
          },
          {
            "name": "end",
            "type": "number"
          },
          {
            "name": "startOpen",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "endOpen",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RealIntervalInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createintervalsetoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateIntervalSetOptions",
      "title": "CreateIntervalSetOptions (fastcalc)",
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
        "targetObject": "CreateIntervalSetOptions"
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
        "signature": "import type { CreateIntervalSetOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateIntervalSetOptions",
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
      "exampleCode": "import type { CreateIntervalSetOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-intervalsetentity",
      "groupId": "fastcalc-sdk-types",
      "name": "IntervalSetEntity",
      "title": "IntervalSetEntity (fastcalc)",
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
        "targetObject": "IntervalSetEntity"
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
        "signature": "import type { IntervalSetEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntervalSetEntity",
        "fields": [
          {
            "name": "intervals",
            "type": "readonly RealInterval[]"
          },
          {
            "name": "isEmpty",
            "type": "boolean"
          },
          {
            "name": "isAllReal",
            "type": "boolean"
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
          },
          {
            "name": "kind",
            "type": "\"interval-set\""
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
      "exampleCode": "import type { IntervalSetEntity } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-intervalsetinput",
      "groupId": "fastcalc-sdk-types",
      "name": "IntervalSetInput",
      "title": "IntervalSetInput (fastcalc)",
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
        "targetObject": "IntervalSetInput"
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
        "signature": "import type { IntervalSetInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntervalSetInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntervalSetInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-intervalopkind",
      "groupId": "fastcalc-sdk-types",
      "name": "IntervalOpKind",
      "title": "IntervalOpKind (fastcalc)",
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
        "targetObject": "IntervalOpKind"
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
        "signature": "import type { IntervalOpKind } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "IntervalOpKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { IntervalOpKind } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-exactevalresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ExactEvalResult",
      "title": "ExactEvalResult (fastcalc)",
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
        "targetObject": "ExactEvalResult"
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
        "signature": "import type { ExactEvalResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExactEvalResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"exact-eval\""
          },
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
            "name": "rat",
            "type": "BigRat | null"
          },
          {
            "name": "isExact",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExactEvalResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-simplifiedexpressionresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SimplifiedExpressionResult",
      "title": "SimplifiedExpressionResult (fastcalc)",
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
        "targetObject": "SimplifiedExpressionResult"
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
        "signature": "import type { SimplifiedExpressionResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SimplifiedExpressionResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"simplified-expression\""
          },
          {
            "name": "expr",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "variables",
            "type": "readonly string[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SimplifiedExpressionResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createpolynomialoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreatePolynomialOptions",
      "title": "CreatePolynomialOptions (fastcalc)",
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
        "targetObject": "CreatePolynomialOptions"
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
        "signature": "import type { CreatePolynomialOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreatePolynomialOptions",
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
            "name": "descending",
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
      "exampleCode": "import type { CreatePolynomialOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polynomialentity",
      "groupId": "fastcalc-sdk-types",
      "name": "PolynomialEntity",
      "title": "PolynomialEntity (fastcalc)",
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
        "targetObject": "PolynomialEntity"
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
        "signature": "import type { PolynomialEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolynomialEntity",
        "fields": [
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "degree",
            "type": "number"
          },
          {
            "name": "isZero",
            "type": "boolean"
          },
          {
            "name": "coefficients",
            "type": "readonly BigRat[]"
          },
          {
            "name": "expr",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "evaluate",
            "type": "(x: number) => number"
          },
          {
            "name": "evaluateExact",
            "type": "(x: NumberInput) => BigRat"
          },
          {
            "name": "kind",
            "type": "\"polynomial\""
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
      "exampleCode": "import type { PolynomialEntity } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polynomialinput",
      "groupId": "fastcalc-sdk-types",
      "name": "PolynomialInput",
      "title": "PolynomialInput (fastcalc)",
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
        "targetObject": "PolynomialInput"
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
        "signature": "import type { PolynomialInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolynomialInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PolynomialInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computepolynomialoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputePolynomialOptions",
      "title": "ComputePolynomialOptions (fastcalc)",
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
        "targetObject": "ComputePolynomialOptions"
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
        "signature": "import type { ComputePolynomialOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputePolynomialOptions",
        "fields": [
          {
            "name": "at",
            "type": "NumberInput | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputePolynomialOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-rationalfactor",
      "groupId": "fastcalc-sdk-types",
      "name": "RationalFactor",
      "title": "RationalFactor (fastcalc)",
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
        "targetObject": "RationalFactor"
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
        "signature": "import type { RationalFactor } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RationalFactor",
        "fields": [
          {
            "name": "factor",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "root",
            "type": "string"
          },
          {
            "name": "multiplicity",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RationalFactor } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-vietasummary",
      "groupId": "fastcalc-sdk-types",
      "name": "VietaSummary",
      "title": "VietaSummary (fastcalc)",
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
        "targetObject": "VietaSummary"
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
        "signature": "import type { VietaSummary } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VietaSummary",
        "fields": [
          {
            "name": "sumOfRoots",
            "type": "string"
          },
          {
            "name": "productOfRoots",
            "type": "string"
          },
          {
            "name": "elementarySymmetric",
            "type": "readonly string[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { VietaSummary } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polynomialanalysisresult",
      "groupId": "fastcalc-sdk-types",
      "name": "PolynomialAnalysisResult",
      "title": "PolynomialAnalysisResult (fastcalc)",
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
        "targetObject": "PolynomialAnalysisResult"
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
        "signature": "import type { PolynomialAnalysisResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolynomialAnalysisResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"polynomial-analysis\""
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "degree",
            "type": "number"
          },
          {
            "name": "isZero",
            "type": "boolean"
          },
          {
            "name": "leadingCoeff",
            "type": "string"
          },
          {
            "name": "coefficients",
            "type": "readonly string[]"
          },
          {
            "name": "expr",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "derivative",
            "type": "PolynomialEntity"
          },
          {
            "name": "antiderivative",
            "type": "PolynomialEntity"
          },
          {
            "name": "rationalRoots",
            "type": "readonly string[]"
          },
          {
            "name": "rationalFactors",
            "type": "readonly RationalFactor[]"
          },
          {
            "name": "remainderFactor",
            "type": "string | null"
          },
          {
            "name": "vieta",
            "type": "VietaSummary | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PolynomialAnalysisResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polynomialopkind",
      "groupId": "fastcalc-sdk-types",
      "name": "PolynomialOpKind",
      "title": "PolynomialOpKind (fastcalc)",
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
        "targetObject": "PolynomialOpKind"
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
        "signature": "import type { PolynomialOpKind } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolynomialOpKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PolynomialOpKind } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-polynomialopresult",
      "groupId": "fastcalc-sdk-types",
      "name": "PolynomialOpResult",
      "title": "PolynomialOpResult (fastcalc)",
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
        "targetObject": "PolynomialOpResult"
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
        "signature": "import type { PolynomialOpResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PolynomialOpResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"polynomial-op\""
          },
          {
            "name": "op",
            "type": "PolynomialOpKind"
          },
          {
            "name": "result",
            "type": "PolynomialEntity | undefined",
            "optional": true
          },
          {
            "name": "quotient",
            "type": "PolynomialEntity | undefined",
            "optional": true
          },
          {
            "name": "remainder",
            "type": "PolynomialEntity | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PolynomialOpResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-exactscalar",
      "groupId": "fastcalc-sdk-types",
      "name": "ExactScalar",
      "title": "ExactScalar (fastcalc)",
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
        "targetObject": "ExactScalar"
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
        "signature": "import type { ExactScalar } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExactScalar",
        "fields": [
          {
            "name": "exact",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "value",
            "type": "number"
          },
          {
            "name": "rat",
            "type": "BigRat | null"
          },
          {
            "name": "isExact",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExactScalar } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-equationtype",
      "groupId": "fastcalc-sdk-types",
      "name": "EquationType",
      "title": "EquationType (fastcalc)",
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
        "targetObject": "EquationType"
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
        "signature": "import type { EquationType } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "EquationType",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { EquationType } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-equationsolutionstatus",
      "groupId": "fastcalc-sdk-types",
      "name": "EquationSolutionStatus",
      "title": "EquationSolutionStatus (fastcalc)",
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
        "targetObject": "EquationSolutionStatus"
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
        "signature": "import type { EquationSolutionStatus } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "EquationSolutionStatus",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { EquationSolutionStatus } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-quadraticspec",
      "groupId": "fastcalc-sdk-types",
      "name": "QuadraticSpec",
      "title": "QuadraticSpec (fastcalc)",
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
        "targetObject": "QuadraticSpec"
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
        "signature": "import type { QuadraticSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "QuadraticSpec",
        "fields": [
          {
            "name": "a",
            "type": "NumberInput"
          },
          {
            "name": "b",
            "type": "NumberInput"
          },
          {
            "name": "c",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "degree",
            "type": "1 | 2 | 4 | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { QuadraticSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solveequationoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SolveEquationOptions",
      "title": "SolveEquationOptions (fastcalc)",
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
        "targetObject": "SolveEquationOptions"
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
        "signature": "import type { SolveEquationOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolveEquationOptions",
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
      "exampleCode": "import type { SolveEquationOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-equationvietaresult",
      "groupId": "fastcalc-sdk-types",
      "name": "EquationVietaResult",
      "title": "EquationVietaResult (fastcalc)",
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
        "targetObject": "EquationVietaResult"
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
        "signature": "import type { EquationVietaResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "EquationVietaResult",
        "fields": [
          {
            "name": "sumOfRoots",
            "type": "ExactScalar"
          },
          {
            "name": "productOfRoots",
            "type": "ExactScalar"
          },
          {
            "name": "signAnalysis",
            "type": "\"complex-roots\" | \"both-positive\" | \"both-negative\" | \"opposite-signs\" | \"one-zero-one-positive\" | \"one-zero-one-negative\" | \"both-zero\""
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { EquationVietaResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-equationsolveresult",
      "groupId": "fastcalc-sdk-types",
      "name": "EquationSolveResult",
      "title": "EquationSolveResult (fastcalc)",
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
        "targetObject": "EquationSolveResult"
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
        "signature": "import type { EquationSolveResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "EquationSolveResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"equation-solution\""
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "equationType",
            "type": "EquationType"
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
          },
          {
            "name": "discriminant",
            "type": "ExactScalar | undefined",
            "optional": true
          },
          {
            "name": "vieta",
            "type": "EquationVietaResult | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { EquationSolveResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solveinequalityoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SolveInequalityOptions",
      "title": "SolveInequalityOptions (fastcalc)",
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
        "targetObject": "SolveInequalityOptions"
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
        "signature": "import type { SolveInequalityOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolveInequalityOptions",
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
      "exampleCode": "import type { SolveInequalityOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-inequalitysignsegment",
      "groupId": "fastcalc-sdk-types",
      "name": "InequalitySignSegment",
      "title": "InequalitySignSegment (fastcalc)",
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
        "targetObject": "InequalitySignSegment"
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
        "signature": "import type { InequalitySignSegment } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InequalitySignSegment",
        "fields": [
          {
            "name": "interval",
            "type": "RealInterval"
          },
          {
            "name": "sign",
            "type": "\"undefined\" | \"+\" | \"-\" | \"0\""
          },
          {
            "name": "included",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InequalitySignSegment } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-inequalitysolveresult",
      "groupId": "fastcalc-sdk-types",
      "name": "InequalitySolveResult",
      "title": "InequalitySolveResult (fastcalc)",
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
        "targetObject": "InequalitySolveResult"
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
        "signature": "import type { InequalitySolveResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InequalitySolveResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"inequality-solution\""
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
      "exampleCode": "import type { InequalitySolveResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearsystemmatrixspec",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearSystemMatrixSpec",
      "title": "LinearSystemMatrixSpec (fastcalc)",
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
        "targetObject": "LinearSystemMatrixSpec"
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
        "signature": "import type { LinearSystemMatrixSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearSystemMatrixSpec",
        "fields": [
          {
            "name": "A",
            "type": "readonly (readonly NumberInput[])[]"
          },
          {
            "name": "b",
            "type": "readonly NumberInput[]"
          },
          {
            "name": "variables",
            "type": "readonly string[] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearSystemMatrixSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solvesystemoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SolveSystemOptions",
      "title": "SolveSystemOptions (fastcalc)",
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
        "targetObject": "SolveSystemOptions"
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
        "signature": "import type { SolveSystemOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolveSystemOptions",
        "fields": [
          {
            "name": "variables",
            "type": "readonly string[] | undefined",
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
      "exampleCode": "import type { SolveSystemOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-systemtype",
      "groupId": "fastcalc-sdk-types",
      "name": "SystemType",
      "title": "SystemType (fastcalc)",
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
        "targetObject": "SystemType"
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
        "signature": "import type { SystemType } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SystemType",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SystemType } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-systemsolveresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SystemSolveResult",
      "title": "SystemSolveResult (fastcalc)",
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
        "targetObject": "SystemSolveResult"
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
        "signature": "import type { SystemSolveResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SystemSolveResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"system-solution\""
          },
          {
            "name": "systemType",
            "type": "SystemType"
          },
          {
            "name": "variables",
            "type": "readonly string[]"
          },
          {
            "name": "status",
            "type": "EquationSolutionStatus"
          },
          {
            "name": "solutions",
            "type": "readonly Readonly<Record<string, ExactScalar>>[]"
          },
          {
            "name": "tupleValues",
            "type": "readonly (readonly number[])[]"
          },
          {
            "name": "determinants",
            "type": "Readonly<{ D: ExactScalar; Dx: ExactScalar; Dy: ExactScalar; }> | undefined",
            "optional": true
          },
          {
            "name": "parametricForm",
            "type": "readonly string[] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SystemSolveResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-coord2dpointinput",
      "groupId": "fastcalc-sdk-types",
      "name": "Coord2DPointInput",
      "title": "Coord2DPointInput (fastcalc)",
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
        "targetObject": "Coord2DPointInput"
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
        "signature": "import type { Coord2DPointInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Coord2DPointInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Coord2DPointInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-coord2dinput",
      "groupId": "fastcalc-sdk-types",
      "name": "Coord2DInput",
      "title": "Coord2DInput (fastcalc)",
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
        "targetObject": "Coord2DInput"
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
        "signature": "import type { Coord2DInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Coord2DInput",
        "fields": [
          {
            "name": "points",
            "type": "readonly Coord2DPointInput[] | undefined",
            "optional": true
          },
          {
            "name": "A",
            "type": "Coord2DPointInput | undefined",
            "optional": true
          },
          {
            "name": "B",
            "type": "Coord2DPointInput | undefined",
            "optional": true
          },
          {
            "name": "C",
            "type": "Coord2DPointInput | undefined",
            "optional": true
          },
          {
            "name": "u",
            "type": "Coord2DPointInput | undefined",
            "optional": true
          },
          {
            "name": "v",
            "type": "Coord2DPointInput | undefined",
            "optional": true
          },
          {
            "name": "ratio",
            "type": "NumberInput | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Coord2DInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computecoord2doptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeCoord2DOptions",
      "title": "ComputeCoord2DOptions (fastcalc)",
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
        "targetObject": "ComputeCoord2DOptions"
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
        "signature": "import type { ComputeCoord2DOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeCoord2DOptions",
        "fields": [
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
      "exampleCode": "import type { ComputeCoord2DOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-coord2dexactpoint",
      "groupId": "fastcalc-sdk-types",
      "name": "Coord2DExactPoint",
      "title": "Coord2DExactPoint (fastcalc)",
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
        "targetObject": "Coord2DExactPoint"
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
        "signature": "import type { Coord2DExactPoint } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Coord2DExactPoint",
        "fields": [
          {
            "name": "coords",
            "type": "Point2D"
          },
          {
            "name": "x",
            "type": "ExactScalar"
          },
          {
            "name": "y",
            "type": "ExactScalar"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Coord2DExactPoint } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-coord2dlinesummary",
      "groupId": "fastcalc-sdk-types",
      "name": "Coord2DLineSummary",
      "title": "Coord2DLineSummary (fastcalc)",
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
        "targetObject": "Coord2DLineSummary"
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
        "signature": "import type { Coord2DLineSummary } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Coord2DLineSummary",
        "fields": [
          {
            "name": "a",
            "type": "ExactScalar"
          },
          {
            "name": "b",
            "type": "ExactScalar"
          },
          {
            "name": "c",
            "type": "ExactScalar"
          },
          {
            "name": "slope",
            "type": "ExactScalar | null"
          },
          {
            "name": "intercept",
            "type": "ExactScalar | null"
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
      "exampleCode": "import type { Coord2DLineSummary } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-coord2dresult",
      "groupId": "fastcalc-sdk-types",
      "name": "Coord2DResult",
      "title": "Coord2DResult (fastcalc)",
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
        "targetObject": "Coord2DResult"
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
        "signature": "import type { Coord2DResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "Coord2DResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"coord-2d\""
          },
          {
            "name": "vectorAB",
            "type": "Readonly<{ x: ExactScalar; y: ExactScalar; coords: Point2D; }> | undefined",
            "optional": true
          },
          {
            "name": "distance",
            "type": "ExactScalar | undefined",
            "optional": true
          },
          {
            "name": "distanceSquared",
            "type": "ExactScalar | undefined",
            "optional": true
          },
          {
            "name": "midpoint",
            "type": "Coord2DExactPoint | undefined",
            "optional": true
          },
          {
            "name": "divisionPoint",
            "type": "Coord2DExactPoint | undefined",
            "optional": true
          },
          {
            "name": "lineThroughAB",
            "type": "Coord2DLineSummary | undefined",
            "optional": true
          },
          {
            "name": "perpendicularBisector",
            "type": "Coord2DLineSummary | undefined",
            "optional": true
          },
          {
            "name": "centroid",
            "type": "Coord2DExactPoint | undefined",
            "optional": true
          },
          {
            "name": "collinear",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "triangleArea",
            "type": "ExactScalar | undefined",
            "optional": true
          },
          {
            "name": "trianglePerimeter",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "distanceCToLineAB",
            "type": "ExactScalar | undefined",
            "optional": true
          },
          {
            "name": "triangleKind",
            "type": "\"degenerate\" | \"equilateral\" | \"right-isosceles\" | \"right\" | \"isosceles\" | \"scalene\" | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { Coord2DResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lineparabolainput",
      "groupId": "fastcalc-sdk-types",
      "name": "LineParabolaInput",
      "title": "LineParabolaInput (fastcalc)",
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
        "targetObject": "LineParabolaInput"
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
        "signature": "import type { LineParabolaInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineParabolaInput",
        "fields": [
          {
            "name": "parabola",
            "type": "string"
          },
          {
            "name": "line",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LineParabolaInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lineparabolaoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "LineParabolaOptions",
      "title": "LineParabolaOptions (fastcalc)",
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
        "targetObject": "LineParabolaOptions"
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
        "signature": "import type { LineParabolaOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineParabolaOptions",
        "fields": [
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "param",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "vietaCondition",
            "type": "string | undefined",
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
      "exampleCode": "import type { LineParabolaOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lineparabolarelation",
      "groupId": "fastcalc-sdk-types",
      "name": "LineParabolaRelation",
      "title": "LineParabolaRelation (fastcalc)",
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
        "targetObject": "LineParabolaRelation"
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
        "signature": "import type { LineParabolaRelation } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineParabolaRelation",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LineParabolaRelation } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lineparabolaparamtangentcase",
      "groupId": "fastcalc-sdk-types",
      "name": "LineParabolaParamTangentCase",
      "title": "LineParabolaParamTangentCase (fastcalc)",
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
        "targetObject": "LineParabolaParamTangentCase"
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
        "signature": "import type { LineParabolaParamTangentCase } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineParabolaParamTangentCase",
        "fields": [
          {
            "name": "paramValue",
            "type": "ExactScalar"
          },
          {
            "name": "point",
            "type": "Coord2DExactPoint"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LineParabolaParamTangentCase } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lineparabolaparamanalysis",
      "groupId": "fastcalc-sdk-types",
      "name": "LineParabolaParamAnalysis",
      "title": "LineParabolaParamAnalysis (fastcalc)",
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
        "targetObject": "LineParabolaParamAnalysis"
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
        "signature": "import type { LineParabolaParamAnalysis } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineParabolaParamAnalysis",
        "fields": [
          {
            "name": "param",
            "type": "string"
          },
          {
            "name": "aCoeffExpr",
            "type": "string"
          },
          {
            "name": "bCoeffExpr",
            "type": "string"
          },
          {
            "name": "cCoeffExpr",
            "type": "string"
          },
          {
            "name": "discriminantExpr",
            "type": "string"
          },
          {
            "name": "discriminantLatex",
            "type": "string"
          },
          {
            "name": "nonDegenerate",
            "type": "IntervalSetEntity"
          },
          {
            "name": "twoIntersections",
            "type": "IntervalSetEntity"
          },
          {
            "name": "tangentValues",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "tangentPoints",
            "type": "readonly LineParabolaParamTangentCase[]"
          },
          {
            "name": "disjoint",
            "type": "IntervalSetEntity"
          },
          {
            "name": "vietaSumExpr",
            "type": "string | null"
          },
          {
            "name": "vietaProductExpr",
            "type": "string | null"
          },
          {
            "name": "conditionSatisfied",
            "type": "IntervalSetEntity | readonly ExactScalar[] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LineParabolaParamAnalysis } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-lineparabolaresult",
      "groupId": "fastcalc-sdk-types",
      "name": "LineParabolaResult",
      "title": "LineParabolaResult (fastcalc)",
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
        "targetObject": "LineParabolaResult"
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
        "signature": "import type { LineParabolaResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LineParabolaResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"line-parabola-relation\""
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "param",
            "type": "string | null"
          },
          {
            "name": "isParametric",
            "type": "boolean"
          },
          {
            "name": "intersectionEquation",
            "type": "string"
          },
          {
            "name": "intersectionLatex",
            "type": "string"
          },
          {
            "name": "relation",
            "type": "LineParabolaRelation"
          },
          {
            "name": "discriminant",
            "type": "ExactScalar | undefined",
            "optional": true
          },
          {
            "name": "intersections",
            "type": "readonly Coord2DExactPoint[]"
          },
          {
            "name": "tangentPoint",
            "type": "Coord2DExactPoint | undefined",
            "optional": true
          },
          {
            "name": "vieta",
            "type": "EquationVietaResult | undefined",
            "optional": true
          },
          {
            "name": "parametricAnalysis",
            "type": "LineParabolaParamAnalysis | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LineParabolaResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-algebraicextremumoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "AlgebraicExtremumOptions",
      "title": "AlgebraicExtremumOptions (fastcalc)",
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
        "targetObject": "AlgebraicExtremumOptions"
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
        "signature": "import type { AlgebraicExtremumOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AlgebraicExtremumOptions",
        "fields": [
          {
            "name": "variables",
            "type": "readonly string[] | undefined",
            "optional": true
          },
          {
            "name": "constraints",
            "type": "readonly string[] | undefined",
            "optional": true
          },
          {
            "name": "kind",
            "type": "\"both\" | \"auto\" | \"min\" | \"max\" | undefined",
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
      "exampleCode": "import type { AlgebraicExtremumOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-extremumboundresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ExtremumBoundResult",
      "title": "ExtremumBoundResult (fastcalc)",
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
        "targetObject": "ExtremumBoundResult"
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
        "signature": "import type { ExtremumBoundResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ExtremumBoundResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"min\" | \"max\""
          },
          {
            "name": "value",
            "type": "ExactScalar"
          },
          {
            "name": "attainedAt",
            "type": "readonly Readonly<Record<string, ExactScalar>>[]"
          },
          {
            "name": "equalityCondition",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ExtremumBoundResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-algebraicextremumresult",
      "groupId": "fastcalc-sdk-types",
      "name": "AlgebraicExtremumResult",
      "title": "AlgebraicExtremumResult (fastcalc)",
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
        "targetObject": "AlgebraicExtremumResult"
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
        "signature": "import type { AlgebraicExtremumResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AlgebraicExtremumResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"algebraic-extremum\""
          },
          {
            "name": "expr",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "variables",
            "type": "readonly string[]"
          },
          {
            "name": "method",
            "type": "\"completing-square\" | \"sos-quadratic\" | \"rational-delta\" | \"am-gm\" | \"abs-piecewise\" | \"derivative\""
          },
          {
            "name": "domain",
            "type": "IntervalSetEntity | null"
          },
          {
            "name": "canonicalForm",
            "type": "string"
          },
          {
            "name": "canonicalLatex",
            "type": "string"
          },
          {
            "name": "min",
            "type": "ExtremumBoundResult | null"
          },
          {
            "name": "max",
            "type": "ExtremumBoundResult | null"
          },
          {
            "name": "unboundedBelow",
            "type": "boolean"
          },
          {
            "name": "unboundedAbove",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AlgebraicExtremumResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-inequalitytemplatespec",
      "groupId": "fastcalc-sdk-types",
      "name": "InequalityTemplateSpec",
      "title": "InequalityTemplateSpec (fastcalc)",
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
        "targetObject": "InequalityTemplateSpec"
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
        "signature": "import type { InequalityTemplateSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InequalityTemplateSpec",
        "fields": [
          {
            "name": "theorem",
            "type": "\"am-gm\" | \"cauchy-schwarz\" | \"engel\""
          },
          {
            "name": "terms",
            "type": "readonly NumberInput[] | undefined",
            "optional": true
          },
          {
            "name": "weights",
            "type": "readonly NumberInput[] | undefined",
            "optional": true
          },
          {
            "name": "a",
            "type": "readonly NumberInput[] | undefined",
            "optional": true
          },
          {
            "name": "b",
            "type": "readonly NumberInput[] | undefined",
            "optional": true
          },
          {
            "name": "numerators",
            "type": "readonly NumberInput[] | undefined",
            "optional": true
          },
          {
            "name": "denominators",
            "type": "readonly NumberInput[] | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InequalityTemplateSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-verifyinequalityoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "VerifyInequalityOptions",
      "title": "VerifyInequalityOptions (fastcalc)",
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
        "targetObject": "VerifyInequalityOptions"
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
        "signature": "import type { VerifyInequalityOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VerifyInequalityOptions",
        "fields": [
          {
            "name": "variables",
            "type": "readonly string[] | undefined",
            "optional": true
          },
          {
            "name": "constraints",
            "type": "readonly string[] | undefined",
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
      "exampleCode": "import type { VerifyInequalityOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-inequalityproofmethod",
      "groupId": "fastcalc-sdk-types",
      "name": "InequalityProofMethod",
      "title": "InequalityProofMethod (fastcalc)",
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
        "targetObject": "InequalityProofMethod"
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
        "signature": "import type { InequalityProofMethod } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "InequalityProofMethod",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { InequalityProofMethod } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-verifyinequalityresult",
      "groupId": "fastcalc-sdk-types",
      "name": "VerifyInequalityResult",
      "title": "VerifyInequalityResult (fastcalc)",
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
        "targetObject": "VerifyInequalityResult"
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
        "signature": "import type { VerifyInequalityResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VerifyInequalityResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"inequality-verification\""
          },
          {
            "name": "holds",
            "type": "boolean"
          },
          {
            "name": "strict",
            "type": "boolean"
          },
          {
            "name": "method",
            "type": "InequalityProofMethod"
          },
          {
            "name": "lhsExpr",
            "type": "string"
          },
          {
            "name": "rhsExpr",
            "type": "string"
          },
          {
            "name": "differenceExpr",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "sosDecomposition",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "sosLatex",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "equalityConditions",
            "type": "readonly string[]"
          },
          {
            "name": "counterexample",
            "type": "Readonly<Record<string, number>> | undefined",
            "optional": true
          },
          {
            "name": "counterexampleDiff",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "evaluatedBounds",
            "type": "Readonly<{ lhs: ExactScalar; rhs: ExactScalar; }> | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { VerifyInequalityResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-graphtransformspec",
      "groupId": "fastcalc-sdk-types",
      "name": "GraphTransformSpec",
      "title": "GraphTransformSpec (fastcalc)",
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
        "targetObject": "GraphTransformSpec"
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
        "signature": "import type { GraphTransformSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "GraphTransformSpec",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { GraphTransformSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-transforminput",
      "groupId": "fastcalc-sdk-types",
      "name": "TransformInput",
      "title": "TransformInput (fastcalc)",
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
        "targetObject": "TransformInput"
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
        "signature": "import type { TransformInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TransformInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TransformInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-domainconditionkind",
      "groupId": "fastcalc-sdk-types",
      "name": "DomainConditionKind",
      "title": "DomainConditionKind (fastcalc)",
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
        "targetObject": "DomainConditionKind"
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
        "signature": "import type { DomainConditionKind } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DomainConditionKind",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DomainConditionKind } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-domaincondition",
      "groupId": "fastcalc-sdk-types",
      "name": "DomainCondition",
      "title": "DomainCondition (fastcalc)",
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
        "targetObject": "DomainCondition"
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
        "signature": "import type { DomainCondition } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DomainCondition",
        "fields": [
          {
            "name": "kind",
            "type": "DomainConditionKind"
          },
          {
            "name": "targetExpr",
            "type": "string"
          },
          {
            "name": "conditionExpr",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DomainCondition } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computerangeoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeRangeOptions",
      "title": "ComputeRangeOptions (fastcalc)",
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
        "targetObject": "ComputeRangeOptions"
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
        "signature": "import type { ComputeRangeOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeRangeOptions",
        "fields": [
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
          },
          {
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ComputeRangeOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-rangeanalysismethod",
      "groupId": "fastcalc-sdk-types",
      "name": "RangeAnalysisMethod",
      "title": "RangeAnalysisMethod (fastcalc)",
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
        "targetObject": "RangeAnalysisMethod"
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
        "signature": "import type { RangeAnalysisMethod } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RangeAnalysisMethod",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RangeAnalysisMethod } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-rangeresult",
      "groupId": "fastcalc-sdk-types",
      "name": "RangeResult",
      "title": "RangeResult (fastcalc)",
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
        "targetObject": "RangeResult"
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
        "signature": "import type { RangeResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "RangeResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"range-analysis\""
          },
          {
            "name": "isExact",
            "type": "boolean"
          },
          {
            "name": "method",
            "type": "RangeAnalysisMethod"
          },
          {
            "name": "domain",
            "type": "IntervalSetEntity"
          },
          {
            "name": "rangeSet",
            "type": "IntervalSetEntity"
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
            "name": "min",
            "type": "ExactScalar | null"
          },
          {
            "name": "max",
            "type": "ExactScalar | null"
          },
          {
            "name": "contains",
            "type": "(y: number) => boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { RangeResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-quadraticsignrelation",
      "groupId": "fastcalc-sdk-types",
      "name": "QuadraticSignRelation",
      "title": "QuadraticSignRelation (fastcalc)",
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
        "targetObject": "QuadraticSignRelation"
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
        "signature": "import type { QuadraticSignRelation } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "QuadraticSignRelation",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { QuadraticSignRelation } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-quadraticsignconditioninput",
      "groupId": "fastcalc-sdk-types",
      "name": "QuadraticSignConditionInput",
      "title": "QuadraticSignConditionInput (fastcalc)",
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
        "targetObject": "QuadraticSignConditionInput"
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
        "signature": "import type { QuadraticSignConditionInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "QuadraticSignConditionInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { QuadraticSignConditionInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-quadraticsigntarget",
      "groupId": "fastcalc-sdk-types",
      "name": "QuadraticSignTarget",
      "title": "QuadraticSignTarget (fastcalc)",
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
        "targetObject": "QuadraticSignTarget"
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
        "signature": "import type { QuadraticSignTarget } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "QuadraticSignTarget",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { QuadraticSignTarget } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-quadraticsignconditionoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "QuadraticSignConditionOptions",
      "title": "QuadraticSignConditionOptions (fastcalc)",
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
        "targetObject": "QuadraticSignConditionOptions"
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
        "signature": "import type { QuadraticSignConditionOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "QuadraticSignConditionOptions",
        "fields": [
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "param",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "condition",
            "type": "QuadraticSignConditionInput | undefined",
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
      "exampleCode": "import type { QuadraticSignConditionOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-quadraticdegeneratecase",
      "groupId": "fastcalc-sdk-types",
      "name": "QuadraticDegenerateCase",
      "title": "QuadraticDegenerateCase (fastcalc)",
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
        "targetObject": "QuadraticDegenerateCase"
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
        "signature": "import type { QuadraticDegenerateCase } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "QuadraticDegenerateCase",
        "fields": [
          {
            "name": "paramValue",
            "type": "ExactScalar"
          },
          {
            "name": "bValue",
            "type": "ExactScalar"
          },
          {
            "name": "cValue",
            "type": "ExactScalar"
          },
          {
            "name": "holdsForAllReal",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { QuadraticDegenerateCase } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-quadraticsignconditionresult",
      "groupId": "fastcalc-sdk-types",
      "name": "QuadraticSignConditionResult",
      "title": "QuadraticSignConditionResult (fastcalc)",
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
        "targetObject": "QuadraticSignConditionResult"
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
        "signature": "import type { QuadraticSignConditionResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "QuadraticSignConditionResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"quadratic-sign-condition\""
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "param",
            "type": "string | null"
          },
          {
            "name": "isParametric",
            "type": "boolean"
          },
          {
            "name": "condition",
            "type": "QuadraticSignRelation"
          },
          {
            "name": "aCoeffExpr",
            "type": "string"
          },
          {
            "name": "bCoeffExpr",
            "type": "string"
          },
          {
            "name": "cCoeffExpr",
            "type": "string"
          },
          {
            "name": "discriminantExpr",
            "type": "string"
          },
          {
            "name": "discriminantLatex",
            "type": "string"
          },
          {
            "name": "reducedDiscriminantExpr",
            "type": "string | null"
          },
          {
            "name": "satisfied",
            "type": "boolean"
          },
          {
            "name": "quadraticCase",
            "type": "IntervalSetEntity"
          },
          {
            "name": "degenerateCases",
            "type": "readonly QuadraticDegenerateCase[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { QuadraticSignConditionResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearconstraintop",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearConstraintOp",
      "title": "LinearConstraintOp (fastcalc)",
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
        "targetObject": "LinearConstraintOp"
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
        "signature": "import type { LinearConstraintOp } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearConstraintOp",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearConstraintOp } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearhalfplanespec",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearHalfPlaneSpec",
      "title": "LinearHalfPlaneSpec (fastcalc)",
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
        "targetObject": "LinearHalfPlaneSpec"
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
        "signature": "import type { LinearHalfPlaneSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearHalfPlaneSpec",
        "fields": [
          {
            "name": "a",
            "type": "NumberInput"
          },
          {
            "name": "b",
            "type": "NumberInput"
          },
          {
            "name": "op",
            "type": "LinearConstraintOp"
          },
          {
            "name": "c",
            "type": "NumberInput"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearHalfPlaneSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearconstraintinput",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearConstraintInput",
      "title": "LinearConstraintInput (fastcalc)",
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
        "targetObject": "LinearConstraintInput"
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
        "signature": "import type { LinearConstraintInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearConstraintInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearConstraintInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearfeasibleregionoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearFeasibleRegionOptions",
      "title": "LinearFeasibleRegionOptions (fastcalc)",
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
        "targetObject": "LinearFeasibleRegionOptions"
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
        "signature": "import type { LinearFeasibleRegionOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearFeasibleRegionOptions",
        "fields": [
          {
            "name": "variables",
            "type": "readonly [string, string] | undefined",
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
      "exampleCode": "import type { LinearFeasibleRegionOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearrecessionray",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearRecessionRay",
      "title": "LinearRecessionRay (fastcalc)",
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
        "targetObject": "LinearRecessionRay"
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
        "signature": "import type { LinearRecessionRay } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearRecessionRay",
        "fields": [
          {
            "name": "dx",
            "type": "ExactScalar"
          },
          {
            "name": "dy",
            "type": "ExactScalar"
          },
          {
            "name": "coords",
            "type": "Point2D"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearRecessionRay } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearfeasibleedge",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearFeasibleEdge",
      "title": "LinearFeasibleEdge (fastcalc)",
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
        "targetObject": "LinearFeasibleEdge"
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
        "signature": "import type { LinearFeasibleEdge } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearFeasibleEdge",
        "fields": [
          {
            "name": "from",
            "type": "Coord2DExactPoint"
          },
          {
            "name": "to",
            "type": "Coord2DExactPoint"
          },
          {
            "name": "strict",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearFeasibleEdge } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-feasibleregionstatus",
      "groupId": "fastcalc-sdk-types",
      "name": "FeasibleRegionStatus",
      "title": "FeasibleRegionStatus (fastcalc)",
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
        "targetObject": "FeasibleRegionStatus"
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
        "signature": "import type { FeasibleRegionStatus } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "FeasibleRegionStatus",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { FeasibleRegionStatus } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearfeasibleregionresult",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearFeasibleRegionResult",
      "title": "LinearFeasibleRegionResult (fastcalc)",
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
        "targetObject": "LinearFeasibleRegionResult"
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
        "signature": "import type { LinearFeasibleRegionResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearFeasibleRegionResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"linear-feasible-region\""
          },
          {
            "name": "variables",
            "type": "readonly [string, string]"
          },
          {
            "name": "status",
            "type": "FeasibleRegionStatus"
          },
          {
            "name": "isFeasible",
            "type": "boolean"
          },
          {
            "name": "isBounded",
            "type": "boolean"
          },
          {
            "name": "hasStrictBoundaries",
            "type": "boolean"
          },
          {
            "name": "vertices",
            "type": "readonly Coord2DExactPoint[]"
          },
          {
            "name": "edges",
            "type": "readonly LinearFeasibleEdge[]"
          },
          {
            "name": "recessionRays",
            "type": "readonly LinearRecessionRay[]"
          },
          {
            "name": "area",
            "type": "ExactScalar | null"
          },
          {
            "name": "xBounds",
            "type": "readonly [ExactScalar | null, ExactScalar | null]"
          },
          {
            "name": "yBounds",
            "type": "readonly [ExactScalar | null, ExactScalar | null]"
          },
          {
            "name": "contains",
            "type": "(x: number, y: number) => boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearFeasibleRegionResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearprogramgoal",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearProgramGoal",
      "title": "LinearProgramGoal (fastcalc)",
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
        "targetObject": "LinearProgramGoal"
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
        "signature": "import type { LinearProgramGoal } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearProgramGoal",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearProgramGoal } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearobjectiveinput",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearObjectiveInput",
      "title": "LinearObjectiveInput (fastcalc)",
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
        "targetObject": "LinearObjectiveInput"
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
        "signature": "import type { LinearObjectiveInput } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearObjectiveInput",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearObjectiveInput } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearprogram2dspec",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearProgram2DSpec",
      "title": "LinearProgram2DSpec (fastcalc)",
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
        "targetObject": "LinearProgram2DSpec"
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
        "signature": "import type { LinearProgram2DSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearProgram2DSpec",
        "fields": [
          {
            "name": "objective",
            "type": "LinearObjectiveInput"
          },
          {
            "name": "constraints",
            "type": "readonly LinearConstraintInput[]"
          },
          {
            "name": "goal",
            "type": "LinearProgramGoal | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearProgram2DSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearprogram2doptions",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearProgram2DOptions",
      "title": "LinearProgram2DOptions (fastcalc)",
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
        "targetObject": "LinearProgram2DOptions"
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
        "signature": "import type { LinearProgram2DOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearProgram2DOptions",
        "fields": [
          {
            "name": "variables",
            "type": "readonly [string, string] | undefined",
            "optional": true
          },
          {
            "name": "goal",
            "type": "LinearProgramGoal | undefined",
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
      "exampleCode": "import type { LinearProgram2DOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearvertexevaluation",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearVertexEvaluation",
      "title": "LinearVertexEvaluation (fastcalc)",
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
        "targetObject": "LinearVertexEvaluation"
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
        "signature": "import type { LinearVertexEvaluation } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearVertexEvaluation",
        "fields": [
          {
            "name": "point",
            "type": "Coord2DExactPoint"
          },
          {
            "name": "value",
            "type": "ExactScalar"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearVertexEvaluation } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearprogramoptimum",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearProgramOptimum",
      "title": "LinearProgramOptimum (fastcalc)",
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
        "targetObject": "LinearProgramOptimum"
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
        "signature": "import type { LinearProgramOptimum } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearProgramOptimum",
        "fields": [
          {
            "name": "kind",
            "type": "\"min\" | \"max\""
          },
          {
            "name": "value",
            "type": "ExactScalar"
          },
          {
            "name": "attained",
            "type": "boolean"
          },
          {
            "name": "optimalVertices",
            "type": "readonly Coord2DExactPoint[]"
          },
          {
            "name": "hasMultipleOptimalSolutions",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearProgramOptimum } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearprogramstatus",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearProgramStatus",
      "title": "LinearProgramStatus (fastcalc)",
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
        "targetObject": "LinearProgramStatus"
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
        "signature": "import type { LinearProgramStatus } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearProgramStatus",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearProgramStatus } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-linearprogram2dresult",
      "groupId": "fastcalc-sdk-types",
      "name": "LinearProgram2DResult",
      "title": "LinearProgram2DResult (fastcalc)",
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
        "targetObject": "LinearProgram2DResult"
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
        "signature": "import type { LinearProgram2DResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "LinearProgram2DResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"linear-program-2d\""
          },
          {
            "name": "variables",
            "type": "readonly [string, string]"
          },
          {
            "name": "objectiveExpr",
            "type": "string"
          },
          {
            "name": "objectiveLatex",
            "type": "string"
          },
          {
            "name": "status",
            "type": "LinearProgramStatus"
          },
          {
            "name": "feasibleRegion",
            "type": "LinearFeasibleRegionResult"
          },
          {
            "name": "vertexEvaluations",
            "type": "readonly LinearVertexEvaluation[]"
          },
          {
            "name": "max",
            "type": "LinearProgramOptimum | null"
          },
          {
            "name": "min",
            "type": "LinearProgramOptimum | null"
          },
          {
            "name": "unboundedAbove",
            "type": "boolean"
          },
          {
            "name": "unboundedBelow",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { LinearProgram2DResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-angleconversionunit",
      "groupId": "fastcalc-sdk-types",
      "name": "AngleConversionUnit",
      "title": "AngleConversionUnit (fastcalc)",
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
        "targetObject": "AngleConversionUnit"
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
        "signature": "import type { AngleConversionUnit } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "AngleConversionUnit",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { AngleConversionUnit } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-convertangledms",
      "groupId": "fastcalc-sdk-types",
      "name": "ConvertAngleDms",
      "title": "ConvertAngleDms (fastcalc)",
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
        "targetObject": "ConvertAngleDms"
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
        "signature": "import type { ConvertAngleDms } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConvertAngleDms",
        "fields": [
          {
            "name": "sign",
            "type": "1 | -1"
          },
          {
            "name": "degrees",
            "type": "number"
          },
          {
            "name": "minutes",
            "type": "number"
          },
          {
            "name": "seconds",
            "type": "number"
          },
          {
            "name": "formatted",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConvertAngleDms } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-convertangletrigvalues",
      "groupId": "fastcalc-sdk-types",
      "name": "ConvertAngleTrigValues",
      "title": "ConvertAngleTrigValues (fastcalc)",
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
        "targetObject": "ConvertAngleTrigValues"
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
        "signature": "import type { ConvertAngleTrigValues } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConvertAngleTrigValues",
        "fields": [
          {
            "name": "sin",
            "type": "ExactScalar"
          },
          {
            "name": "cos",
            "type": "ExactScalar"
          },
          {
            "name": "tan",
            "type": "ExactScalar | null"
          },
          {
            "name": "cot",
            "type": "ExactScalar | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConvertAngleTrigValues } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-convertangleoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ConvertAngleOptions",
      "title": "ConvertAngleOptions (fastcalc)",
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
        "targetObject": "ConvertAngleOptions"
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
        "signature": "import type { ConvertAngleOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConvertAngleOptions",
        "fields": [
          {
            "name": "from",
            "type": "AngleConversionUnit | undefined",
            "optional": true
          },
          {
            "name": "to",
            "type": "AngleConversionUnit | undefined",
            "optional": true
          },
          {
            "name": "normalize",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConvertAngleOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-convertangleresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ConvertAngleResult",
      "title": "ConvertAngleResult (fastcalc)",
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
        "targetObject": "ConvertAngleResult"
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
        "signature": "import type { ConvertAngleResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ConvertAngleResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"angle-conversion\""
          },
          {
            "name": "from",
            "type": "AngleConversionUnit"
          },
          {
            "name": "to",
            "type": "AngleConversionUnit"
          },
          {
            "name": "value",
            "type": "number"
          },
          {
            "name": "radians",
            "type": "number"
          },
          {
            "name": "degrees",
            "type": "number"
          },
          {
            "name": "gradians",
            "type": "number"
          },
          {
            "name": "normalizedRadians",
            "type": "number"
          },
          {
            "name": "normalizedDegrees",
            "type": "number"
          },
          {
            "name": "piMultiple",
            "type": "ExactScalar | null"
          },
          {
            "name": "exact",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "dms",
            "type": "ConvertAngleDms"
          },
          {
            "name": "quadrant",
            "type": "1 | 2 | 3 | 4 | \"axis-positive-x\" | \"axis-positive-y\" | \"axis-negative-x\" | \"axis-negative-y\""
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ConvertAngleResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computeperiodoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputePeriodOptions",
      "title": "ComputePeriodOptions (fastcalc)",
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
        "targetObject": "ComputePeriodOptions"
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
        "signature": "import type { ComputePeriodOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputePeriodOptions",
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
      "exampleCode": "import type { ComputePeriodOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-periodcomponentsummary",
      "groupId": "fastcalc-sdk-types",
      "name": "PeriodComponentSummary",
      "title": "PeriodComponentSummary (fastcalc)",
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
        "targetObject": "PeriodComponentSummary"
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
        "signature": "import type { PeriodComponentSummary } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PeriodComponentSummary",
        "fields": [
          {
            "name": "termExpr",
            "type": "string"
          },
          {
            "name": "period",
            "type": "number"
          },
          {
            "name": "exact",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PeriodComponentSummary } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-periodresult",
      "groupId": "fastcalc-sdk-types",
      "name": "PeriodResult",
      "title": "PeriodResult (fastcalc)",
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
        "targetObject": "PeriodResult"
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
        "signature": "import type { PeriodResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "PeriodResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"period-analysis\""
          },
          {
            "name": "isPeriodic",
            "type": "boolean"
          },
          {
            "name": "isConstant",
            "type": "boolean"
          },
          {
            "name": "isExact",
            "type": "boolean"
          },
          {
            "name": "period",
            "type": "number | null"
          },
          {
            "name": "piMultiple",
            "type": "BigRat | null"
          },
          {
            "name": "exact",
            "type": "string | null"
          },
          {
            "name": "latex",
            "type": "string | null"
          },
          {
            "name": "componentPeriods",
            "type": "readonly PeriodComponentSummary[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { PeriodResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-trigtransformmode",
      "groupId": "fastcalc-sdk-types",
      "name": "TrigTransformMode",
      "title": "TrigTransformMode (fastcalc)",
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
        "targetObject": "TrigTransformMode"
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
        "signature": "import type { TrigTransformMode } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TrigTransformMode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TrigTransformMode } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-trigtransformoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "TrigTransformOptions",
      "title": "TrigTransformOptions (fastcalc)",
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
        "targetObject": "TrigTransformOptions"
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
        "signature": "import type { TrigTransformOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TrigTransformOptions",
        "fields": [
          {
            "name": "mode",
            "type": "TrigTransformMode | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "verifyNumeric",
            "type": "boolean | undefined",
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
      "exampleCode": "import type { TrigTransformOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-trigtransformresult",
      "groupId": "fastcalc-sdk-types",
      "name": "TrigTransformResult",
      "title": "TrigTransformResult (fastcalc)",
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
        "targetObject": "TrigTransformResult"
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
        "signature": "import type { TrigTransformResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TrigTransformResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"trig-transform\""
          },
          {
            "name": "mode",
            "type": "TrigTransformMode"
          },
          {
            "name": "expr",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "isConstant",
            "type": "boolean"
          },
          {
            "name": "exactValue",
            "type": "ExactScalar | null"
          },
          {
            "name": "appliedRules",
            "type": "readonly string[]"
          },
          {
            "name": "verifiedEquivalence",
            "type": "boolean | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TrigTransformResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-trigequationtype",
      "groupId": "fastcalc-sdk-types",
      "name": "TrigEquationType",
      "title": "TrigEquationType (fastcalc)",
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
        "targetObject": "TrigEquationType"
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
        "signature": "import type { TrigEquationType } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TrigEquationType",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TrigEquationType } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-trigequationstatus",
      "groupId": "fastcalc-sdk-types",
      "name": "TrigEquationStatus",
      "title": "TrigEquationStatus (fastcalc)",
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
        "targetObject": "TrigEquationStatus"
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
        "signature": "import type { TrigEquationStatus } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TrigEquationStatus",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TrigEquationStatus } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-trigsolutionfamily",
      "groupId": "fastcalc-sdk-types",
      "name": "TrigSolutionFamily",
      "title": "TrigSolutionFamily (fastcalc)",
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
        "targetObject": "TrigSolutionFamily"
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
        "signature": "import type { TrigSolutionFamily } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TrigSolutionFamily",
        "fields": [
          {
            "name": "baseExpr",
            "type": "string"
          },
          {
            "name": "periodExpr",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          },
          {
            "name": "expr",
            "type": "string"
          },
          {
            "name": "baseValue",
            "type": "number"
          },
          {
            "name": "periodValue",
            "type": "number"
          },
          {
            "name": "paramSymbol",
            "type": "string"
          },
          {
            "name": "sampleAt",
            "type": "(k: number) => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TrigSolutionFamily } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-trigequationoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "TrigEquationOptions",
      "title": "TrigEquationOptions (fastcalc)",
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
        "targetObject": "TrigEquationOptions"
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
        "signature": "import type { TrigEquationOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TrigEquationOptions",
        "fields": [
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "param",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "range",
            "type": "readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "angleUnit",
            "type": "AngleUnit | undefined",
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
      "exampleCode": "import type { TrigEquationOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-trigequationresult",
      "groupId": "fastcalc-sdk-types",
      "name": "TrigEquationResult",
      "title": "TrigEquationResult (fastcalc)",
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
        "targetObject": "TrigEquationResult"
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
        "signature": "import type { TrigEquationResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TrigEquationResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"trig-equation-solution\""
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "equationType",
            "type": "TrigEquationType"
          },
          {
            "name": "status",
            "type": "TrigEquationStatus"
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
            "name": "angleUnit",
            "type": "AngleUnit"
          },
          {
            "name": "domainConditions",
            "type": "readonly string[]"
          },
          {
            "name": "families",
            "type": "readonly TrigSolutionFamily[]"
          },
          {
            "name": "extraneousFamilies",
            "type": "readonly TrigSolutionFamily[]"
          },
          {
            "name": "rangeSolutions",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "evaluateInRange",
            "type": "(range: readonly [number, number]) => readonly ExactScalar[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TrigEquationResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequencemode",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceMode",
      "title": "SequenceMode (fastcalc)",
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
        "targetObject": "SequenceMode"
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
        "signature": "import type { SequenceMode } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceMode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceMode } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequencemonotonicity",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceMonotonicity",
      "title": "SequenceMonotonicity (fastcalc)",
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
        "targetObject": "SequenceMonotonicity"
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
        "signature": "import type { SequenceMonotonicity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceMonotonicity",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceMonotonicity } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequencerecurrenceindexconvention",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceRecurrenceIndexConvention",
      "title": "SequenceRecurrenceIndexConvention (fastcalc)",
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
        "targetObject": "SequenceRecurrenceIndexConvention"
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
        "signature": "import type { SequenceRecurrenceIndexConvention } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceRecurrenceIndexConvention",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceRecurrenceIndexConvention } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequencerecurrencespec",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceRecurrenceSpec",
      "title": "SequenceRecurrenceSpec (fastcalc)",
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
        "targetObject": "SequenceRecurrenceSpec"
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
        "signature": "import type { SequenceRecurrenceSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceRecurrenceSpec",
        "fields": [
          {
            "name": "recurrence",
            "type": "string | ((prev: readonly number[], n: number) => number)"
          },
          {
            "name": "initial",
            "type": "readonly NumberInput[]"
          },
          {
            "name": "prevVars",
            "type": "readonly string[] | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "indexConvention",
            "type": "SequenceRecurrenceIndexConvention | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceRecurrenceSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequenceprogressionspec",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceProgressionSpec",
      "title": "SequenceProgressionSpec (fastcalc)",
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
        "targetObject": "SequenceProgressionSpec"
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
        "signature": "import type { SequenceProgressionSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceProgressionSpec",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceProgressionSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequencespec",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceSpec",
      "title": "SequenceSpec (fastcalc)",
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
        "targetObject": "SequenceSpec"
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
        "signature": "import type { SequenceSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceSpec",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-createsequenceoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "CreateSequenceOptions",
      "title": "CreateSequenceOptions (fastcalc)",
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
        "targetObject": "CreateSequenceOptions"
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
        "signature": "import type { CreateSequenceOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "CreateSequenceOptions",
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
            "name": "startIndex",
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
      "exampleCode": "import type { CreateSequenceOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequenceentity",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceEntity",
      "title": "SequenceEntity (fastcalc)",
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
        "targetObject": "SequenceEntity"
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
        "signature": "import type { SequenceEntity } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceEntity",
        "fields": [
          {
            "name": "mode",
            "type": "SequenceMode"
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "startIndex",
            "type": "number"
          },
          {
            "name": "order",
            "type": "number"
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
            "name": "recurrenceExpr",
            "type": "string | null"
          },
          {
            "name": "generalTermExpr",
            "type": "string | null"
          },
          {
            "name": "generalTermLatex",
            "type": "string | null"
          },
          {
            "name": "initialTerms",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "evaluate",
            "type": "(n: number) => number"
          },
          {
            "name": "term",
            "type": "(n: number) => number"
          },
          {
            "name": "termExact",
            "type": "(n: number) => ExactScalar"
          },
          {
            "name": "terms",
            "type": "(count: number, fromIndex?: number | undefined) => readonly number[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceEntity } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequencetarget",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceTarget",
      "title": "SequenceTarget (fastcalc)",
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
        "targetObject": "SequenceTarget"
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
        "signature": "import type { SequenceTarget } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceTarget",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceTarget } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequenceanalysisoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceAnalysisOptions",
      "title": "SequenceAnalysisOptions (fastcalc)",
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
        "targetObject": "SequenceAnalysisOptions"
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
        "signature": "import type { SequenceAnalysisOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceAnalysisOptions",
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
            "name": "sampleCount",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "checkCount",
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
      "exampleCode": "import type { SequenceAnalysisOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-sequenceanalysisresult",
      "groupId": "fastcalc-sdk-types",
      "name": "SequenceAnalysisResult",
      "title": "SequenceAnalysisResult (fastcalc)",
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
        "targetObject": "SequenceAnalysisResult"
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
        "signature": "import type { SequenceAnalysisResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SequenceAnalysisResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"sequence-analysis\""
          },
          {
            "name": "mode",
            "type": "SequenceMode"
          },
          {
            "name": "startIndex",
            "type": "number"
          },
          {
            "name": "order",
            "type": "number"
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
            "name": "closedFormExpr",
            "type": "string | null"
          },
          {
            "name": "closedFormLatex",
            "type": "string | null"
          },
          {
            "name": "firstTerms",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "partialSums",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "firstDifferences",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "consecutiveRatios",
            "type": "readonly (ExactScalar | null)[]"
          },
          {
            "name": "monotonicity",
            "type": "SequenceMonotonicity"
          },
          {
            "name": "isIncreasing",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SequenceAnalysisResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-progressiontype",
      "groupId": "fastcalc-sdk-types",
      "name": "ProgressionType",
      "title": "ProgressionType (fastcalc)",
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
        "targetObject": "ProgressionType"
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
        "signature": "import type { ProgressionType } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ProgressionType",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ProgressionType } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-progressionspec",
      "groupId": "fastcalc-sdk-types",
      "name": "ProgressionSpec",
      "title": "ProgressionSpec (fastcalc)",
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
        "targetObject": "ProgressionSpec"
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
        "signature": "import type { ProgressionSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ProgressionSpec",
        "fields": [
          {
            "name": "type",
            "type": "ProgressionType"
          },
          {
            "name": "firstTerm",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "u1",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "diff",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "d",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "ratio",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "q",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "terms",
            "type": "readonly (readonly [number, NumberInput])[] | undefined",
            "optional": true
          },
          {
            "name": "sumAt",
            "type": "readonly [number, NumberInput] | undefined",
            "optional": true
          },
          {
            "name": "n",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "un",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "Sn",
            "type": "NumberInput | undefined",
            "optional": true
          },
          {
            "name": "positiveRatioOnly",
            "type": "boolean | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ProgressionSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-progressionoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ProgressionOptions",
      "title": "ProgressionOptions (fastcalc)",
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
        "targetObject": "ProgressionOptions"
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
        "signature": "import type { ProgressionOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ProgressionOptions",
        "fields": [
          {
            "name": "count",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "targetN",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "startIndex",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "positiveRatioOnly",
            "type": "boolean | undefined",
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
      "exampleCode": "import type { ProgressionOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-progressionbranch",
      "groupId": "fastcalc-sdk-types",
      "name": "ProgressionBranch",
      "title": "ProgressionBranch (fastcalc)",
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
        "targetObject": "ProgressionBranch"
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
        "signature": "import type { ProgressionBranch } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ProgressionBranch",
        "fields": [
          {
            "name": "u1",
            "type": "ExactScalar"
          },
          {
            "name": "step",
            "type": "ExactScalar"
          },
          {
            "name": "generalTermExpr",
            "type": "string"
          },
          {
            "name": "generalTermLatex",
            "type": "string"
          },
          {
            "name": "sumFormulaExpr",
            "type": "string"
          },
          {
            "name": "sumFormulaLatex",
            "type": "string"
          },
          {
            "name": "termAtN",
            "type": "ExactScalar | null"
          },
          {
            "name": "sumAtN",
            "type": "ExactScalar | null"
          },
          {
            "name": "firstTerms",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "partialSums",
            "type": "readonly ExactScalar[]"
          },
          {
            "name": "isInfiniteConvergent",
            "type": "boolean"
          },
          {
            "name": "infiniteSum",
            "type": "ExactScalar | null"
          },
          {
            "name": "term",
            "type": "(n: number) => number"
          },
          {
            "name": "termExact",
            "type": "(n: number) => ExactScalar"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ProgressionBranch } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-progressionresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ProgressionResult",
      "title": "ProgressionResult (fastcalc)",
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
        "targetObject": "ProgressionResult"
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
        "signature": "import type { ProgressionResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ProgressionResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"progression-solution\""
          },
          {
            "name": "type",
            "type": "ProgressionType"
          },
          {
            "name": "startIndex",
            "type": "number"
          },
          {
            "name": "branchCount",
            "type": "number"
          },
          {
            "name": "branches",
            "type": "readonly ProgressionBranch[]"
          },
          {
            "name": "u1",
            "type": "ExactScalar"
          },
          {
            "name": "step",
            "type": "ExactScalar"
          },
          {
            "name": "generalTermExpr",
            "type": "string"
          },
          {
            "name": "generalTermLatex",
            "type": "string"
          },
          {
            "name": "sumFormulaExpr",
            "type": "string"
          },
          {
            "name": "sumFormulaLatex",
            "type": "string"
          },
          {
            "name": "termAtN",
            "type": "ExactScalar | null"
          },
          {
            "name": "sumAtN",
            "type": "ExactScalar | null"
          },
          {
            "name": "firstTerms",
            "type": "readonly ExactScalar[]"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ProgressionResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computederivativeoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeDerivativeOptions",
      "title": "ComputeDerivativeOptions (fastcalc)",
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
        "targetObject": "ComputeDerivativeOptions"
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
        "signature": "import type { ComputeDerivativeOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeDerivativeOptions",
        "fields": [
          {
            "name": "at",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "order",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "step",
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
      "exampleCode": "import type { ComputeDerivativeOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-derivederivativeoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "DeriveDerivativeOptions",
      "title": "DeriveDerivativeOptions (fastcalc)",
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
        "targetObject": "DeriveDerivativeOptions"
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
        "signature": "import type { DeriveDerivativeOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DeriveDerivativeOptions",
        "fields": [
          {
            "name": "order",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "step",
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
      "exampleCode": "import type { DeriveDerivativeOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-derivativeresult",
      "groupId": "fastcalc-sdk-types",
      "name": "DerivativeResult",
      "title": "DerivativeResult (fastcalc)",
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
        "targetObject": "DerivativeResult"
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
        "signature": "import type { DerivativeResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DerivativeResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"derivative-analysis\""
          },
          {
            "name": "order",
            "type": "number"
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
            "name": "at",
            "type": "number | null"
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
            "name": "derivativeFunction",
            "type": "BaseEntity<\"function\"> & { readonly expr?: string | undefined; readonly variable: string; readonly params: Readonly<Record<string, number>>; readonly domain?: readonly [number, number] | undefined; readonly evaluate: (x: number, params?: Readonly<Record<string, number>> | undefined) => number; }"
          },
          {
            "name": "evaluate",
            "type": "(x: number, params?: Readonly<Record<string, number>> | undefined) => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DerivativeResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-computedifferentialoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "ComputeDifferentialOptions",
      "title": "ComputeDifferentialOptions (fastcalc)",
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
        "targetObject": "ComputeDifferentialOptions"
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
        "signature": "import type { ComputeDifferentialOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ComputeDifferentialOptions",
        "fields": [
          {
            "name": "at",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "dx",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "x",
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
      "exampleCode": "import type { ComputeDifferentialOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-differentialresult",
      "groupId": "fastcalc-sdk-types",
      "name": "DifferentialResult",
      "title": "DifferentialResult (fastcalc)",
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
        "targetObject": "DifferentialResult"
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
        "signature": "import type { DifferentialResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "DifferentialResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"differential-analysis\""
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
            "name": "derivativeExpr",
            "type": "string | null"
          },
          {
            "name": "derivativeLatex",
            "type": "string | null"
          },
          {
            "name": "differentialExpr",
            "type": "string | null"
          },
          {
            "name": "differentialLatex",
            "type": "string | null"
          },
          {
            "name": "at",
            "type": "number | null"
          },
          {
            "name": "dx",
            "type": "number | null"
          },
          {
            "name": "valueAt",
            "type": "number | null"
          },
          {
            "name": "slopeAt",
            "type": "number | null"
          },
          {
            "name": "differential",
            "type": "number | null"
          },
          {
            "name": "linearExpr",
            "type": "string | null"
          },
          {
            "name": "linearLatex",
            "type": "string | null"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { DifferentialResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-tangentlinemode",
      "groupId": "fastcalc-sdk-types",
      "name": "TangentLineMode",
      "title": "TangentLineMode (fastcalc)",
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
        "targetObject": "TangentLineMode"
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
        "signature": "import type { TangentLineMode } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TangentLineMode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TangentLineMode } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-tangentlineitem",
      "groupId": "fastcalc-sdk-types",
      "name": "TangentLineItem",
      "title": "TangentLineItem (fastcalc)",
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
        "targetObject": "TangentLineItem"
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
        "signature": "import type { TangentLineItem } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TangentLineItem",
        "fields": [
          {
            "name": "contactPoint",
            "type": "Point2D"
          },
          {
            "name": "exactX0",
            "type": "ExactScalar | null"
          },
          {
            "name": "exactY0",
            "type": "ExactScalar | null"
          },
          {
            "name": "slope",
            "type": "number"
          },
          {
            "name": "exactSlope",
            "type": "ExactScalar | null"
          },
          {
            "name": "intercept",
            "type": "number"
          },
          {
            "name": "exactIntercept",
            "type": "ExactScalar | null"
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
            "name": "evaluate",
            "type": "(x: number) => number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TangentLineItem } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solvetangentlinesoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SolveTangentLinesOptions",
      "title": "SolveTangentLinesOptions (fastcalc)",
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
        "targetObject": "SolveTangentLinesOptions"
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
        "signature": "import type { SolveTangentLinesOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolveTangentLinesOptions",
        "fields": [
          {
            "name": "at",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "atY",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "slope",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "parallelTo",
            "type": "string | Readonly<{ slope: number; intercept: number; }> | undefined",
            "optional": true
          },
          {
            "name": "perpendicularTo",
            "type": "string | Readonly<{ slope: number; intercept: number; }> | undefined",
            "optional": true
          },
          {
            "name": "through",
            "type": "Point2D | undefined",
            "optional": true
          },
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
            "name": "signal",
            "type": "AbortSignalLike | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SolveTangentLinesOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-tangentlinesresult",
      "groupId": "fastcalc-sdk-types",
      "name": "TangentLinesResult",
      "title": "TangentLinesResult (fastcalc)",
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
        "targetObject": "TangentLinesResult"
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
        "signature": "import type { TangentLinesResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "TangentLinesResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"tangent-lines\""
          },
          {
            "name": "mode",
            "type": "TangentLineMode"
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "isExact",
            "type": "boolean"
          },
          {
            "name": "targetSlope",
            "type": "number | null"
          },
          {
            "name": "throughPoint",
            "type": "Point2D | null"
          },
          {
            "name": "tangents",
            "type": "readonly TangentLineItem[]"
          },
          {
            "name": "count",
            "type": "number"
          },
          {
            "name": "excludedCoincidentCount",
            "type": "number"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { TangentLinesResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-symmetryaxisinfo",
      "groupId": "fastcalc-sdk-types",
      "name": "SymmetryAxisInfo",
      "title": "SymmetryAxisInfo (fastcalc)",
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
        "targetObject": "SymmetryAxisInfo"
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
        "signature": "import type { SymmetryAxisInfo } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SymmetryAxisInfo",
        "fields": [
          {
            "name": "x0",
            "type": "number"
          },
          {
            "name": "exactX0",
            "type": "ExactScalar | null"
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
      "exampleCode": "import type { SymmetryAxisInfo } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-symmetrycenterinfo",
      "groupId": "fastcalc-sdk-types",
      "name": "SymmetryCenterInfo",
      "title": "SymmetryCenterInfo (fastcalc)",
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
        "targetObject": "SymmetryCenterInfo"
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
        "signature": "import type { SymmetryCenterInfo } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SymmetryCenterInfo",
        "fields": [
          {
            "name": "point",
            "type": "Point2D"
          },
          {
            "name": "exactX",
            "type": "ExactScalar | null"
          },
          {
            "name": "exactY",
            "type": "ExactScalar | null"
          },
          {
            "name": "notation",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { SymmetryCenterInfo } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-variationmodelcolumn",
      "groupId": "fastcalc-sdk-types",
      "name": "VariationModelColumn",
      "title": "VariationModelColumn (fastcalc)",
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
        "targetObject": "VariationModelColumn"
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
        "signature": "import type { VariationModelColumn } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "VariationModelColumn",
        "fields": [
          {
            "name": "x",
            "type": "string"
          },
          {
            "name": "kind",
            "type": "\"extremum\" | \"boundary\" | \"stationary\" | \"discontinuity\""
          },
          {
            "name": "derivativeSign",
            "type": "string"
          },
          {
            "name": "y",
            "type": "string"
          },
          {
            "name": "leftLimit",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "rightLimit",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "doubleBar",
            "type": "boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { VariationModelColumn } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-parametriccalculusmode",
      "groupId": "fastcalc-sdk-types",
      "name": "ParametricCalculusMode",
      "title": "ParametricCalculusMode (fastcalc)",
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
        "targetObject": "ParametricCalculusMode"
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
        "signature": "import type { ParametricCalculusMode } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ParametricCalculusMode",
        "fields": [],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ParametricCalculusMode } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-parametriccalculusspec",
      "groupId": "fastcalc-sdk-types",
      "name": "ParametricCalculusSpec",
      "title": "ParametricCalculusSpec (fastcalc)",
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
        "targetObject": "ParametricCalculusSpec"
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
        "signature": "import type { ParametricCalculusSpec } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ParametricCalculusSpec",
        "fields": [
          {
            "name": "expr",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "equation",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "mode",
            "type": "ParametricCalculusMode"
          },
          {
            "name": "direction",
            "type": "\"increasing\" | \"decreasing\" | undefined",
            "optional": true
          },
          {
            "name": "interval",
            "type": "IntervalSetInput | readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "strict",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "extremumCount",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "extremumKind",
            "type": "\"min\" | \"max\" | \"1-max-2-min\" | \"2-max-1-min\" | \"any\" | undefined",
            "optional": true
          },
          {
            "name": "extremumAt",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "extremumCondition",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "rootCount",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "rootCountOp",
            "type": "\">\" | \">=\" | \"<\" | \"<=\" | \"=\" | undefined",
            "optional": true
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ParametricCalculusSpec } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-solveparametriccalculusoptions",
      "groupId": "fastcalc-sdk-types",
      "name": "SolveParametricCalculusOptions",
      "title": "SolveParametricCalculusOptions (fastcalc)",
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
        "targetObject": "SolveParametricCalculusOptions"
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
        "signature": "import type { SolveParametricCalculusOptions } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "SolveParametricCalculusOptions",
        "fields": [
          {
            "name": "variable",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "param",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "mode",
            "type": "ParametricCalculusMode | undefined",
            "optional": true
          },
          {
            "name": "direction",
            "type": "\"increasing\" | \"decreasing\" | undefined",
            "optional": true
          },
          {
            "name": "interval",
            "type": "IntervalSetInput | readonly [number, number] | undefined",
            "optional": true
          },
          {
            "name": "strict",
            "type": "boolean | undefined",
            "optional": true
          },
          {
            "name": "extremumCount",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "extremumKind",
            "type": "\"min\" | \"max\" | \"1-max-2-min\" | \"2-max-1-min\" | \"any\" | undefined",
            "optional": true
          },
          {
            "name": "extremumAt",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "extremumCondition",
            "type": "string | undefined",
            "optional": true
          },
          {
            "name": "rootCount",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "rootCountOp",
            "type": "\">\" | \">=\" | \"<\" | \"<=\" | \"=\" | undefined",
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
      "exampleCode": "import type { SolveParametricCalculusOptions } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-parametriccalculuscase",
      "groupId": "fastcalc-sdk-types",
      "name": "ParametricCalculusCase",
      "title": "ParametricCalculusCase (fastcalc)",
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
        "targetObject": "ParametricCalculusCase"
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
        "signature": "import type { ParametricCalculusCase } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ParametricCalculusCase",
        "fields": [
          {
            "name": "label",
            "type": "string"
          },
          {
            "name": "count",
            "type": "number | null"
          },
          {
            "name": "conditionSet",
            "type": "IntervalSetEntity"
          },
          {
            "name": "notation",
            "type": "string"
          },
          {
            "name": "latex",
            "type": "string"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ParametricCalculusCase } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    },
    {
      "id": "fastcalc-parametriccalculusresult",
      "groupId": "fastcalc-sdk-types",
      "name": "ParametricCalculusResult",
      "title": "ParametricCalculusResult (fastcalc)",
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
        "targetObject": "ParametricCalculusResult"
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
        "signature": "import type { ParametricCalculusResult } from 'fastcalc';",
        "parameters": []
      },
      "outputContract": {
        "kind": "type-only",
        "typeName": "ParametricCalculusResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"parametric-calculus\""
          },
          {
            "name": "mode",
            "type": "ParametricCalculusMode"
          },
          {
            "name": "variable",
            "type": "string"
          },
          {
            "name": "param",
            "type": "string"
          },
          {
            "name": "expr",
            "type": "string"
          },
          {
            "name": "derivativeExpr",
            "type": "string | null"
          },
          {
            "name": "isExact",
            "type": "boolean"
          },
          {
            "name": "solutionSet",
            "type": "IntervalSetEntity"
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
            "name": "cases",
            "type": "readonly ParametricCalculusCase[]"
          },
          {
            "name": "contains",
            "type": "(paramVal: number) => boolean"
          }
        ],
        "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
      },
      "exampleCode": "import type { ParametricCalculusResult } from 'fastcalc/types';",
      "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
    }
  ]
};
