// Sinh tự động bởi scripts/sync-js-libraries.mjs — không sửa tay.
import type { JsApiItem } from '../../types/atlas';

export const items: Record<string, JsApiItem[]> = {
  "fastcalc-calc-numbers-sets": [
    {
      "id": "fastcalc-bigratmath",
      "groupId": "fastcalc-calc-numbers-sets",
      "name": "BigRatMath",
      "title": "Số học hữu tỉ chính xác BigRatMath",
      "kind": "const",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "BigRatMath"
      },
      "summary": "Không gian tên thao tác phân số chính xác tuyệt đối với BigInt: parse, cộng trừ nhân chia, lũy thừa nguyên, rút gọn, hỗn số, gcd/lcm.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "const BigRatMath: Readonly<{ parse: (input: string | number | bigint | BigRat) => BigRat; normalize: (num: bigint, den: bigint) => BigRat; add: (a: BigRat, b: BigRat) => BigRat; sub: (a: BigRat, b: BigRat) => BigRat; mul: (a: BigRat, b: BigRat) => BigRat; div: (a: BigRat, b: BigRat) => BigRat; pow: (base: BigRat, exp: number | bigint) => BigRat; abs: (a: BigRat) => BigRat; neg: (a: BigRat) => BigRat; compare: (a: BigRat, b: BigRat) => 0 | 1 | -1; equals: (a: BigRat, b: BigRat) => boolean; gcd: (a: bigint, b: bigint) => bigint; lcm: (a: bigint, b: bigint) => bigint; toNumber: (r: BigRat) => number; toString: (r: BigRat) => string; toMixed: (r: BigRat) => string; kahanSum: (values: readonly number[]) => number; welfordStats: (values: readonly number[]) => Readonly<{ n: number; mean: number; m2: number; varPop: number; varSample: number; }>; }>",
        "parameters": [],
        "returnType": "Readonly<{ parse: (input: string | number | bigint | BigRat) => BigRat; normalize: (num: bigint, den: bigint) => BigRat; add: (a: BigRat, b: BigRat) => BigRat; sub: (a: BigRat, b: BigRat) => BigRat; mul: (a: BigRat, b: BigRat) => BigRat; div: (a: BigRat, b: BigRat) => BigRat; pow: (base: BigRat, exp: number | bigint) => BigRat; abs: (a: BigRat) => BigRat; neg: (a: BigRat) => BigRat; compare: (a: BigRat, b: BigRat) => 0 | 1 | -1; equals: (a: BigRat, b: BigRat) => boolean; gcd: (a: bigint, b: bigint) => bigint; lcm: (a: bigint, b: bigint) => bigint; toNumber: (r: BigRat) => number; toString: (r: BigRat) => string; toMixed: (r: BigRat) => string; kahanSum: (values: readonly number[]) => number; welfordStats: (values: readonly number[]) => Readonly<{ n: number; mean: number; m2: number; varPop: number; varSample: number; }>; }>"
      },
      "outputContract": {
        "kind": "math-value",
        "typeName": "Readonly<{ parse: (input: string | number | bigint | BigRat) => BigRat; normalize: (num: bigint, den: bigint) => BigRat; add: (a: BigRat, b: BigRat) => BigRat; sub: (a: BigRat, b: BigRat) => BigRat; mul: (a: BigRat, b: BigRat) => BigRat; div: (a: BigRat, b: BigRat) => BigRat; pow: (base: BigRat, exp: number | bigint) => BigRat; abs: (a: BigRat) => BigRat; neg: (a: BigRat) => BigRat; compare: (a: BigRat, b: BigRat) => 0 | 1 | -1; equals: (a: BigRat, b: BigRat) => boolean; gcd: (a: bigint, b: bigint) => bigint; lcm: (a: bigint, b: bigint) => bigint; toNumber: (r: BigRat) => number; toString: (r: BigRat) => string; toMixed: (r: BigRat) => string; kahanSum: (values: readonly number[]) => number; welfordStats: (values: readonly number[]) => Readonly<{ n: number; mean: number; m2: number; varPop: number; varSample: number; }>; }>",
        "fields": [
          {
            "name": "parse",
            "type": "(input: string | number | bigint | BigRat) => BigRat"
          },
          {
            "name": "normalize",
            "type": "(num: bigint, den: bigint) => BigRat"
          },
          {
            "name": "add",
            "type": "(a: BigRat, b: BigRat) => BigRat"
          },
          {
            "name": "sub",
            "type": "(a: BigRat, b: BigRat) => BigRat"
          },
          {
            "name": "mul",
            "type": "(a: BigRat, b: BigRat) => BigRat"
          },
          {
            "name": "div",
            "type": "(a: BigRat, b: BigRat) => BigRat"
          },
          {
            "name": "pow",
            "type": "(base: BigRat, exp: number | bigint) => BigRat"
          },
          {
            "name": "abs",
            "type": "(a: BigRat) => BigRat"
          },
          {
            "name": "neg",
            "type": "(a: BigRat) => BigRat"
          },
          {
            "name": "compare",
            "type": "(a: BigRat, b: BigRat) => 0 | 1 | -1"
          },
          {
            "name": "equals",
            "type": "(a: BigRat, b: BigRat) => boolean"
          },
          {
            "name": "gcd",
            "type": "(a: bigint, b: bigint) => bigint"
          },
          {
            "name": "lcm",
            "type": "(a: bigint, b: bigint) => bigint"
          },
          {
            "name": "toNumber",
            "type": "(r: BigRat) => number"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "parse",
            "normalize",
            "add",
            "sub",
            "mul",
            "div",
            "pow",
            "abs",
            "neg",
            "compare",
            "equals",
            "gcd",
            "lcm",
            "toNumber",
            "toString",
            "toMixed",
            "kahanSum",
            "welfordStats"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { BigRatMath } from 'fastcalc';\n\nconst a = BigRatMath.parse('1/3');\nconst b = BigRatMath.parse('1/6');\nconst sum = BigRatMath.add(a, b);\nconst p = BigRatMath.pow(BigRatMath.parse('2/3'), -2);\nreturn { sum: BigRatMath.toString(sum), pow: BigRatMath.toString(p), mixed: BigRatMath.toMixed(p), gcd: BigRatMath.gcd(24n, 36n).toString() };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ parse: (input: string | number | bigint | BigRat) => BigRat; normalize: (num: bigint, den: bigint) => BigRat; add: (a: BigRat, b: BigRat) => BigRat; sub: (a: BigRat, b: BigRat) => BigRat; mul: (a: BigRat, b: BigRat) => BigRat; div: (a: BigRat, b: BigRat) => BigRat; pow: (base: BigRat, exp: number | bigint) => BigRat; abs: (a: BigRat) => BigRat; neg: (a: BigRat) => BigRat; compare: (a: BigRat, b: BigRat) => 0 | 1 | -1; equals: (a: BigRat, b: BigRat) => boolean; gcd: (a: bigint, b: bigint) => bigint; lcm: (a: bigint, b: bigint) => bigint; toNumber: (r: BigRat) => number; toString: (r: BigRat) => string; toMixed: (r: BigRat) => string; kahanSum: (values: readonly number[]) => number; welfordStats: (values: readonly number[]) => Readonly<{ n: number; mean: number; m2: number; varPop: number; varSample: number; }>; }>."
    },
    {
      "id": "fastcalc-classifynumber",
      "groupId": "fastcalc-calc-numbers-sets",
      "name": "classifyNumber",
      "title": "Phân loại số theo các tập số (N, Z, Q, I, R)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "classifyNumber"
      },
      "summary": "Xác định tập hợp số nhỏ nhất, toàn bộ tập chứa, tính nguyên tố (Miller-Rabin chính xác), vô tỉ và biểu diễn phân số/LaTeX của một số hoặc biểu thức số.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "classifyNumber(input: NumberInput): NumberClassificationResult",
        "parameters": [
          {
            "name": "input",
            "type": "NumberInput",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "NumberClassificationResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "value",
            "inN",
            "inNStar",
            "inZ",
            "inQ",
            "inR",
            "isIrrational",
            "isEven",
            "isOdd",
            "isPrime",
            "isPerfectSquare",
            "sets"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { classifyNumber } from 'fastcalc';\n\nconst seven = classifyNumber(7);\nconst root2 = classifyNumber('sqrt(2)');\nreturn { sevenSets: seven.sets.join(','), isPrime7: seven.isPrime, root2Irrational: root2.isIrrational, root2Sets: root2.sets.join(',') };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả NumberClassificationResult."
    },
    {
      "id": "fastcalc-isinnumberset",
      "groupId": "fastcalc-calc-numbers-sets",
      "name": "isInNumberSet",
      "title": "Kiểm tra phần tử thuộc tập hợp số",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "check",
        "targetObject": "InNumberSet"
      },
      "summary": "Kiểm tra nhanh một số, BigInt, phân số hoặc biểu thức số có thuộc tập N, N*, Z, Z+, Z-, Q, Q+, Q-, I, R, R+ hay R* không.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "isInNumberSet(input: NumberInput, set: NumberSetId): boolean",
        "parameters": [
          {
            "name": "input",
            "type": "NumberInput",
            "required": true,
            "description": ""
          },
          {
            "name": "set",
            "type": "NumberSetId",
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
      "exampleCode": "import { isInNumberSet } from 'fastcalc';\n\nreturn {\n  zeroInN: isInNumberSet(0, 'N'),\n  zeroInNStar: isInNumberSet(0, 'N*'),\n  fracInQ: isInNumberSet('-3/4', 'Q'),\n  sqrt2InI: isInNumberSet('sqrt(2)', 'I'),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
    },
    {
      "id": "fastcalc-evaluateexact",
      "groupId": "fastcalc-calc-numbers-sets",
      "name": "evaluateExact",
      "title": "Tính giá trị biểu thức số học chính xác",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "evaluateExact"
      },
      "summary": "Đánh giá biểu thức số học theo phân số hữu tỉ BigRat chính xác (rút gọn lũy thừa hữu tỉ, căn bậc n chính xác) và chuyển dự phòng số thực khi gặp hằng số/hàm siêu việt.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "evaluateExact(exprOrAst: string | ExprNode, vars?: Readonly<Record<string, NumberInput>>): ExactEvalResult",
        "parameters": [
          {
            "name": "exprOrAst",
            "type": "string | ExprNode",
            "required": true,
            "description": ""
          },
          {
            "name": "vars",
            "type": "Readonly<Record<string, NumberInput>>",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ExactEvalResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "value",
            "display",
            "rat",
            "isExact"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { evaluateExact } from 'fastcalc';\n\nconst res = evaluateExact('1/3 + 1/6 + (9/4)^(1/2) + cbrt(-8)');\nreturn { isExact: res.isExact, exact: res.exact, value: res.value };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ExactEvalResult."
    },
    {
      "id": "fastcalc-simplifyradical",
      "groupId": "fastcalc-calc-numbers-sets",
      "name": "simplifyRadical",
      "title": "Rút gọn căn thức bậc n chính xác",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "simplifyRadical"
      },
      "summary": "Đưa thừa số ra ngoài dấu căn và trục căn thức ở mẫu cho căn bậc hai hoặc căn bậc n, trả về dạng chính xác và chuỗi LaTeX.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "simplifyRadical(radicand: NumberInput, options?: SimplifyRadicalOptions): RadicalResult",
        "parameters": [
          {
            "name": "radicand",
            "type": "NumberInput",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "SimplifyRadicalOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "RadicalResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "index",
            "coeff",
            "radicand",
            "isRational",
            "exact",
            "latex",
            "value"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { simplifyRadical } from 'fastcalc';\n\nconst r2 = simplifyRadical(72);\nconst rFrac = simplifyRadical('1/2');\nconst r3 = simplifyRadical(-54, { index: 3 });\nreturn { sqrt72: r2.exact, half: rFrac.latex, cbrtNeg54: r3.exact };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RadicalResult."
    },
    {
      "id": "fastcalc-createintervalset",
      "groupId": "fastcalc-calc-numbers-sets",
      "name": "createIntervalSet",
      "title": "Khởi tạo tập hợp số thực dạng khoảng / hợp khoảng",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "IntervalSet"
      },
      "summary": "Phân tích ký hiệu khoảng/đoạn/nửa khoảng/tập rời rạc (ví dụ [-2, 1) U [1, 3], R \\ {0, 2}), hợp nhất chuẩn hóa và hỗ trợ kiểm tra thuộc tính.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createIntervalSet(input: string | readonly RealIntervalInput[], options?: CreateIntervalSetOptions): IntervalSetEntity",
        "parameters": [
          {
            "name": "input",
            "type": "string | readonly RealIntervalInput[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateIntervalSetOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "IntervalSetEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "intervals",
            "isEmpty",
            "isAllReal",
            "notation",
            "latex",
            "contains",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createIntervalSet } from 'fastcalc';\n\nconst dom = createIntervalSet('R \\\\ {0, 2}');\nreturn { notation: dom.notation, latex: dom.latex, has1: dom.contains(1), has0: dom.contains(0) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IntervalSetEntity."
    },
    {
      "id": "fastcalc-computeintervalop",
      "groupId": "fastcalc-calc-numbers-sets",
      "name": "computeIntervalOp",
      "title": "Phép toán tập hợp trên các khoảng số thực",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "IntervalOp"
      },
      "summary": "Thực hiện phép hợp (union), giao (intersection), hiệu (difference), hiệu đối xứng và phần bù (complement) trên các tập khoảng số thực.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeIntervalOp(a: IntervalSetInput, op: IntervalOpKind, b?: IntervalSetInput, options?: CreateIntervalSetOptions): IntervalSetEntity",
        "parameters": [
          {
            "name": "a",
            "type": "IntervalSetInput",
            "required": true,
            "description": ""
          },
          {
            "name": "op",
            "type": "IntervalOpKind",
            "required": true,
            "description": ""
          },
          {
            "name": "b",
            "type": "IntervalSetInput",
            "required": false,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateIntervalSetOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "IntervalSetEntity"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "intervals",
            "isEmpty",
            "isAllReal",
            "notation",
            "latex",
            "contains",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createIntervalSet, computeIntervalOp } from 'fastcalc';\n\nconst a = createIntervalSet('[-2, 3)');\nconst b = createIntervalSet('(0, 5]');\nconst inter = computeIntervalOp(a, 'intersection', b);\nconst diff = computeIntervalOp(a, 'difference', b);\nreturn { intersection: inter.notation, difference: diff.notation };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IntervalSetEntity."
    },
    {
      "id": "fastcalc-convertrepeatingdecimal",
      "groupId": "fastcalc-calc-numbers-sets",
      "name": "convertRepeatingDecimal",
      "title": "Đổi số thập phân vô hạn tuần hoàn sang phân số",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "convert",
        "targetObject": "RepeatingDecimal"
      },
      "summary": "Quy đổi chính xác chuỗi như \"0.(36)\" sang phân số tối giản BigRat.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "convertRepeatingDecimal(input: string): RepeatingDecimalResult",
        "parameters": [
          {
            "name": "input",
            "type": "string",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "RepeatingDecimalResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "RepeatingDecimalResult",
        "fields": [
          {
            "name": "input",
            "type": "string"
          },
          {
            "name": "rat",
            "type": "BigRat"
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "input",
            "rat",
            "exact",
            "latex",
            "value"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { convertRepeatingDecimal } from 'fastcalc';\n\nconst r = convertRepeatingDecimal('0.(36)');\nreturn { exact: r.exact, latex: r.latex, value: r.value };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RepeatingDecimalResult."
    }
  ],
  "fastcalc-calc-algebra": [
    {
      "id": "fastcalc-createpolynomial",
      "groupId": "fastcalc-calc-algebra",
      "name": "createPolynomial",
      "title": "Khởi tạo thực thể đa thức một biến chính xác",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Polynomial"
      },
      "summary": "Phân tích mảng hệ số hoặc biểu thức đại số một biến (như (x-1)*(2*x-1)) thành thực thể đa thức với hệ số BigRat chính xác, bậc, eval và LaTeX.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createPolynomial(coeffsOrExpr: readonly NumberInput[] | string, options?: CreatePolynomialOptions): PolynomialEntity",
        "parameters": [
          {
            "name": "coeffsOrExpr",
            "type": "readonly NumberInput[] | string",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreatePolynomialOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "PolynomialEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "variable",
            "degree",
            "isZero",
            "coefficients",
            "expr",
            "latex",
            "evaluate",
            "evaluateExact",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createPolynomial } from 'fastcalc';\n\nconst p = createPolynomial('(x - 1)*(x - 2)*(2*x - 1)', { id: 'p_cubic' });\nreturn { id: p.id, degree: p.degree, expr: p.expr, latex: p.latex, atHalf: p.evaluate(0.5) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PolynomialEntity."
    },
    {
      "id": "fastcalc-computepolynomial",
      "groupId": "fastcalc-calc-algebra",
      "name": "computePolynomial",
      "title": "Phân tích đa thức: nghiệm hữu tỉ, Viète, đạo hàm & nguyên hàm",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Polynomial"
      },
      "summary": "Tìm toàn bộ nghiệm hữu tỉ theo định lý nghiệm hữu tỉ và bội nghiệm, tách nhân tử tuyến tính, tính tổng/tích Viète, đạo hàm và nguyên hàm chính xác.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computePolynomial(polyInput: PolynomialInput, options?: ComputePolynomialOptions): PolynomialAnalysisResult",
        "parameters": [
          {
            "name": "polyInput",
            "type": "PolynomialInput",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputePolynomialOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "PolynomialAnalysisResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "degree",
            "isZero",
            "leadingCoeff",
            "coefficients",
            "expr",
            "latex",
            "derivative",
            "antiderivative",
            "rationalRoots",
            "rationalFactors",
            "remainderFactor",
            "vieta"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createPolynomial, computePolynomial } from 'fastcalc';\n\nconst p = createPolynomial('2*x^3 - 7*x^2 + 7*x - 2');\nconst info = computePolynomial(p, { at: 3 });\nreturn {\n  roots: info.rationalRoots.join(', '),\n  derivative: info.derivative.expr,\n  sumOfRoots: info.vieta?.sumOfRoots,\n  atThree: info.valueAt?.exact,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PolynomialAnalysisResult."
    },
    {
      "id": "fastcalc-computepolynomialop",
      "groupId": "fastcalc-calc-algebra",
      "name": "computePolynomialOp",
      "title": "Phép toán đa thức: cộng, trừ, nhân, chia Euclid, UCLN & hợp",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "PolynomialOp"
      },
      "summary": "Thực hiện phép cộng, trừ, nhân, chia lấy thương & dư (Euclidean division), tìm UCLN (monic GCD) và hợp hàm P(Q(x)) trên hệ số hữu tỉ chính xác.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computePolynomialOp(aInput: PolynomialInput, op: PolynomialOpKind, bInput: PolynomialInput): PolynomialOpResult",
        "parameters": [
          {
            "name": "aInput",
            "type": "PolynomialInput",
            "required": true,
            "description": ""
          },
          {
            "name": "op",
            "type": "PolynomialOpKind",
            "required": true,
            "description": ""
          },
          {
            "name": "bInput",
            "type": "PolynomialInput",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "PolynomialOpResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "op"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createPolynomial, computePolynomialOp } from 'fastcalc';\n\nconst a = createPolynomial('x^3 - 1');\nconst b = createPolynomial('x^2 - 1');\nconst div = computePolynomialOp(a, 'div', b);\nconst gcd = computePolynomialOp(a, 'gcd', b);\nreturn { quotient: div.quotient?.expr, remainder: div.remainder?.expr, gcd: gcd.result?.expr };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PolynomialOpResult."
    },
    {
      "id": "fastcalc-expandexpression",
      "groupId": "fastcalc-calc-algebra",
      "name": "expandExpression",
      "title": "Khai triển biểu thức đa thức nhiều biến",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "expandExpression"
      },
      "summary": "Khai triển tích, lũy thừa nguyên không âm và tổ hợp tuyến tính của biểu thức nhiều biến, sau đó thu gọn về dạng chuẩn.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "expandExpression(exprOrAst: string | ExprNode): SimplifiedExpressionResult",
        "parameters": [
          {
            "name": "exprOrAst",
            "type": "string | ExprNode",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SimplifiedExpressionResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "expr",
            "latex",
            "variables"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { expandExpression } from 'fastcalc';\n\nconst e = expandExpression('(x + y)^2 - (x - y)^2');\nreturn { expr: e.expr, latex: e.latex, variables: e.variables };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SimplifiedExpressionResult."
    },
    {
      "id": "fastcalc-simplifyexpression",
      "groupId": "fastcalc-calc-algebra",
      "name": "simplifyExpression",
      "title": "Rút gọn biểu thức đại số & lượng giác cơ bản",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "simplifyExpression"
      },
      "summary": "Thu gọn hằng số hữu tỉ, khử phần tử đơn vị/không, gộp các số hạng đồng dạng (kể cả số hạng chứa sin, cos, hàm) và trả về biểu thức + LaTeX.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "simplifyExpression(exprOrAst: string | ExprNode): SimplifiedExpressionResult",
        "parameters": [
          {
            "name": "exprOrAst",
            "type": "string | ExprNode",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SimplifiedExpressionResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "expr",
            "latex",
            "variables"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { simplifyExpression } from 'fastcalc';\n\nconst s = simplifyExpression('1/3*x + 1/6*x + 2*sin(x) + 3*sin(x) - 0*y');\nreturn { expr: s.expr, latex: s.latex, variables: s.variables };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SimplifiedExpressionResult."
    },
    {
      "id": "fastcalc-formatlatex",
      "groupId": "fastcalc-calc-algebra",
      "name": "formatLatex",
      "title": "Chuyển biểu thức toán học sang chuỗi LaTeX",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "format",
        "targetObject": "Latex"
      },
      "summary": "Biến đổi chuỗi biểu thức fastcalc (phân thức, căn thức, lũy thừa, hằng số pi/e, hàm lượng giác/log) sang cú pháp LaTeX chuẩn.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "formatLatex(target: string | ExprNode | PolynomialEntity | IntervalSetEntity | BigRat): string",
        "parameters": [
          {
            "name": "target",
            "type": "string | ExprNode | PolynomialEntity | IntervalSetEntity | BigRat",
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
      "exampleCode": "import { formatLatex } from 'fastcalc';\n\nreturn {\n  rationalExpr: formatLatex('(x^2 + 1)/sqrt(x)'),\n  trigExpr: formatLatex('2*sin(x) + cos(pi*x)'),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
    },
    {
      "id": "fastcalc-compileexpression",
      "groupId": "fastcalc-calc-algebra",
      "name": "compileExpression",
      "title": "compileExpression (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "compileExpression"
      },
      "summary": "Biểu tượng function thuộc nhóm Biểu thức, Đa thức & AST, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "compileExpression(expr: string, angleUnit?: 'rad' | 'deg'): (vars?: Readonly<Record<string, number>> | undefined) => number",
        "parameters": [
          {
            "name": "expr",
            "type": "string",
            "required": true,
            "description": ""
          },
          {
            "name": "angleUnit",
            "type": "'rad' | 'deg'",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "(vars?: Readonly<Record<string, number>> | undefined) => number"
      },
      "outputContract": {
        "kind": "function",
        "typeName": "(vars?: Readonly<Record<string, number>> | undefined) => number",
        "fields": [],
        "runtime": {
          "types": [
            "function"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { compileExpression } from 'fastcalc';\n\nconst evalPoly = compileExpression('x^3 - 6*x + 1');\nreturn { atZero: evalPoly({ x: 0 }), atTwo: evalPoly({ x: 2 }) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả (vars?: Readonly<Record<string, number>> | undefined) => number."
    },
    {
      "id": "fastcalc-deriveparams",
      "groupId": "fastcalc-calc-algebra",
      "name": "deriveParams",
      "title": "deriveParams (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "deriveParams"
      },
      "summary": "Biểu tượng function thuộc nhóm Biểu thức, Đa thức & AST, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "deriveParams(target: string | FunctionEntity | ParametricEntity | PolarEntity | ImplicitEntity, provided?: Readonly<Record<string, number>>, excludeVars?: readonly string[]): DerivedParamsResult",
        "parameters": [
          {
            "name": "target",
            "type": "string | FunctionEntity | ParametricEntity | PolarEntity | ImplicitEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "provided",
            "type": "Readonly<Record<string, number>>",
            "required": false,
            "description": ""
          },
          {
            "name": "excludeVars",
            "type": "readonly string[]",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "DerivedParamsResult"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "names",
            "values",
            "unbound"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, deriveParams } from 'fastcalc';\n\nconst parametricFn = createFunction('a*x^2 + b*x + c', {\n  id: 'paramQuad',\n  params: { a: 2 },\n});\nconst derived = deriveParams(parametricFn, { b: -5 });\nreturn { names: derived.names, unbound: derived.unbound };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DerivedParamsResult."
    },
    {
      "id": "fastcalc-evaluateast",
      "groupId": "fastcalc-calc-algebra",
      "name": "evaluateAst",
      "title": "evaluateAst (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "evaluateAst"
      },
      "summary": "Biểu tượng function thuộc nhóm Biểu thức, Đa thức & AST, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "evaluateAst(node: ExprNode, vars?: Readonly<Record<string, number>>, angleUnit?: 'rad' | 'deg'): number",
        "parameters": [
          {
            "name": "node",
            "type": "ExprNode",
            "required": true,
            "description": ""
          },
          {
            "name": "vars",
            "type": "Readonly<Record<string, number>>",
            "required": false,
            "description": ""
          },
          {
            "name": "angleUnit",
            "type": "'rad' | 'deg'",
            "required": false,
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
      "exampleCode": "import { parseExpression, evaluateAst } from 'fastcalc';\n\nconst ast = parseExpression('a*x^2 + b*x + c');\nconst value = evaluateAst(ast, { a: 2, b: -3, c: 4, x: 5 });\nreturn { value, expected: 39 };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
    },
    {
      "id": "fastcalc-extractvariables",
      "groupId": "fastcalc-calc-algebra",
      "name": "extractVariables",
      "title": "extractVariables (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "extractVariables"
      },
      "summary": "Biểu tượng function thuộc nhóm Biểu thức, Đa thức & AST, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "extractVariables(node: ExprNode): readonly string[]",
        "parameters": [
          {
            "name": "node",
            "type": "ExprNode",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "readonly string[]"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "readonly string[]",
        "fields": [],
        "runtime": {
          "types": [
            "array"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { parseExpression, extractVariables } from 'fastcalc';\n\nconst ast = parseExpression('m*x + n*sin(t)');\nconst vars = extractVariables(ast);\nreturn { variables: [...vars] };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly string[]."
    },
    {
      "id": "fastcalc-parseexpression",
      "groupId": "fastcalc-calc-algebra",
      "name": "parseExpression",
      "title": "parseExpression (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "parseExpression"
      },
      "summary": "Biểu tượng function thuộc nhóm Biểu thức, Đa thức & AST, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "parseExpression(expr: string): ExprNode",
        "parameters": [
          {
            "name": "expr",
            "type": "string",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "ExprNode"
      },
      "outputContract": {
        "kind": "entity",
        "typeName": "ExprNode",
        "fields": [],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { parseExpression } from 'fastcalc';\n\nconst ast = parseExpression('2*x^2 + 3*x - 7');\nreturn { kind: ast.kind, op: ast.kind === 'binary' ? ast.op : null };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ExprNode."
    }
  ],
  "fastcalc-calc-equations": [
    {
      "id": "fastcalc-solveequation",
      "groupId": "fastcalc-calc-equations",
      "name": "solveEquation",
      "title": "Giải phương trình THCS–THPT chính xác",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "Equation"
      },
      "summary": "Giải chính xác phương trình bậc nhất, bậc hai (kèm Δ & Vi-ét), trùng phương, tích, chứa ẩn ở mẫu (tìm ĐKXĐ & loại nghiệm ngoại lai), chứa dấu GTTĐ và phương trình vô tỉ.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveEquation(target: string | PolynomialEntity | QuadraticSpec, options?: SolveEquationOptions): EquationSolveResult",
        "parameters": [
          {
            "name": "target",
            "type": "string | PolynomialEntity | QuadraticSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "SolveEquationOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "EquationSolveResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "equationType",
            "status",
            "normalizedExpr",
            "latex",
            "domain",
            "excludedValues",
            "solutions",
            "extraneousRoots",
            "solutionSet"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveEquation } from 'fastcalc';\n\nconst quad = solveEquation('x^2 - 2*x - 1 = 0');\nconst rad = solveEquation('sqrt(x + 2) = x');\nconst rat = solveEquation('1/(x - 1) + 2/(x + 1) = 3/(x^2 - 1)');\nreturn {\n  quadRoots: quad.solutions.map((s) => s.exact),\n  vietaSum: quad.vieta?.sumOfRoots.exact,\n  radValid: rad.solutions.map((s) => s.exact),\n  radExtraneous: rad.extraneousRoots.map((s) => s.exact),\n  ratValid: rat.solutions.map((s) => s.exact),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EquationSolveResult.",
      "scenarios": [
        {
          "id": "compute",
          "label": "Bậc hai, vô tỉ & phân thức",
          "kind": "compute",
          "code": "import { solveEquation } from 'fastcalc';\n\nconst quad = solveEquation('x^2 - 2*x - 1 = 0');\nconst rad = solveEquation('sqrt(x + 2) = x');\nreturn {\n  quadRoots: quad.solutions.map((s) => s.exact),\n  vietaSum: quad.vieta?.sumOfRoots.exact,\n  radValid: rad.solutions.map((s) => s.exact),\n  radExtraneous: rad.extraneousRoots.map((s) => s.exact),\n};",
          "expectedOutput": "quadRoots: [\"1 - sqrt(2)\", \"1 + sqrt(2)\"], radValid: [\"2\"], radExtraneous: [\"-1\"]"
        },
        {
          "id": "visual",
          "label": "Vẽ đồ thị parabol minh họa nghiệm (SVG)",
          "kind": "visual",
          "code": "import { solveEquation } from 'fastcalc';\nimport { createSceneBuilder } from 'fastcalc/ir';\nimport { renderSvg } from 'fastcalc/svg';\nconst equation = solveEquation('x^2 - 2*x - 1 = 0');\nconst points = Array.from({ length: 41 }, (_, i) => { const x = -2 + i * 0.15; return [x, x * x - 2 * x - 1]; });\nconst scene = createSceneBuilder({ title: 'x² − 2x − 1 = 0' })\n  .setViewport({ x: [-2, 4], y: [-3, 8] })\n  .addPolyline({ id: 'parabola', points })\n  .build();\nreturn { svg: renderSvg(scene), roots: equation.solutions.map((s) => s.exact) };",
          "expectedOutput": "SVG parabol y = x² - 2x - 1 cắt trục hoành tại 1 ± √2"
        },
        {
          "id": "edge",
          "label": "Phương trình vô nghiệm (Δ < 0)",
          "kind": "edge",
          "code": "import { solveEquation } from 'fastcalc';\n\nconst res = solveEquation('x^2 + x + 1 = 0');\nreturn { count: res.solutions.length, status: res.status };",
          "expectedOutput": "count: 0 (vô nghiệm thực)"
        }
      ]
    },
    {
      "id": "fastcalc-solveinequality",
      "groupId": "fastcalc-calc-equations",
      "name": "solveInequality",
      "title": "Giải bất phương trình & hệ bất phương trình 1 ẩn",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "Inequality"
      },
      "summary": "Tìm ĐKXĐ, lập bảng xét dấu và xuất tập nghiệm chuẩn dạng khoảng/hợp khoảng cho BPT bậc nhất, bậc hai, tích/thương, GTTĐ, vô tỉ, BPT kép và hệ BPT.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveInequality(input: string | readonly string[], options?: SolveInequalityOptions): InequalitySolveResult",
        "parameters": [
          {
            "name": "input",
            "type": "string | readonly string[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "SolveInequalityOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "InequalitySolveResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "isSystem",
            "domain",
            "solutionSet",
            "criticalPoints",
            "signSegments",
            "notation",
            "latex",
            "contains"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveInequality } from 'fastcalc';\n\nconst ratIneq = solveInequality('(x + 1)/(x - 2) >= 0');\nconst sysIneq = solveInequality(['2*x - 1 > 0', 'x^2 - 9 <= 0']);\nconst radIneq = solveInequality('sqrt(x + 2) >= x');\nreturn {\n  rationalNotation: ratIneq.notation,\n  systemNotation: sysIneq.notation,\n  radicalNotation: radIneq.notation,\n  hasTwoInRad: radIneq.contains(2),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InequalitySolveResult."
    },
    {
      "id": "fastcalc-solvesystem",
      "groupId": "fastcalc-calc-equations",
      "name": "solveSystem",
      "title": "Giải hệ phương trình THCS tuyến tính & phi tuyến",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "System"
      },
      "summary": "Giải chính xác hệ bậc nhất 2 ẩn (Cramer D, Dx, Dy), hệ n ẩn (Gauss-Jordan), hệ đặt ẩn phụ, thế bậc nhất–bậc hai, đối xứng loại I–II và hệ đẳng cấp bậc 2.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveSystem(equations: readonly string[] | LinearSystemMatrixSpec, options?: SolveSystemOptions): SystemSolveResult",
        "parameters": [
          {
            "name": "equations",
            "type": "readonly string[] | LinearSystemMatrixSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "SolveSystemOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "SystemSolveResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "systemType",
            "variables",
            "status",
            "solutions",
            "tupleValues"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveSystem } from 'fastcalc';\n\nconst linear = solveSystem(['2*x + y = 5', 'x - y = 1']);\nconst sym1 = solveSystem(['x + y = 5', 'x^2 + y^2 = 13']);\nconst sym2 = solveSystem(['x^2 = 2*x + y', 'y^2 = 2*y + x']);\nreturn {\n  linearSol: linear.solutions[0],\n  cramerD: linear.determinants?.D.exact,\n  sym1Pairs: sym1.tupleValues,\n  sym2Count: sym2.solutions.length,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SystemSolveResult."
    },
    {
      "id": "fastcalc-solveexplogequation",
      "groupId": "fastcalc-calc-equations",
      "name": "solveExpLogEquation",
      "title": "Giải phương trình Mũ & Lôgarit lớp 11–12 chính xác",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "ExpLogEquation"
      },
      "summary": "Tìm ĐKXĐ, phân loại phương pháp giải (cùng cơ số, đặt ẩn phụ, đẳng cấp, liên hợp, lôgarit hóa, đổi cơ số logBase(a, x), tính đơn điệu) và xuất nghiệm chính xác kèm loại nghiệm ngoại lai.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveExpLogEquation(target: string, options?: ExpLogEquationOptions): ExpLogEquationResult",
        "parameters": [
          {
            "name": "target",
            "type": "string",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ExpLogEquationOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ExpLogEquationResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "equationType",
            "status",
            "normalizedExpr",
            "latex",
            "domain",
            "domainConditions",
            "excludedValues",
            "solutions",
            "extraneousRoots",
            "solutionSet"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveExpLogEquation } from 'fastcalc';\n\nconst subst = solveExpLogEquation('4^x - 5*2^x + 4 = 0');\nconst changeBase = solveExpLogEquation('logBase(2, x) + logBase(4, x) = 3');\nconst conjugate = solveExpLogEquation('(2 + sqrt(3))^x + (2 - sqrt(3))^x = 4');\nreturn {\n  substType: subst.equationType,\n  substRoots: subst.solutions.map((s) => s.exact),\n  changeBaseRoots: changeBase.solutions.map((s) => s.exact),\n  conjugateRoots: conjugate.solutions.map((s) => s.exact),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ExpLogEquationResult."
    },
    {
      "id": "fastcalc-solveexploginequality",
      "groupId": "fastcalc-calc-equations",
      "name": "solveExpLogInequality",
      "title": "Giải bất phương trình & hệ BPT Mũ – Lôgarit",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "ExpLogInequality"
      },
      "summary": "Tìm ĐKXĐ (kể cả cơ số chứa ẩn trong logBase(a(x), u(x))), xét chiều đơn điệu (a > 1 và 0 < a < 1), lập bảng xét dấu và xuất tập nghiệm khoảng/hợp khoảng chuẩn.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveExpLogInequality(input: string | readonly string[], options?: ExpLogInequalityOptions): ExpLogInequalityResult",
        "parameters": [
          {
            "name": "input",
            "type": "string | readonly string[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ExpLogInequalityOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ExpLogInequalityResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "isSystem",
            "domain",
            "domainConditions",
            "solutionSet",
            "criticalPoints",
            "signSegments",
            "notation",
            "latex",
            "contains"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveExpLogInequality } from 'fastcalc';\n\nconst decLog = solveExpLogInequality('logBase(0.5, x - 1) >= -2');\nconst expQuad = solveExpLogInequality('4^x - 5*2^x + 4 < 0');\nconst varBase = solveExpLogInequality('logBase(x, 2) > 1');\nreturn {\n  decLogDomain: decLog.domain.notation,\n  decLogNotation: decLog.notation,\n  expQuadNotation: expQuad.notation,\n  varBaseNotation: varBase.notation,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ExpLogInequalityResult."
    },
    {
      "id": "fastcalc-computequadraticsigncondition",
      "groupId": "fastcalc-calc-equations",
      "name": "computeQuadraticSignCondition",
      "title": "Xét dấu & định tham số m để tam thức bậc hai luôn giữ dấu trên R",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "QuadraticSignCondition"
      },
      "summary": "Giải chính xác điều kiện tham số m để a(m)x² + b(m)x + c(m) luôn dương/âm/không âm/không dương ∀x ∈ ℝ, tự động xét trường hợp suy biến a(m) = 0 và tính biệt thức thu gọn.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeQuadraticSignCondition(target: QuadraticSignTarget, options?: QuadraticSignConditionOptions): QuadraticSignConditionResult",
        "parameters": [
          {
            "name": "target",
            "type": "QuadraticSignTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "QuadraticSignConditionOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "QuadraticSignConditionResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "param",
            "isParametric",
            "condition",
            "aCoeffExpr",
            "bCoeffExpr",
            "cCoeffExpr",
            "discriminantExpr",
            "discriminantLatex",
            "reducedDiscriminantExpr",
            "satisfied",
            "quadraticCase",
            "degenerateCases",
            "solutionSet",
            "notation",
            "latex",
            "contains"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeQuadraticSignCondition } from 'fastcalc';\n\nconst paramSign = computeQuadraticSignCondition('(m - 1)*x^2 + 2*(m - 1)*x + 3 > 0');\nconst nonParam = computeQuadraticSignCondition('x^2 + x + 1 > 0');\nreturn {\n  discriminant: paramSign.discriminantExpr,\n  quadraticBranch: paramSign.quadraticCase.notation,\n  solution: paramSign.notation,\n  degenerateM1Holds: paramSign.degenerateCases[0]?.holdsForAllReal,\n  nonParamSatisfied: nonParam.satisfied,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả QuadraticSignConditionResult."
    },
    {
      "id": "fastcalc-computelinearfeasibleregion",
      "groupId": "fastcalc-calc-equations",
      "name": "computeLinearFeasibleRegion",
      "title": "Tìm miền nghiệm hệ bất phương trình bậc nhất 2 ẩn (đa giác/tia vô hạn)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "LinearFeasibleRegion"
      },
      "summary": "Giải chính xác theo phân số hữu tỉ BigRat miền nghiệm của hệ BPT bậc nhất 2 ẩn: xuất các đỉnh theo thứ tự ngược chiều kim đồng hồ, các cạnh, tia vô hạn (unbounded), diện tích đa giác và hàm kiểm tra thuộc miền.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeLinearFeasibleRegion(constraints: readonly LinearConstraintInput[], options?: LinearFeasibleRegionOptions): LinearFeasibleRegionResult",
        "parameters": [
          {
            "name": "constraints",
            "type": "readonly LinearConstraintInput[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "LinearFeasibleRegionOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "LinearFeasibleRegionResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variables",
            "status",
            "isFeasible",
            "isBounded",
            "hasStrictBoundaries",
            "vertices",
            "edges",
            "recessionRays",
            "area",
            "xBounds",
            "yBounds",
            "contains"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeLinearFeasibleRegion } from 'fastcalc';\n\nconst region = computeLinearFeasibleRegion(['x + 2*y <= 8', '2*x + y <= 10', 'x >= 0', 'y >= 0']);\nreturn {\n  status: region.status,\n  vertices: region.vertices.map((v) => v.coords),\n  area: region.area?.exact,\n  containsInterior: region.contains(2, 2),\n  containsOutside: region.contains(5, 1),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LinearFeasibleRegionResult."
    },
    {
      "id": "fastcalc-solvelinearprogram2d",
      "groupId": "fastcalc-calc-equations",
      "name": "solveLinearProgram2D",
      "title": "Giải bài toán quy hoạch tuyến tính 2 ẩn (tối ưu F = ax + by + c)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "LinearProgram2D"
      },
      "summary": "Tìm giá trị lớn nhất / nhỏ nhất chính xác của hàm mục tiêu tuyến tính F = ax + by + c trên miền nghiệm BPT 2 ẩn, liệt kê mọi đỉnh tối ưu, phát hiện vô số nghiệm trên cạnh và trạng thái không bị chặn.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveLinearProgram2D(spec: LinearProgram2DSpec, options?: LinearProgram2DOptions): LinearProgram2DResult",
        "parameters": [
          {
            "name": "spec",
            "type": "LinearProgram2DSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "LinearProgram2DOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "LinearProgram2DResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variables",
            "objectiveExpr",
            "objectiveLatex",
            "status",
            "feasibleRegion",
            "vertexEvaluations",
            "max",
            "min",
            "unboundedAbove",
            "unboundedBelow"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveLinearProgram2D } from 'fastcalc';\n\nconst lp = solveLinearProgram2D({\n  objective: 'F = 3*x + 2*y',\n  constraints: ['x + 2*y <= 8', '2*x + y <= 10', 'x >= 0', 'y >= 0'],\n});\nreturn {\n  status: lp.status,\n  maxValue: lp.max?.value.exact,\n  maxAt: lp.max?.optimalVertices.map((v) => v.coords),\n  minValue: lp.min?.value.exact,\n  vertexCount: lp.vertexEvaluations.length,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LinearProgram2DResult."
    },
    {
      "id": "fastcalc-verifyinequality",
      "groupId": "fastcalc-calc-equations",
      "name": "verifyInequality",
      "title": "Chứng minh & kiểm chứng bất đẳng thức sơ cấp (AM-GM, Bunyakovsky, SOS)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "check",
        "targetObject": "Inequality"
      },
      "summary": "Hỗ trợ trực tiếp BĐT AM-GM (Cauchy), Cauchy-Schwarz (Bunyakovsky), Engel (Schwarz dạng phân thức), tự động tách tổng bình phương SOS chính xác cho BĐT đại số nhiều biến hoặc tìm phản ví dụ khi BĐT sai.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "verifyInequality(input: string | InequalityTemplateSpec, options?: VerifyInequalityOptions): VerifyInequalityResult",
        "parameters": [
          {
            "name": "input",
            "type": "string | InequalityTemplateSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "VerifyInequalityOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "VerifyInequalityResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "holds",
            "strict",
            "method",
            "lhsExpr",
            "rhsExpr",
            "differenceExpr",
            "latex",
            "equalityConditions"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { verifyInequality } from 'fastcalc';\n\nconst sos = verifyInequality('a^2 + b^2 + c^2 >= a*b + b*c + c*a');\nconst nesbitt = verifyInequality('a/(b + c) + b/(c + a) + c/(a + b) >= 3/2', {\n  constraints: ['a > 0', 'b > 0', 'c > 0'],\n});\nconst amgm = verifyInequality({ theorem: 'am-gm', terms: [2, 8] });\nreturn {\n  sosHolds: sos.holds,\n  sosProof: sos.sosDecomposition,\n  nesbittMethod: nesbitt.method,\n  amgmBounds: amgm.evaluatedBounds,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả VerifyInequalityResult."
    }
  ],
  "fastcalc-calc-trig": [
    {
      "id": "fastcalc-convertangle",
      "groupId": "fastcalc-calc-trig",
      "name": "convertAngle",
      "title": "Đổi đơn vị góc (Radian ↔ Độ ↔ Grad), DMS, góc phần tư & giá trị lượng giác",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "convert",
        "targetObject": "Angle"
      },
      "summary": "Chuyển đổi chính xác giữa Radian (dạng bội số π), Độ (kèm độ–phút–giây DMS) và Grad; chuẩn hóa góc về [0, 2π), xác định cung phần tư và giá trị lượng giác sin/cos/tan/cot đặc biệt.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "convertAngle(input: NumberInput | string, options?: ConvertAngleOptions): ConvertAngleResult",
        "parameters": [
          {
            "name": "input",
            "type": "NumberInput | string",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ConvertAngleOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ConvertAngleResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "from",
            "to",
            "value",
            "radians",
            "degrees",
            "gradians",
            "normalizedRadians",
            "normalizedDegrees",
            "piMultiple",
            "exact",
            "latex",
            "dms",
            "quadrant",
            "trigValues"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { convertAngle } from 'fastcalc';\n\nconst rad = convertAngle('135°');\nconst deg = convertAngle('3*pi/4', { to: 'deg' });\nreturn {\n  radExact: rad.exact,\n  degExact: deg.exact,\n  quadrant: rad.quadrant,\n  sin135: rad.trigValues.sin.exact,\n  cos135: rad.trigValues.cos.exact,\n  dms: rad.dms.formatted,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ConvertAngleResult."
    },
    {
      "id": "fastcalc-computeperiod",
      "groupId": "fastcalc-calc-trig",
      "name": "computePeriod",
      "title": "Tìm chu kì tuần hoàn cơ bản T chính xác của hàm lượng giác",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Period"
      },
      "summary": "Phân tích chu kì tuần hoàn từng thành phần (sin, cos, tan, cot, bậc chẵn, |·|), tính bội chung nhỏ nhất hữu tỉ chính xác theo π, khử giao thoa điều hòa về chu kì T nhỏ nhất và hỗ trợ dò số.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computePeriod(target: ScalarTarget, options?: ComputePeriodOptions): PeriodResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputePeriodOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "PeriodResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "isPeriodic",
            "isConstant",
            "isExact",
            "period",
            "piMultiple",
            "exact",
            "latex",
            "componentPeriods"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computePeriod } from 'fastcalc';\n\nconst sum = computePeriod('sin(2*x) + cos(3*x)');\nconst pow4 = computePeriod('sin(x)^4 + cos(x)^4');\nconst linear = computePeriod('x + sin(x)');\nreturn {\n  sumPeriodExact: sum.exact,\n  pow4PeriodExact: pow4.exact,\n  components: sum.componentPeriods.map((c) => c.exact),\n  linearPeriodic: linear.isPeriodic,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PeriodResult."
    },
    {
      "id": "fastcalc-transformtrig",
      "groupId": "fastcalc-calc-trig",
      "name": "transformTrig",
      "title": "Rút gọn & biến đổi công thức lượng giác (cộng, nhân đôi, hạ bậc, tích ↔ tổng)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "transformTrig"
      },
      "summary": "Hỗ trợ rút gọn biểu thức & đồng nhất thức lượng giác (chuẩn hóa chuỗi điều hòa Fourier chính xác, cung liên kết, góc đặc biệt), công thức cộng/nhân đôi/nhân ba, hạ bậc, biến đổi tích thành tổng và tổng thành tích.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "transformTrig(expr: string, options?: TrigTransformOptions): TrigTransformResult",
        "parameters": [
          {
            "name": "expr",
            "type": "string",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "TrigTransformOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "TrigTransformResult"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "mode",
            "expr",
            "latex",
            "isConstant",
            "exactValue",
            "appliedRules",
            "verifiedEquivalence"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { transformTrig } from 'fastcalc';\n\nconst simplified = transformTrig('(sin(x) + cos(x))^2 - sin(2*x)');\nconst reduced = transformTrig('sin(x)^2', { mode: 'reduce-power' });\nconst sumProd = transformTrig('sin(3*x) + sin(x)', { mode: 'sum-to-product' });\nconst prodSum = transformTrig('sin(3*x)*cos(x)', { mode: 'product-to-sum' });\nreturn {\n  simplified: simplified.expr,\n  reduced: reduced.expr,\n  sumToProduct: sumProd.expr,\n  productToSum: prodSum.expr,\n  verified: simplified.verifiedEquivalence,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TrigTransformResult."
    },
    {
      "id": "fastcalc-solvetrigequation",
      "groupId": "fastcalc-calc-trig",
      "name": "solveTrigEquation",
      "title": "Giải phương trình lượng giác cơ bản & cổ điển (xuất họ nghiệm kπ / k2π)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "TrigEquation"
      },
      "summary": "Giải chính xác các PT lượng giác cơ bản (sin, cos, tan, cot), PT tương ứng f(u)=g(v), bậc nhất a·sin u + b·cos u = c, bậc hai/đa thức, đẳng cấp bậc 2, đối xứng sin+cos, tích/phân thức kèm lọc ĐKXĐ và nghiệm trên [a, b].",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveTrigEquation(target: string, options?: TrigEquationOptions): TrigEquationResult",
        "parameters": [
          {
            "name": "target",
            "type": "string",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "TrigEquationOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "TrigEquationResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "equationType",
            "status",
            "normalizedExpr",
            "latex",
            "angleUnit",
            "domainConditions",
            "families",
            "extraneousFamilies",
            "rangeSolutions",
            "evaluateInRange"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveTrigEquation } from 'fastcalc';\n\nconst basic = solveTrigEquation('sin(2*x - pi/6) = sqrt(3)/2', { range: [0, Math.PI] });\nconst classic = solveTrigEquation('sin(x) + sqrt(3)*cos(x) = 1');\nconst homo = solveTrigEquation('sin(x)^2 - 3*sin(x)*cos(x) + 2*cos(x)^2 = 0');\nreturn {\n  basicType: basic.equationType,\n  basicFamilies: basic.families.map((f) => f.expr),\n  rangeRoots: basic.rangeSolutions.map((r) => r.exact),\n  classicFamilies: classic.families.map((f) => f.expr),\n  homoFamilies: homo.families.map((f) => f.expr),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TrigEquationResult."
    }
  ],
  "fastcalc-calc-conics-polar": [
    {
      "id": "fastcalc-createconic",
      "groupId": "fastcalc-calc-conics-polar",
      "name": "createConic",
      "title": "createConic (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Conic"
      },
      "summary": "Biểu tượng function thuộc nhóm Cô-nic, Tọa độ 2D & Hàm Ẩn, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createConic(spec: CreateConicSpec, options?: CreateConicOptions): ConicEntity",
        "parameters": [
          {
            "name": "spec",
            "type": "CreateConicSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateConicOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ConicEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "conicType",
            "coeffs",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createConic } from 'fastcalc';\n\nconst ellipse = createConic({ type: 'ellipse', center: [1, -1], a: 4, b: 2 }, { id: 'ell1' });\nreturn { id: ellipse.id, conicType: ellipse.conicType, atCenter: ellipse.evaluate(1, -1) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ConicEntity."
    },
    {
      "id": "fastcalc-computeconic",
      "groupId": "fastcalc-calc-conics-polar",
      "name": "computeConic",
      "title": "computeConic (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Conic"
      },
      "summary": "Biểu tượng function thuộc nhóm Cô-nic, Tọa độ 2D & Hàm Ẩn, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeConic(conic: ConicEntity, options?: ComputeConicOptions): FullConicAnalysisResult",
        "parameters": [
          {
            "name": "conic",
            "type": "ConicEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeConicOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FullConicAnalysisResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "FullConicAnalysisResult",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "conicType",
            "discriminant",
            "center",
            "eccentricity",
            "foci",
            "vertices",
            "rotationAngleRad",
            "rotationAngleDeg",
            "semiMajor",
            "semiMinor",
            "focalHalfDistance",
            "parameter",
            "latusRectum",
            "isDegenerate",
            "canonicalEquation",
            "canonicalLatex",
            "directrices",
            "asymptotes",
            "tangents"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createConic, computeConic } from 'fastcalc';\n\nconst hyp = createConic({ type: 'hyperbola', center: [0, 0], a: 3, b: 4 }, { id: 'hyp1' });\nconst info = computeConic(hyp);\nreturn { conicType: info.conicType, eccentricity: info.eccentricity, fociCount: info.foci.length };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FullConicAnalysisResult."
    },
    {
      "id": "fastcalc-createpolar",
      "groupId": "fastcalc-calc-conics-polar",
      "name": "createPolar",
      "title": "createPolar (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Polar"
      },
      "summary": "Biểu tượng function thuộc nhóm Cô-nic, Tọa độ 2D & Hàm Ẩn, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createPolar(rExprOrFn: string | ScalarFn, options?: CreatePolarOptions): PolarEntity",
        "parameters": [
          {
            "name": "rExprOrFn",
            "type": "string | ScalarFn",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreatePolarOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "PolarEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "thetaRange",
            "params",
            "evaluateRadius",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createPolar } from 'fastcalc';\n\nconst rose = createPolar('2*cos(3*t)', {\n  id: 'rose3',\n  thetaRange: [0, Math.PI],\n});\nreturn { id: rose.id, rAtZero: rose.evaluateRadius(0), ptAtZero: rose.evaluate(0) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PolarEntity."
    },
    {
      "id": "fastcalc-computepolaranalysis",
      "groupId": "fastcalc-calc-conics-polar",
      "name": "computePolarAnalysis",
      "title": "Khảo sát đường cong tọa độ cực r = r(θ) (độ dài cung, diện tích quạt, tiếp tuyến)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "PolarAnalysis"
      },
      "summary": "Tính độ dài cung cực ∫√(r² + r'²) dθ, diện tích hình quạt ½∫r² dθ, góc qua cực, tính đối xứng, khung bao và phương trình tiếp tuyến ngang/đứng/tại θ₀.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computePolarAnalysis(polar: PolarEntity, options?: ComputePolarAnalysisOptions): PolarAnalysisResult",
        "parameters": [
          {
            "name": "polar",
            "type": "PolarEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputePolarAnalysisOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "PolarAnalysisResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "thetaRange",
            "arcLength",
            "sectorArea",
            "rMin",
            "rMax",
            "poleAngles",
            "symmetry",
            "bounds",
            "tangent",
            "horizontalTangents",
            "verticalTangents"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createPolar, computePolarAnalysis } from 'fastcalc';\n\nconst cardioid = createPolar('2*(1 + cos(theta))', { thetaRange: [0, 2 * Math.PI] });\nconst analysis = computePolarAnalysis(cardioid, { at: Math.PI / 3, steps: 300 });\nreturn {\n  arcLength: Number(analysis.arcLength.toFixed(6)),\n  sectorArea: Number(analysis.sectorArea.toFixed(6)),\n  symXAxis: analysis.symmetry.xAxis,\n  tangentAtPiOver3: analysis.tangent?.line.equation,\n  horizontalCount: analysis.horizontalTangents.length,\n  verticalCount: analysis.verticalTangents.length,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PolarAnalysisResult."
    },
    {
      "id": "fastcalc-createimplicit",
      "groupId": "fastcalc-calc-conics-polar",
      "name": "createImplicit",
      "title": "createImplicit (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Implicit"
      },
      "summary": "Biểu tượng function thuộc nhóm Cô-nic, Tọa độ 2D & Hàm Ẩn, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createImplicit(exprOrFn: string | ((x: number, y: number, params?: Readonly<Record<string, number>>) => number), options?: CreateImplicitOptions): ImplicitEntity",
        "parameters": [
          {
            "name": "exprOrFn",
            "type": "string | ((x: number, y: number, params?: Readonly<Record<string, number>>) => number)",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateImplicitOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ImplicitEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "params",
            "bounds",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createImplicit } from 'fastcalc';\n\nconst folium = createImplicit('x^3 + y^3 - 3*x*y', {\n  id: 'folium',\n  bounds: { x: [-3, 3], y: [-3, 3] },\n});\nreturn { id: folium.id, residualAtOrigin: folium.evaluate(0, 0) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ImplicitEntity."
    },
    {
      "id": "fastcalc-computeimplicitanalysis",
      "groupId": "fastcalc-calc-conics-polar",
      "name": "computeImplicitAnalysis",
      "title": "Dựng đường đồng mức Marching Squares & tiếp tuyến đường cong ẩn F(x, y) = 0",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "ImplicitAnalysis"
      },
      "summary": "Trích xuất đường cong mức F(x, y) = c bằng thuật toán Marching Squares (khử điểm yên ngựa và nối chuỗi polyline), tính độ dài cung xấp xỉ, vector gradient (Fx, Fy), tiếp tuyến và pháp tuyến.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeImplicitAnalysis(target: ImplicitEntity | string, options?: ComputeImplicitAnalysisOptions): ImplicitAnalysisResult",
        "parameters": [
          {
            "name": "target",
            "type": "ImplicitEntity | string",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeImplicitAnalysisOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ImplicitAnalysisResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "level",
            "bounds",
            "resolution",
            "segments",
            "contours",
            "totalArcLength",
            "pointsCount",
            "tangent"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createImplicit, computeImplicitAnalysis } from 'fastcalc';\n\nconst curve = createImplicit('x^2 + y^2 - 25', { bounds: { x: [-6, 6], y: [-6, 6] } });\nconst info = computeImplicitAnalysis(curve, { resolution: 50, at: [3, 4] });\nreturn {\n  contours: info.contours.length,\n  arcLength: Number(info.totalArcLength.toFixed(4)),\n  gradientAt3_4: info.tangent?.gradient,\n  tangentLine: info.tangent?.tangentLine?.equation,\n  normalLine: info.tangent?.normalLine?.equation,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ImplicitAnalysisResult."
    },
    {
      "id": "fastcalc-computecoord2d",
      "groupId": "fastcalc-calc-conics-polar",
      "name": "computeCoord2D",
      "title": "Hình học giải tích phẳng Oxy (khoảng cách, trung điểm, vectơ)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Coord2D"
      },
      "summary": "Tính chính xác (dạng phân số & căn thức) khoảng cách 2 điểm, trung điểm, điểm chia đoạn theo tỉ số, phương trình đường thẳng, đường trung trực, trọng tâm, diện tích tam giác và tích vô hướng/góc 2 vectơ.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeCoord2D(input: Coord2DInput, options?: ComputeCoord2DOptions): Coord2DResult",
        "parameters": [
          {
            "name": "input",
            "type": "Coord2DInput",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeCoord2DOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "Coord2DResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeCoord2D } from 'fastcalc';\n\nconst seg = computeCoord2D({ A: [1, 2], B: [5, 8], C: [3, 1] });\nconst vec = computeCoord2D({ u: [2, 3], v: [-3, 2] });\nreturn {\n  distanceAB: seg.distance?.exact,\n  midpoint: [seg.midpoint?.x.exact, seg.midpoint?.y.exact],\n  centroid: [seg.centroid?.x.exact, seg.centroid?.y.exact],\n  triangleArea: seg.triangleArea?.exact,\n  isPerp: vec.isPerpendicular,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Coord2DResult."
    },
    {
      "id": "fastcalc-computelineparabola",
      "groupId": "fastcalc-calc-conics-polar",
      "name": "computeLineParabola",
      "title": "Tương giao đường thẳng (d) & Parabol (P) và biện luận tham số m",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "LineParabola"
      },
      "summary": "Tìm tọa độ giao điểm, tiếp điểm chính xác giữa đường thẳng và Parabol; khi có tham số m tự động biện luận ĐK cắt tại 2 điểm, tiếp xúc, vô giao điểm và giải điều kiện Vi-ét theo tham số m.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeLineParabola(spec: LineParabolaInput, options?: LineParabolaOptions): LineParabolaResult",
        "parameters": [
          {
            "name": "spec",
            "type": "LineParabolaInput",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "LineParabolaOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "LineParabolaResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "param",
            "isParametric",
            "intersectionEquation",
            "intersectionLatex",
            "relation",
            "intersections"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeLineParabola } from 'fastcalc';\n\nconst exact = computeLineParabola({ parabola: 'y = x^2', line: 'y = 2*x + 3' });\nconst param = computeLineParabola(\n  { parabola: 'y = x^2', line: 'y = 2*x + m' },\n  { vietaCondition: 'x1^2 + x2^2 = 10' },\n);\nreturn {\n  relation: exact.relation,\n  intersections: exact.intersections.map((p) => [p.x.exact, p.y.exact]),\n  twoIntersectionsM: param.parametricAnalysis?.twoIntersections.notation,\n  tangentM: param.parametricAnalysis?.tangentValues.map((v) => v.exact),\n  conditionM: param.parametricAnalysis?.conditionSatisfied,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LineParabolaResult."
    }
  ],
  "fastcalc-calc-functions": [
    {
      "id": "fastcalc-createfunction",
      "groupId": "fastcalc-calc-functions",
      "name": "createFunction",
      "title": "createFunction (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Function"
      },
      "summary": "Biểu tượng function thuộc nhóm Hàm số, Cực trị & Khảo sát, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createFunction(exprOrFn: string | ScalarFn, options?: CreateFunctionOptions): FunctionEntity",
        "parameters": [
          {
            "name": "exprOrFn",
            "type": "string | ScalarFn",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateFunctionOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FunctionEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "variable",
            "params",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction } from 'fastcalc';\n\nconst quad = createFunction('2*x^2 - 8*x + 6', { id: 'parabola' });\nreturn { id: quad.id, kind: quad.kind, atThree: quad.evaluate(3) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FunctionEntity."
    },
    {
      "id": "fastcalc-createcomposite",
      "groupId": "fastcalc-calc-functions",
      "name": "createComposite",
      "title": "createComposite (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Composite"
      },
      "summary": "Biểu tượng function thuộc nhóm Hàm số, Cực trị & Khảo sát, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createComposite(outer: string | ScalarFn | FunctionEntity | PiecewiseEntity, inner: string | ScalarFn | FunctionEntity | PiecewiseEntity, options?: CreateCompositeOptions): FunctionEntity",
        "parameters": [
          {
            "name": "outer",
            "type": "string | ScalarFn | FunctionEntity | PiecewiseEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "inner",
            "type": "string | ScalarFn | FunctionEntity | PiecewiseEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateCompositeOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FunctionEntity"
      },
      "outputContract": {
        "kind": "json",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "variable",
            "params",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createComposite } from 'fastcalc';\n\nconst comp = createComposite('sin(x)', 'x^2 + 1', { id: 'sinQuad' });\nreturn { id: comp.id, atZero: Number(comp.evaluate(0).toFixed(4)) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FunctionEntity."
    },
    {
      "id": "fastcalc-createtransform",
      "groupId": "fastcalc-calc-functions",
      "name": "createTransform",
      "title": "Biến đổi đồ thị (tịnh tiến, co giãn, đối xứng, trị tuyệt đối, chuỗi)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Transform"
      },
      "summary": "Tạo thực thể hàm mới từ các phép tịnh tiến f(x-dx)+dy, co giãn ky·f(kx·x), đối xứng Ox/Oy/O, biến đổi affine, absX/absY hoặc pipeline nhiều bước kèm lan truyền expr & domain.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createTransform(target: string | ScalarFn | FunctionEntity | PiecewiseEntity, transform: TransformInput, options?: CreateTransformOptions): FunctionEntity",
        "parameters": [
          {
            "name": "target",
            "type": "string | ScalarFn | FunctionEntity | PiecewiseEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "transform",
            "type": "TransformInput",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateTransformOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FunctionEntity"
      },
      "outputContract": {
        "kind": "json",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "variable",
            "params",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createTransform, computeRange } from 'fastcalc';\n\nconst g = createTransform('x^2', [{ kind: 'translate', dx: 1, dy: -4 }, 'absY']);\nreturn {\n  expr: g.expr,\n  atZero: g.evaluate(0),\n  atOne: g.evaluate(1),\n  range: computeRange(g).notation,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FunctionEntity."
    },
    {
      "id": "fastcalc-computedomain",
      "groupId": "fastcalc-calc-functions",
      "name": "computeDomain",
      "title": "Tìm tập xác định giải tích chính xác trên R (computeDomain)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Domain"
      },
      "summary": "Tìm tập xác định giải tích chính xác trên toàn trục số thực (phân thức, căn thức, lũy thừa hữu tỉ, lôgarit, lượng giác ngược, tan/cot, hàm nhiều công thức) xuất ký hiệu chuẩn + LaTeX, giữ tương thích dò số trên đoạn.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeDomain(target: EvaluableTarget, options?: ComputeDomainOptions): DomainResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeDomainOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "DomainResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "isExact",
            "domainSet",
            "notation",
            "latex",
            "isAllReal",
            "exactExcludedPoints",
            "conditions",
            "contains",
            "intervals",
            "excludedPoints",
            "isAllRealInRange"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeDomain } from 'fastcalc';\n\nconst dom = computeDomain('sqrt(x - 2) / (x - 5)');\nreturn {\n  isExact: dom.isExact,\n  notation: dom.notation,\n  latex: dom.latex,\n  hasTwo: dom.contains(2),\n  hasFive: dom.contains(5),\n  conditions: dom.conditions.map((c) => c.conditionExpr),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DomainResult."
    },
    {
      "id": "fastcalc-computerange",
      "groupId": "fastcalc-calc-functions",
      "name": "computeRange",
      "title": "Tìm tập giá trị chính xác của hàm số (computeRange)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Range"
      },
      "summary": "Tính tập giá trị trên TXĐ tự nhiên hoặc miền ràng buộc cho hàm bậc nhất, bậc hai, phân thức bậc 1/1 & 2/2, căn thức, trị tuyệt đối, mũ/lôgarit, a·sin+b·cos, piecewise và hàm tổng quát.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeRange(target: ScalarTarget, options?: ComputeRangeOptions): RangeResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeRangeOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "RangeResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "isExact",
            "method",
            "domain",
            "rangeSet",
            "notation",
            "latex",
            "min",
            "max",
            "contains"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeRange } from 'fastcalc';\n\nconst rat = computeRange('(x^2 + x + 1)/(x^2 + 1)');\nconst trig = computeRange('3*sin(2*x) - 4*cos(2*x) + 1');\nreturn {\n  ratRange: rat.notation,\n  ratMin: rat.min?.exact,\n  ratMax: rat.max?.exact,\n  trigRange: trig.notation,\n  method: trig.method,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RangeResult."
    },
    {
      "id": "fastcalc-computeasymptotes",
      "groupId": "fastcalc-calc-functions",
      "name": "computeAsymptotes",
      "title": "computeAsymptotes (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Asymptotes"
      },
      "summary": "Biểu tượng function thuộc nhóm Hàm số, Cực trị & Khảo sát, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeAsymptotes(target: EvaluableTarget, options?: ComputeAsymptotesOptions): AsymptotesResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeAsymptotesOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "AsymptotesResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "vertical",
            "horizontal",
            "oblique"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeAsymptotes } from 'fastcalc';\n\nconst rat = createFunction('(2*x^2 + 1) / (x - 1)', { id: 'ratAsymp' });\nconst res = computeAsymptotes(rat, { range: [-10, 10] });\nreturn { vertical: res.vertical, oblique: res.oblique };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AsymptotesResult."
    },
    {
      "id": "fastcalc-computesymmetry",
      "groupId": "fastcalc-calc-functions",
      "name": "computeSymmetry",
      "title": "Xét tính chẵn, lẻ, trục đối xứng x = x₀ & tâm đối xứng I(x₀, y₀)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Symmetry"
      },
      "summary": "Kiểm tra tính đối xứng qua 0 của TXĐ, phân loại even/odd/neither và tự động tìm trục đối xứng x = x₀ (parabol, GTTĐ, lượng giác) hoặc tâm đối xứng I(x₀, y₀) bất kì (bậc 3, phân thức nhất biến/bậc 2/1).",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSymmetry(target: EvaluableTarget, options?: ComputeSymmetryOptions): SymmetryResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeSymmetryOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "SymmetryResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "symmetry",
            "isEven",
            "isOdd",
            "hasSymmetryAxis",
            "symmetryAxis",
            "hasSymmetryCenter",
            "symmetryCenter"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeSymmetry } from 'fastcalc';\n\nreturn {\n  cubicOdd: computeSymmetry('x^3 - 5*x').symmetry,\n  paraAxis: computeSymmetry('x^2 - 4*x + 5').symmetryAxis?.equation,\n  cubicCenter: computeSymmetry('x^3 - 3*x^2 + 2').symmetryCenter?.notation,\n  homoCenter: computeSymmetry('(2*x + 1)/(x - 1)').symmetryCenter?.notation,\n  semiAxis: computeSymmetry('sqrt(4 - (x - 1)^2)').symmetryAxis?.equation,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SymmetryResult."
    },
    {
      "id": "fastcalc-computespecialpoints",
      "groupId": "fastcalc-calc-functions",
      "name": "computeSpecialPoints",
      "title": "computeSpecialPoints (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SpecialPoints"
      },
      "summary": "Biểu tượng function thuộc nhóm Hàm số, Cực trị & Khảo sát, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSpecialPoints(target: EvaluableTarget, options: ComputeSpecialPointsOptions): SpecialPointsResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeSpecialPointsOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SpecialPointsResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "xIntercepts",
            "yIntercept",
            "extrema",
            "inflectionPoints"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeSpecialPoints } from 'fastcalc';\n\nconst poly = createFunction('x^3 - 3*x', { id: 'specCubic' });\nconst pts = computeSpecialPoints(poly, { range: [-2.5, 2.5] });\nreturn {\n  xIntercepts: pts.xIntercepts.length,\n  yIntercept: pts.yIntercept,\n  extrema: pts.extrema.length,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SpecialPointsResult."
    },
    {
      "id": "fastcalc-computesummary",
      "groupId": "fastcalc-calc-functions",
      "name": "computeSummary",
      "title": "computeSummary (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Summary"
      },
      "summary": "Biểu tượng function thuộc nhóm Hàm số, Cực trị & Khảo sát, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSummary(target: EvaluableTarget, options?: ComputeSummaryOptions): SummaryResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeSummaryOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "SummaryResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "range",
            "symmetry",
            "roots",
            "yIntercept",
            "min",
            "max",
            "area"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeSummary } from 'fastcalc';\n\nconst fn = createFunction('x^2 - 2*x - 3', { id: 'sumQuad' });\nconst summary = computeSummary(fn, { range: [-2, 4] });\nreturn { roots: summary.roots, yIntercept: summary.yIntercept, min: summary.min };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SummaryResult."
    },
    {
      "id": "fastcalc-computeoptimum",
      "groupId": "fastcalc-calc-functions",
      "name": "computeOptimum",
      "title": "computeOptimum (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Optimum"
      },
      "summary": "Biểu tượng function thuộc nhóm Hàm số, Cực trị & Khảo sát, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeOptimum(target: EvaluableTarget, options: ComputeOptimumOptions): OptimumResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeOptimumOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "OptimumResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "min",
            "max",
            "localMinima",
            "localMaxima"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeOptimum } from 'fastcalc';\n\nconst quartic = createFunction('x^4 - 4*x^2 + 1', { id: 'doubleWell' });\nconst opt = computeOptimum(quartic, { range: [-2.5, 2.5], samples: 200 });\nreturn { min: opt.min, max: opt.max, localMinCount: opt.localMinima.length };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả OptimumResult."
    },
    {
      "id": "fastcalc-computealgebraicextremum",
      "groupId": "fastcalc-calc-functions",
      "name": "computeAlgebraicExtremum",
      "title": "Tìm cực trị đại số THCS chính xác (GTNN, GTLN trên R & miền điều kiện)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "AlgebraicExtremum"
      },
      "summary": "Đưa biểu thức về dạng tổng bình phương (hoàn thành bình phương 1 biến hoặc đa biến), áp dụng phương pháp miền giá trị Δx ≥ 0 cho phân thức bậc 2, AM-GM và chia khoảng GTTĐ để tìm GTNN/GTLN chính xác kèm dấu bằng.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeAlgebraicExtremum(expr: string, options?: AlgebraicExtremumOptions): AlgebraicExtremumResult",
        "parameters": [
          {
            "name": "expr",
            "type": "string",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "AlgebraicExtremumOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "AlgebraicExtremumResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "expr",
            "latex",
            "variables",
            "method",
            "domain",
            "canonicalForm",
            "canonicalLatex",
            "min",
            "max",
            "unboundedBelow",
            "unboundedAbove"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeAlgebraicExtremum } from 'fastcalc';\n\nconst mv = computeAlgebraicExtremum('x^2 + 2*y^2 - 2*x*y - 2*x - 4*y + 15');\nconst rat = computeAlgebraicExtremum('(x^2 + x + 1)/(x^2 + 1)');\nconst amgm = computeAlgebraicExtremum('x + 4/x', { constraints: ['x > 0'] });\nreturn {\n  sosForm: mv.canonicalForm,\n  mvMin: mv.min?.value.exact,\n  ratMin: rat.min?.value.exact,\n  ratMax: rat.max?.value.exact,\n  amgmMin: amgm.min?.value.exact,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AlgebraicExtremumResult."
    },
    {
      "id": "fastcalc-computeinverse",
      "groupId": "fastcalc-calc-functions",
      "name": "computeInverse",
      "title": "Tìm hàm ngược f^-1(x) chính xác & kiểm tra đơn ánh 1-1",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Inverse"
      },
      "summary": "Kiểm tra đơn điệu 1-1, suy ra công thức biểu thức symbolic f^-1(x), miền xác định/giá trị ngược, FunctionEntity mới và bộ đánh giá số chính xác.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeInverse(target: EvaluableTarget, options?: ComputeInverseOptions): InverseResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeInverseOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "InverseResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "isMonotonic",
            "isOneToOne",
            "direction",
            "isExact",
            "inverseExpr",
            "inverseLatex",
            "inverseFunction",
            "inverseDomain",
            "inverseRange",
            "points",
            "evaluateInverse"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeInverse } from 'fastcalc';\n\nconst inv = computeInverse('2*sqrt(x - 1) + 3');\nreturn {\n  isOneToOne: inv.isOneToOne,\n  inverseExpr: inv.inverseExpr,\n  inverseDomain: inv.inverseDomain?.notation,\n  atSeven: inv.evaluateInverse(7),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InverseResult."
    },
    {
      "id": "fastcalc-computelinerelation",
      "groupId": "fastcalc-calc-functions",
      "name": "computeLineRelation",
      "title": "computeLineRelation (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "LineRelation"
      },
      "summary": "Biểu tượng function thuộc nhóm Hàm số, Cực trị & Khảo sát, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeLineRelation(target: EvaluableTarget | LineSpec, options: ComputeLineRelationOptions): LineRelationResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget | LineSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeLineRelationOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "LineRelationResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "relation",
            "intersections"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeLineRelation } from 'fastcalc';\n\nconst f = createFunction('x^2', { id: 'relParab' });\nconst res = computeLineRelation(f, { line: { slope: 2, intercept: -1 }, range: [-2, 4] });\nreturn { relation: res.relation, intersections: res.intersections };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LineRelationResult."
    },
    {
      "id": "fastcalc-computeparamcondition",
      "groupId": "fastcalc-calc-functions",
      "name": "computeParamCondition",
      "title": "computeParamCondition (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "ParamCondition"
      },
      "summary": "Biểu tượng function thuộc nhóm Hàm số, Cực trị & Khảo sát, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeParamCondition(exprOrFn: string | ScalarFn | FunctionEntity, options: ComputeParamConditionOptions): ParamConditionResult",
        "parameters": [
          {
            "name": "exprOrFn",
            "type": "string | ScalarFn | FunctionEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeParamConditionOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "ParamConditionResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "paramName",
            "matchingValues",
            "totalTested"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeParamCondition } from 'fastcalc';\n\nconst res = computeParamCondition('x^2 - m*x + 1', {\n  paramName: 'm',\n  paramRange: [-4, 4],\n  xRange: [-5, 5],\n  paramSteps: 16,\n  predicate: (rootsCount) => rootsCount === 2,\n});\nreturn { paramName: res.paramName, matchingCount: res.matchingValues.length, totalTested: res.totalTested };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ParamConditionResult."
    },
    {
      "id": "fastcalc-computesolutionsat",
      "groupId": "fastcalc-calc-functions",
      "name": "computeSolutionsAt",
      "title": "computeSolutionsAt (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SolutionsAt"
      },
      "summary": "Biểu tượng function thuộc nhóm Hàm số, Cực trị & Khảo sát, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSolutionsAt(target: EvaluableTarget, options: ComputeSolutionsAtOptions): readonly number[]",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeSolutionsAtOptions",
            "required": true,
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
      "exampleCode": "import { createFunction, computeSolutionsAt } from 'fastcalc';\n\nconst trig = createFunction('sin(x)', { id: 'trigWave' });\nconst roots = computeSolutionsAt(trig, { range: [0, 7], y: 0.5, samples: 200 });\nreturn { solutionCount: roots.length, firstRoot: roots[0] };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
    }
  ],
  "fastcalc-calc-curves": [
    {
      "id": "fastcalc-createparametric",
      "groupId": "fastcalc-calc-curves",
      "name": "createParametric",
      "title": "createParametric (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Parametric"
      },
      "summary": "Biểu tượng function thuộc nhóm Đường cong Tham số, Ghép mảnh & Spline, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createParametric(xExprOrFn: string | ScalarFn, yExprOrFn: string | ScalarFn, options?: CreateParametricOptions): ParametricEntity",
        "parameters": [
          {
            "name": "xExprOrFn",
            "type": "string | ScalarFn",
            "required": true,
            "description": ""
          },
          {
            "name": "yExprOrFn",
            "type": "string | ScalarFn",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateParametricOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ParametricEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "tRange",
            "params",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createParametric } from 'fastcalc';\n\nconst lissajous = createParametric('3*cos(t)', '2*sin(2*t)', {\n  id: 'lissajous',\n  tRange: [0, 2 * Math.PI],\n});\nreturn { id: lissajous.id, start: lissajous.evaluate(0) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ParametricEntity."
    },
    {
      "id": "fastcalc-createpiecewise",
      "groupId": "fastcalc-calc-curves",
      "name": "createPiecewise",
      "title": "createPiecewise (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Piecewise"
      },
      "summary": "Biểu tượng function thuộc nhóm Đường cong Tham số, Ghép mảnh & Spline, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createPiecewise(branches: readonly PiecewiseBranchInput[], options?: CreatePiecewiseOptions): PiecewiseEntity",
        "parameters": [
          {
            "name": "branches",
            "type": "readonly PiecewiseBranchInput[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreatePiecewiseOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "PiecewiseEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "branches",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createPiecewise } from 'fastcalc';\n\nconst pw = createPiecewise([\n  { range: [-5, 0], expr: '-x + 1' },\n  { range: [0, 5], expr: 'x^2 + 1' },\n], { id: 'pwRamp' });\nreturn { id: pw.id, atNeg2: pw.evaluate(-2), atTwo: pw.evaluate(2) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PiecewiseEntity."
    },
    {
      "id": "fastcalc-derivepiecewisebranch",
      "groupId": "fastcalc-calc-curves",
      "name": "derivePiecewiseBranch",
      "title": "derivePiecewiseBranch (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "derivePiecewiseBranch"
      },
      "summary": "Biểu tượng function thuộc nhóm Đường cong Tham số, Ghép mảnh & Spline, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "derivePiecewiseBranch(piecewise: PiecewiseEntity, branchIndex: number, options?: DerivePiecewiseBranchOptions): FunctionEntity",
        "parameters": [
          {
            "name": "piecewise",
            "type": "PiecewiseEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "branchIndex",
            "type": "number",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "DerivePiecewiseBranchOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FunctionEntity"
      },
      "outputContract": {
        "kind": "json",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "variable",
            "params",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createPiecewise, derivePiecewiseBranch } from 'fastcalc';\n\nconst pw = createPiecewise([\n  { range: [-3, 1], expr: '2*x + 3' },\n  { range: [1, 5], expr: 'x^2 + 4' },\n], { id: 'pwSrc' });\nconst branch = derivePiecewiseBranch(pw, 1, { id: 'secondBranch' });\nreturn { id: branch.id, atThree: branch.evaluate(3) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FunctionEntity."
    },
    {
      "id": "fastcalc-createpolyline",
      "groupId": "fastcalc-calc-curves",
      "name": "createPolyline",
      "title": "createPolyline (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Polyline"
      },
      "summary": "Biểu tượng function thuộc nhóm Đường cong Tham số, Ghép mảnh & Spline, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createPolyline(points: readonly Point2D[], options?: CreatePolylineOptions): PolylineEntity",
        "parameters": [
          {
            "name": "points",
            "type": "readonly Point2D[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreatePolylineOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "PolylineEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "points",
            "closed",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createPolyline } from 'fastcalc';\n\nconst tri = createPolyline([[0, 0], [4, 0], [2, 3]], { id: 'triWave', closed: true });\nreturn { id: tri.id, vertexCount: tri.points.length, closed: tri.closed };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PolylineEntity."
    },
    {
      "id": "fastcalc-createspline",
      "groupId": "fastcalc-calc-curves",
      "name": "createSpline",
      "title": "createSpline (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Spline"
      },
      "summary": "Biểu tượng function thuộc nhóm Đường cong Tham số, Ghép mảnh & Spline, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createSpline(points: readonly Point2D[], options?: CreateSplineOptions): SplineEntity",
        "parameters": [
          {
            "name": "points",
            "type": "readonly Point2D[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateSplineOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "SplineEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "points",
            "tension",
            "closed",
            "mode",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createSpline } from 'fastcalc';\n\nconst sp = createSpline([[0, 0], [1, 2], [3, 1], [4, 3]], { id: 'smoothSp', tension: 0.5 });\nreturn { id: sp.id, midpoint: sp.evaluate(0.5) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SplineEntity."
    },
    {
      "id": "fastcalc-computecurvepath",
      "groupId": "fastcalc-calc-curves",
      "name": "computeCurvePath",
      "title": "computeCurvePath (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "CurvePath"
      },
      "summary": "Biểu tượng function thuộc nhóm Đường cong Tham số, Ghép mảnh & Spline, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeCurvePath(target: EvaluableTarget | ParametricEntity | PolarEntity | SplineEntity | ImplicitEntity | ConicEntity, options?: ComputeCurvePathOptions): readonly Point2D[]",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget | ParametricEntity | PolarEntity | SplineEntity | ImplicitEntity | ConicEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeCurvePathOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "readonly Point2D[]"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "readonly Point2D[]",
        "fields": [],
        "runtime": {
          "types": [
            "array"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeCurvePath } from 'fastcalc';\n\nconst wave = createFunction('cos(2*x)', { id: 'cosWave' });\nconst pts = computeCurvePath(wave, { range: [0, Math.PI], samples: 16 });\nreturn { pointCount: pts.length, first: pts[0], last: pts[pts.length - 1] };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly Point2D[]."
    },
    {
      "id": "fastcalc-computecurveintersections",
      "groupId": "fastcalc-calc-curves",
      "name": "computeCurveIntersections",
      "title": "computeCurveIntersections (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "CurveIntersections"
      },
      "summary": "Biểu tượng function thuộc nhóm Đường cong Tham số, Ghép mảnh & Spline, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeCurveIntersections(fTarget: EvaluableTarget, gTarget: EvaluableTarget, options: ComputeCurveIntersectionsOptions): readonly Point2D[]",
        "parameters": [
          {
            "name": "fTarget",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "gTarget",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeCurveIntersectionsOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "readonly Point2D[]"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "readonly Point2D[]",
        "fields": [],
        "runtime": {
          "types": [
            "array"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeCurveIntersections } from 'fastcalc';\n\nconst f1 = createFunction('x^2', { id: 'parab' });\nconst f2 = createFunction('2*x + 3', { id: 'secant' });\nconst pts = computeCurveIntersections(f1, f2, { range: [-2, 4], samples: 200 });\nreturn { count: pts.length, points: pts };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly Point2D[]."
    },
    {
      "id": "fastcalc-computeparametricanalysis",
      "groupId": "fastcalc-calc-curves",
      "name": "computeParametricAnalysis",
      "title": "computeParametricAnalysis (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "ParametricAnalysis"
      },
      "summary": "Biểu tượng function thuộc nhóm Đường cong Tham số, Ghép mảnh & Spline, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeParametricAnalysis(entity: ParametricEntity, options?: ComputeParametricAnalysisOptions): ParametricAnalysisResult",
        "parameters": [
          {
            "name": "entity",
            "type": "ParametricEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeParametricAnalysisOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ParametricAnalysisResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "tRange",
            "arcLength",
            "bounds",
            "startPoint",
            "endPoint"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createParametric, computeParametricAnalysis } from 'fastcalc';\n\nconst cycloid = createParametric('t - sin(t)', '1 - cos(t)', {\n  id: 'cycloid',\n  tRange: [0, 2 * Math.PI],\n});\nconst info = computeParametricAnalysis(cycloid, { steps: 120 });\nreturn { arcLength: Number(info.arcLength.toFixed(3)), endPoint: info.endPoint };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ParametricAnalysisResult."
    },
    {
      "id": "fastcalc-solveparametriccalculus",
      "groupId": "fastcalc-calc-curves",
      "name": "solveParametricCalculus",
      "title": "Biện luận giải tích bài toán giải tích chứa tham số m (ra tập khoảng liên tục)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "ParametricCalculus"
      },
      "summary": "Tìm tập giá trị liên tục chính xác của tham số m (IntervalSetEntity) cho đơn điệu trên R hoặc K, số cực trị / điều kiện Vi-ét nghiệm f'(x)=0, và biện luận số nghiệm phương trình f(x) = g(m).",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveParametricCalculus(target: string | ParametricCalculusSpec, options?: SolveParametricCalculusOptions): ParametricCalculusResult",
        "parameters": [
          {
            "name": "target",
            "type": "string | ParametricCalculusSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "SolveParametricCalculusOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ParametricCalculusResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "mode",
            "variable",
            "param",
            "expr",
            "derivativeExpr",
            "isExact",
            "solutionSet",
            "notation",
            "latex",
            "cases",
            "contains"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveParametricCalculus } from 'fastcalc';\n\nconst monoR = solveParametricCalculus('(1/3)*x^3 - m*x^2 + (m + 2)*x', {\n  mode: 'monotonicity',\n  direction: 'increasing',\n});\nconst vieta = solveParametricCalculus('x^3 - 3*m*x^2 + 3*(m^2 - 1)*x', {\n  mode: 'extremum',\n  extremumCondition: 'x1 > 0, x2 > 0',\n});\nconst roots3 = solveParametricCalculus('x^3 - 3*x = m', {\n  mode: 'root-count',\n  rootCount: 3,\n});\nreturn {\n  monoR: monoR.notation,\n  vietaPositive: vieta.notation,\n  threeRoots: roots3.notation,\n  allRootCases: roots3.cases.map((c) => ({ count: c.count, m: c.notation })),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ParametricCalculusResult."
    },
    {
      "id": "fastcalc-computekinematics",
      "groupId": "fastcalc-calc-curves",
      "name": "computeKinematics",
      "title": "computeKinematics (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Kinematics"
      },
      "summary": "Biểu tượng function thuộc nhóm Đường cong Tham số, Ghép mảnh & Spline, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeKinematics(target: ParametricEntity | EvaluableTarget, options: ComputeKinematicsOptions): KinematicsResult",
        "parameters": [
          {
            "name": "target",
            "type": "ParametricEntity | EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeKinematicsOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "KinematicsResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "t",
            "position",
            "velocity",
            "acceleration",
            "speed",
            "curvature"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createParametric, computeKinematics } from 'fastcalc';\n\nconst helix2d = createParametric('2*cos(t)', '2*sin(t)', { id: 'orbit', tRange: [0, 2 * Math.PI] });\nconst kin = computeKinematics(helix2d, { at: Math.PI / 4 });\nreturn { speed: Number(kin.speed.toFixed(4)), curvature: Number(kin.curvature.toFixed(4)) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả KinematicsResult."
    }
  ],
  "fastcalc-calc-derivatives": [
    {
      "id": "fastcalc-computelimit",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeLimit",
      "title": "Tính giới hạn hàm số symbolic & khử 7 dạng vô định (L'Hôpital / liên hợp)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Limit"
      },
      "summary": "Tính giới hạn hữu hạn/vô cực tại điểm x₀± hoặc ±∞: rút gọn phân thức, liên hợp căn bậc 2–3, quy tắc L'Hôpital, thứ tự tăng trưởng eˣ ≫ xᵇ ≫ lnᵃ x, định lí kẹp, phát hiện dao động sin(1/x) và khử cả 7 dạng vô định (0/0, ∞/∞, 0·∞, ∞-∞, 1^∞, 0⁰, ∞⁰).",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeLimit(target: ScalarTarget, options: ComputeLimitOptions): LimitResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeLimitOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "LimitResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "exists",
            "value",
            "left",
            "right",
            "at",
            "direction"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeLimit } from 'fastcalc';\n\nconst zeroZero = computeLimit('(sqrt(x + 3) - 2)/(x - 1)', { at: 1 });\nconst trig = computeLimit('(x - sin(x))/x^3', { at: 0 });\nconst infDom = computeLimit('exp(x)/x^100', { at: Infinity });\nconst radNegInf = computeLimit('sqrt(4*x^2 + 3*x) + 2*x', { at: -Infinity });\nconst oneInf = computeLimit('(1 + 3/x)^(2*x)', { at: Infinity });\nconst osc = computeLimit('sin(1/x)', { at: 0 });\nreturn {\n  radicalZeroZero: zeroZero.exactValue?.exact,\n  trigLhopital: trig.exactValue?.exact,\n  expDominates: infDom.value,\n  radNegInf: radNegInf.exactValue?.exact,\n  oneInfExact: oneInf.exactValue?.exact,\n  oscStatus: osc.status,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LimitResult."
    },
    {
      "id": "fastcalc-computecontinuity",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeContinuity",
      "title": "Xét tính liên tục & phân loại điểm gián đoạn tại x₀",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Continuity"
      },
      "summary": "Kiểm tra f(x₀) và giới hạn trái/phải symbolic tại x₀ để kết luận hàm liên tục hay gián đoạn loại khử được (removable), bước nhảy (jump), vô cực (infinite) hoặc thiếu giá trị (missing).",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeContinuity(target: ScalarTarget, options: ComputeContinuityOptions): ContinuityResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeContinuityOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "ContinuityResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "continuous",
            "at",
            "value",
            "leftLimit",
            "rightLimit",
            "discontinuityType"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeContinuity, createPiecewise } from 'fastcalc';\n\nconst removable = computeContinuity('(x^2 - 1)/(x - 1)', { at: 1 });\nconst pole = computeContinuity('1/(x - 2)', { at: 2 });\nconst pw = createPiecewise([\n  { condition: (x) => x < 1, expr: '2*x' },\n  { condition: (x) => x >= 1, expr: 'x + 5' },\n]);\nconst jump = computeContinuity(pw, { at: 1 });\nreturn {\n  removableType: removable.discontinuityType,\n  removableLimits: [removable.leftLimit, removable.rightLimit],\n  poleType: pole.discontinuityType,\n  jumpType: jump.discontinuityType,\n  jumpLimits: [jump.leftLimit, jump.rightLimit],\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContinuityResult."
    },
    {
      "id": "fastcalc-computeintervalcontinuity",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeIntervalContinuity",
      "title": "Xét tính liên tục trên khoảng (a, b) hoặc đoạn [a, b]",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "IntervalContinuity"
      },
      "summary": "Phân tích tập xác định symbolic, điểm gián đoạn trong (a, b) (lỗ hổng, tiệm cận tan/phân thức, hàm bậc thang floor, ghép nhánh piecewise) và giới hạn một phía tại hai đầu mút [a, b], xuất kèm các khoảng liên tục IntervalSetEntity.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeIntervalContinuity(target: ScalarTarget, options: ComputeIntervalContinuityOptions): IntervalContinuityResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeIntervalContinuityOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "IntervalContinuityResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "continuous",
            "range",
            "leftClosed",
            "rightClosed",
            "variable",
            "isDefinedOnInterval",
            "discontinuities",
            "continuousIntervals",
            "leftEndpointValue",
            "rightEndpointValue",
            "leftEndpointRightLimit",
            "rightEndpointLeftLimit",
            "method"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeIntervalContinuity } from 'fastcalc';\n\nconst hole = computeIntervalContinuity('(x^2 - 1)/(x - 1)', { range: [0, 2] });\nconst sqrtClosed = computeIntervalContinuity('sqrt(x)', { range: [0, 4] });\nconst stepFn = computeIntervalContinuity('floor(x)', { range: [0.2, 2.5] });\nreturn {\n  holeContinuous: hole.continuous,\n  holeAt: hole.discontinuities[0]?.at,\n  holeIntervals: hole.continuousIntervals.notation,\n  sqrtClosedContinuous: sqrtClosed.continuous,\n  floorJumps: stepFn.discontinuities.map((d) => d.at),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IntervalContinuityResult."
    },
    {
      "id": "fastcalc-verifyintermediatevalue",
      "groupId": "fastcalc-calc-derivatives",
      "name": "verifyIntermediateValue",
      "title": "Kiểm chứng định lí Giá trị Trung gian (Bolzano–Cauchy) & dò nghiệm",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "check",
        "targetObject": "IntermediateValue"
      },
      "summary": "Kiểm tra tính liên tục trên đoạn đóng [a, b] và điều kiện đổi dấu (f(a) - c)(f(b) - c) ≤ 0 để khẳng định tồn tại nghiệm f(x) = c hoặc f(x) = g(x), đồng thời chia đôi tìm nghiệm minh chứng (witnesses) chính xác.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "verifyIntermediateValue(target: ScalarTarget, options: VerifyIntermediateValueOptions): IntermediateValueResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "VerifyIntermediateValueOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "IntermediateValueResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "holds",
            "continuousOnClosedInterval",
            "range",
            "targetValue",
            "leftValue",
            "rightValue",
            "diffAtLeft",
            "diffAtRight",
            "signChangeGuaranteed",
            "hasSolution",
            "witnesses",
            "residualAtWitnesses",
            "continuity",
            "reason"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { verifyIntermediateValue } from 'fastcalc';\n\nconst cubic = verifyIntermediateValue('x^3 - 3*x + 1', { range: [0, 1] });\nconst cosEqX = verifyIntermediateValue('cos(x)', { range: [0, 1], rhs: 'x' });\nconst pole = verifyIntermediateValue('1/(x - 1)', { range: [0, 2] });\nreturn {\n  cubicHolds: cubic.holds,\n  cubicWitness: Number(cubic.witnesses[0]?.toFixed(6)),\n  cosWitness: Number(cosEqX.witnesses[0]?.toFixed(6)),\n  poleContinuous: pole.continuousOnClosedInterval,\n  poleHolds: pole.holds,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IntermediateValueResult."
    },
    {
      "id": "fastcalc-computelhopitalsteps",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeLhopitalSteps",
      "title": "Xuất từng bước biến đổi theo quy tắc L'Hôpital",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "LhopitalSteps"
      },
      "summary": "Tự động lấy đạo hàm tử/mẫu theo từng bậc qua AST khi gặp 0/0 hoặc ∞/∞.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeLhopitalSteps(numExpr: string, denExpr: string, options?: { readonly at?: number | undefined; readonly maxOrder?: number | undefined; }): LhopitalStepsResult",
        "parameters": [
          {
            "name": "numExpr",
            "type": "string",
            "required": true,
            "description": ""
          },
          {
            "name": "denExpr",
            "type": "string",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "{ readonly at?: number | undefined; readonly maxOrder?: number | undefined; }",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "LhopitalStepsResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "at",
            "steps",
            "limitValue"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeLhopitalSteps } from 'fastcalc';\n\nreturn computeLhopitalSteps('sin(x)', 'x', { at: 0 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LhopitalStepsResult."
    },
    {
      "id": "fastcalc-computesequencelimit",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeSequenceLimit",
      "title": "Tính giới hạn dãy số lim(n→∞) uₙ theo ngữ nghĩa rời rạc n ∈ ℕ",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SequenceLimit"
      },
      "summary": "Giải chính xác giới hạn dãy phân thức hữu tỉ, hiệu căn thức liên hợp, tỉ số hàm mũ chủ đạo, dạng Euler (1 + a/n)^(bn), CSC/CSN, dãy đan dấu (-1)ⁿ / sin(kπn), hệ thức truy hồi và định lí kẹp.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSequenceLimit(target: SequenceTarget, options?: ComputeSequenceLimitOptions): SequenceLimitResult",
        "parameters": [
          {
            "name": "target",
            "type": "SequenceTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeSequenceLimitOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "SequenceLimitResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "status",
            "exists",
            "value",
            "exactValue",
            "latex",
            "method",
            "indeterminateForm",
            "expr",
            "tailTerms"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeSequenceLimit, createSequence } from 'fastcalc';\n\nconst rat = computeSequenceLimit('(2*n^2 + 3*n - 1)/(5*n^2 + 4)');\nconst rad = computeSequenceLimit('sqrt(n^2 + 3*n) - n');\nconst exp = computeSequenceLimit('(3^n + 2*4^n)/(4^(n + 1) - 5*2^n)');\nconst euler = computeSequenceLimit('(1 + 2/n)^(3*n)');\nconst rec = createSequence({ recurrence: '0.5*u + 3', initial: [0] });\nconst osc = computeSequenceLimit('(-1)^n');\nreturn {\n  ratExact: rat.exactValue?.exact,\n  radValue: rad.value,\n  expExact: exp.exactValue?.exact,\n  eulerApprox: Number(euler.value?.toFixed(4)),\n  recLimit: computeSequenceLimit(rec).value,\n  oscStatus: osc.status,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SequenceLimitResult."
    },
    {
      "id": "fastcalc-computestolzlimit",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeStolzLimit",
      "title": "Giới hạn dãy qua định lí Stolz–Cesaro",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "StolzLimit"
      },
      "summary": "Tính lim (a_n / b_n) dựa trên tỉ số sai phân (a_{n+1} - a_n) / (b_{n+1} - b_n).",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeStolzLimit(aSeqOrFn: SequenceEntity | ((n: number) => number), bSeqOrFn: SequenceEntity | ((n: number) => number), options?: { readonly nValues?: readonly number[] | undefined; readonly tolerance?: number | undefined; }): StolzLimitResult",
        "parameters": [
          {
            "name": "aSeqOrFn",
            "type": "SequenceEntity | ((n: number) => number)",
            "required": true,
            "description": ""
          },
          {
            "name": "bSeqOrFn",
            "type": "SequenceEntity | ((n: number) => number)",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "{ readonly nValues?: readonly number[] | undefined; readonly tolerance?: number | undefined; }",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "StolzLimitResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "StolzLimitResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"stolz-limit\""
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
            "name": "ratioSequenceTail",
            "type": "readonly number[]"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "exists",
            "value",
            "ratioSequenceTail"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeStolzLimit } from 'fastcalc';\n\nreturn computeStolzLimit((n) => n * n, (n) => n * (n + 1));",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả StolzLimitResult."
    },
    {
      "id": "fastcalc-computederivative",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeDerivative",
      "title": "Đạo hàm symbolic f'(x) & đạo hàm cấp cao f^(n)(x)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Derivative"
      },
      "summary": "Tính đạo hàm symbolic (AST + rút gọn phân thức GCD) cho đa thức, phân thức, lượng giác, mũ/lôgarit, căn thức đến cấp 20 (hoặc sai phân số cho callback đến cấp 8), xuất expr, LaTeX, giá trị chính xác tại x₀ và FunctionEntity đạo hàm.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeDerivative(target: ScalarTarget, options?: ComputeDerivativeOptions): DerivativeResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeDerivativeOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "DerivativeResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "order",
            "variable",
            "isSymbolic",
            "expr",
            "latex",
            "at",
            "value",
            "exactValue",
            "derivativeFunction",
            "evaluate"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeDerivative } from 'fastcalc';\n\nconst d1 = computeDerivative('(2*x + 1)/(x - 1)', { at: 3 });\nconst dSin = computeDerivative('sin(2*x)', { at: 0 });\nconst d5 = computeDerivative('x^5 - 2*x^3', { order: 3, at: 2 });\nreturn {\n  ratDerivExpr: d1.expr,\n  ratDerivAt3: d1.exactValue?.exact,\n  sinDerivExpr: dSin.expr,\n  sinDerivAt0: dSin.value,\n  order3At2: d5.exactValue?.exact,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DerivativeResult.",
      "scenarios": [
        {
          "id": "compute",
          "label": "Đạo hàm cấp 1 và cấp 3 chính xác",
          "kind": "compute",
          "code": "import { computeDerivative } from 'fastcalc';\n\nconst d1 = computeDerivative('(2*x + 1)/(x - 1)', { at: 3 });\nconst d5 = computeDerivative('x^5 - 2*x^3', { order: 3, at: 2 });\nreturn { ratDerivExpr: d1.expr, ratDerivAt3: d1.exactValue?.exact, order3At2: d5.exactValue?.exact };",
          "expectedOutput": "ratDerivAt3: \"-3/4\", order3At2: \"228\""
        },
        {
          "id": "visual",
          "label": "Vẽ đồ thị hàm đạo hàm f'(x) ra SVG",
          "kind": "visual",
          "code": "import { computeDerivative } from 'fastcalc';\nimport { createSceneBuilder } from 'fastcalc/ir';\nimport { renderSvg } from 'fastcalc/svg';\nconst derivative = computeDerivative('x^3 - 3*x', { variable: 'x', at: 2 });\nconst curve = (f) => Array.from({ length: 41 }, (_, i) => [-2 + i / 10, f(-2 + i / 10)]);\nconst scene = createSceneBuilder({ title: 'f và f′' })\n  .setViewport({ x: [-2, 2], y: [-4, 10] })\n  .addPolyline({ id: 'f', points: curve((x) => x ** 3 - 3 * x), stroke: '#2563eb' })\n  .addPolyline({ id: 'df', points: curve((x) => 3 * x * x - 3), stroke: '#dc2626' })\n  .build();\nreturn { svg: renderSvg(scene), derivative };",
          "expectedOutput": "SVG parabol đạo hàm y' = 3x² - 3"
        },
        {
          "id": "edge",
          "label": "Đạo hàm cấp cao hơn bậc đa thức",
          "kind": "edge",
          "code": "import { computeDerivative } from 'fastcalc';\n\nconst d = computeDerivative('x^2 + 5*x - 1', { order: 3, at: 10 });\nreturn { expr: d.expr, value: d.value };",
          "expectedOutput": "expr: \"0\", value: 0"
        }
      ]
    },
    {
      "id": "fastcalc-derivederivative",
      "groupId": "fastcalc-calc-derivatives",
      "name": "deriveDerivative",
      "title": "Sinh thực thể hàm đạo hàm FunctionEntity f^(n)(x)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "deriveDerivative"
      },
      "summary": "Tạo thực thể FunctionEntity bất biến biểu diễn đạo hàm cấp n của hàm số/biểu thức (giữ công thức symbolic khi có AST) và đăng ký tùy chọn vào FastCalcContext.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "deriveDerivative(target: ScalarTarget, options?: DeriveDerivativeOptions): FunctionEntity",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "DeriveDerivativeOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FunctionEntity"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "variable",
            "params",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { deriveDerivative, computeSolutionsAt } from 'fastcalc';\n\nconst fPrime = deriveDerivative('x^3 - 3*x + 1');\nreturn {\n  derivativeExpr: fPrime.expr,\n  atTwo: fPrime.evaluate(2),\n  criticalPoints: computeSolutionsAt(fPrime, { range: [-3, 3] }),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FunctionEntity."
    },
    {
      "id": "fastcalc-computedifferential",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeDifferential",
      "title": "Vi phân dy = f'(x)dx & xấp xỉ tuyến tính L(x)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Differential"
      },
      "summary": "Tính công thức vi phân symbolic dy = f'(x)dx, giá trị vi phân tại (x₀, dx), phương trình xấp xỉ tuyến tính L(x) = f(x₀) + f'(x₀)(x - x₀), sai số xấp xỉ và giá trị phân số chính xác.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeDifferential(target: ScalarTarget, options?: ComputeDifferentialOptions): DifferentialResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeDifferentialOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "DifferentialResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "isSymbolic",
            "derivativeExpr",
            "derivativeLatex",
            "differentialExpr",
            "differentialLatex",
            "at",
            "dx",
            "valueAt",
            "slopeAt",
            "differential",
            "linearExpr",
            "linearLatex",
            "linearApproximation",
            "actualValue",
            "actualChange",
            "approximationError",
            "exactSlope",
            "exactDifferential",
            "linearize"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeDifferential } from 'fastcalc';\n\nconst diff = computeDifferential('sqrt(x)', { at: 4, dx: 0.1 });\nreturn {\n  differentialExpr: diff.differentialExpr,\n  exactSlope: diff.exactSlope?.exact,\n  exactDy: diff.exactDifferential?.exact,\n  linearExpr: diff.linearExpr,\n  approxSqrt41: diff.linearApproximation,\n  actualSqrt41: diff.actualValue,\n  error: diff.approximationError,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DifferentialResult."
    },
    {
      "id": "fastcalc-computedifferentiability",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeDifferentiability",
      "title": "computeDifferentiability (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Differentiability"
      },
      "summary": "Biểu tượng function thuộc nhóm Giới hạn, Liên tục & Đạo hàm, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeDifferentiability(target: EvaluableTarget, options: ComputeDifferentiabilityOptions): DifferentiabilityResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeDifferentiabilityOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "DifferentiabilityResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "differentiable",
            "at",
            "derivative",
            "leftDerivative",
            "rightDerivative"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeDifferentiability } from 'fastcalc';\n\nconst cusp = createFunction('abs(x - 2)', { id: 'absCorner' });\nconst res = computeDifferentiability(cusp, { at: 2 });\nreturn {\n  differentiable: res.differentiable,\n  leftDerivative: res.leftDerivative,\n  rightDerivative: res.rightDerivative,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DifferentiabilityResult."
    },
    {
      "id": "fastcalc-computeconcavity",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeConcavity",
      "title": "computeConcavity (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Concavity"
      },
      "summary": "Biểu tượng function thuộc nhóm Giới hạn, Liên tục & Đạo hàm, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeConcavity(target: EvaluableTarget, options: ComputeConcavityOptions): ConcavityResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeConcavityOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "ConcavityResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "intervals",
            "inflectionPoints"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeConcavity } from 'fastcalc';\n\nconst cubic = createFunction('x^3 - 3*x^2 + 2', { id: 'concCubic' });\nconst res = computeConcavity(cubic, { range: [-1, 3], samples: 120 });\nreturn { intervals: res.intervals.length, inflectionPoints: res.inflectionPoints };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ConcavityResult."
    },
    {
      "id": "fastcalc-computetangents",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeTangents",
      "title": "computeTangents (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Tangents"
      },
      "summary": "Biểu tượng function thuộc nhóm Giới hạn, Liên tục & Đạo hàm, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeTangents(target: EvaluableTarget | PolarEntity, options: ComputeTangentsOptions): LineEquationResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget | PolarEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeTangentsOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "LineEquationResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "point",
            "slope",
            "intercept",
            "equation",
            "evaluate"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeTangents } from 'fastcalc';\n\nconst expFn = createFunction('exp(x)', { id: 'expCurve' });\nconst tan = computeTangents(expFn, { at: 0 });\nreturn { slope: Number(tan.slope.toFixed(3)), equation: tan.equation };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LineEquationResult."
    },
    {
      "id": "fastcalc-computenormal",
      "groupId": "fastcalc-calc-derivatives",
      "name": "computeNormal",
      "title": "computeNormal (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Normal"
      },
      "summary": "Biểu tượng function thuộc nhóm Giới hạn, Liên tục & Đạo hàm, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeNormal(target: EvaluableTarget, options: ComputeNormalOptions): LineEquationResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeNormalOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "LineEquationResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "point",
            "slope",
            "intercept",
            "equation",
            "evaluate"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeNormal } from 'fastcalc';\n\nconst curve = createFunction('x^2', { id: 'normParab' });\nconst norm = computeNormal(curve, { at: 1 });\nreturn { slope: Number(norm.slope.toFixed(3)), equation: norm.equation };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LineEquationResult."
    },
    {
      "id": "fastcalc-solvetangentlines",
      "groupId": "fastcalc-calc-derivatives",
      "name": "solveTangentLines",
      "title": "Giải các bài toán tiếp tuyến đồ thị (qua điểm, hệ số góc k, song song, vuông góc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "TangentLines"
      },
      "summary": "Tìm tất cả phương trình tiếp tuyến của y = f(x) tại x₀ (at), tại tung độ y₀ (atY), biết hệ số góc k (slope), song song đường thẳng d (tự loại tiếp tuyến trùng d), vuông góc d, hoặc đi qua điểm A(xₐ, yₐ) ngoài đồ thị.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveTangentLines(target: ScalarTarget, options: SolveTangentLinesOptions): TangentLinesResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "SolveTangentLinesOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "TangentLinesResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "mode",
            "variable",
            "isExact",
            "targetSlope",
            "throughPoint",
            "tangents",
            "count",
            "excludedCoincidentCount"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveTangentLines } from 'fastcalc';\n\nconst throughA = solveTangentLines('x^2', { through: [0, -4] });\nconst parallel = solveTangentLines('x^3', { parallelTo: 'y = 3*x - 2' });\nconst bySlope = solveTangentLines('x^3 - 3*x^2 + 2', { slope: 9 });\nreturn {\n  throughZeroNeg4: throughA.tangents.map((t) => t.equation),\n  parallelExcludedCoincident: parallel.excludedCoincidentCount,\n  parallelTangents: parallel.tangents.map((t) => t.equation),\n  slope9Equations: bySlope.tangents.map((t) => t.equation),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TangentLinesResult."
    }
  ],
  "fastcalc-calc-integrals-ode": [
    {
      "id": "fastcalc-computeantiderivative",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeAntiderivative",
      "title": "Tìm nguyên hàm bất định symbolic ∫ f(x)dx = F(x) + C (hoặc họ số)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Antiderivative"
      },
      "summary": "Tính nguyên hàm symbolic qua bảng cơ bản, đổi biến u-substitution, từng phần IBP (lũy thừa·eˣ/lượng giác/ln), phân thức hữu tỉ hệ số phân số, hạ bậc lượng giác, kèm kiểm chứng đạo hàm F'(x) = f(x), hằng số C từ F(x₀)=y₀ và fallback tích lũy số.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeAntiderivative(target: ScalarTarget, options?: ComputeAntiderivativeOptions): AntiderivativeResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeAntiderivativeOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "AntiderivativeResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "variable",
            "isSymbolic",
            "integrandExpr",
            "expr",
            "latex",
            "generalExpr",
            "generalLatex",
            "constantValue",
            "exactConstant",
            "verifiedByDerivative",
            "antiderivativeFunction",
            "evaluate"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeAntiderivative } from 'fastcalc';\n\nconst poly = computeAntiderivative('3*x^2 - 4*x + 5');\nconst rat = computeAntiderivative('(2*x + 3)/(x^2 - 3*x + 2)');\nconst ibp = computeAntiderivative('x * exp(x)');\nconst ivp = computeAntiderivative('3*x^2 - 2', { at: { x: 1, y: 5 } });\nreturn {\n  polyGeneral: poly.generalExpr,\n  ratExpr: rat.expr,\n  ibpExpr: ibp.expr,\n  particularConstant: ivp.exactConstant?.exact,\n  particularAt2: ivp.evaluate(2),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AntiderivativeResult."
    },
    {
      "id": "fastcalc-deriveantiderivative",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "deriveAntiderivative",
      "title": "Sinh thực thể hàm nguyên hàm FunctionEntity F(x)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "deriveAntiderivative"
      },
      "summary": "Tạo thực thể FunctionEntity bất biến biểu diễn nguyên hàm F(x) thỏa mãn hằng số C hoặc điều kiện đầu F(x₀)=y₀ (tự fallback sang tích lũy Simpson khi hàm không có nguyên hàm sơ cấp).",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "deriveAntiderivative(target: ScalarTarget, options?: DeriveAntiderivativeOptions): FunctionEntity",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "DeriveAntiderivativeOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FunctionEntity"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "variable",
            "params",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { deriveAntiderivative } from 'fastcalc';\n\nconst F = deriveAntiderivative('cos(x)', { at: [0, 2] });\nconst G = deriveAntiderivative('exp(-x^2)', { at: { x: 0, y: 0 }, steps: 200 });\nreturn {\n  expr: F.expr,\n  fAtPiOver2: F.evaluate(Math.PI / 2),\n  gaussianAt1: Number(G.evaluate(1).toFixed(5)),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FunctionEntity."
    },
    {
      "id": "fastcalc-computeintegral",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeIntegral",
      "title": "computeIntegral (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Integral"
      },
      "summary": "Biểu tượng function thuộc nhóm Nguyên hàm, Tích phân & ODE, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeIntegral(target: EvaluableTarget, options: ComputeIntegralOptions): IntegralResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeIntegralOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "IntegralResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "value",
            "range",
            "steps"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeIntegral } from 'fastcalc';\n\nconst expBell = createFunction('exp(-x^2)', { id: 'gaussIntegrand' });\nconst res = computeIntegral(expBell, { range: [0, 1], steps: 100 });\nreturn { value: Number(res.value.toFixed(4)), steps: res.steps };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IntegralResult."
    },
    {
      "id": "fastcalc-computeriemann",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeRiemann",
      "title": "Tính tổng Riemann & sai số tích phân",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Riemann"
      },
      "summary": "Tính tổng Riemann (trái, phải, giữa, hình thang) trên [a, b] kèm tích phân chuẩn và sai số.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeRiemann(target: EvaluableTarget, options: ComputeRiemannOptions): RiemannResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeRiemannOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "RiemannResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "range",
            "steps",
            "method",
            "dx",
            "sum",
            "left",
            "right",
            "midpoint",
            "trapezoid",
            "exactIntegral",
            "error",
            "intervals"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeRiemann } from 'fastcalc';\n\nconst res = computeRiemann('x^2', { range: [0, 2], steps: 4, method: 'midpoint' });\nreturn {\n  midpoint: res.midpoint,\n  left: res.left,\n  right: res.right,\n  trapezoid: res.trapezoid,\n  exactIntegral: res.exactIntegral,\n  error: res.error,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RiemannResult."
    },
    {
      "id": "fastcalc-computeriemannlimit",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeRiemannLimit",
      "title": "Giới hạn tổng Riemann lim (1/n) Σ f(k/n)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "RiemannLimit"
      },
      "summary": "Quy đổi và tính chính xác giới hạn tổng Riemann về tích phân xác định ∫_a^b f(x) dx.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeRiemannLimit(fExprOrFn: string | ((x: number) => number), options?: { readonly range?: readonly [number, number] | undefined; readonly steps?: number | undefined; }): RiemannLimitResult",
        "parameters": [
          {
            "name": "fExprOrFn",
            "type": "string | ((x: number) => number)",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "{ readonly range?: readonly [number, number] | undefined; readonly steps?: number | undefined; }",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "RiemannLimitResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "RiemannLimitResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"riemann-limit\""
          },
          {
            "name": "range",
            "type": "readonly [number, number]"
          },
          {
            "name": "value",
            "type": "number"
          },
          {
            "name": "sampleValues",
            "type": "readonly number[]"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "range",
            "value",
            "sampleValues"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeRiemannLimit } from 'fastcalc';\n\nreturn computeRiemannLimit('x^2', { range: [0, 1] });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RiemannLimitResult."
    },
    {
      "id": "fastcalc-computearea",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeArea",
      "title": "computeArea (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Area"
      },
      "summary": "Biểu tượng function thuộc nhóm Nguyên hàm, Tích phân & ODE, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeArea(target: EvaluableTarget | PolarEntity, options: ComputeAreaOptions): AreaResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget | PolarEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeAreaOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "AreaResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "area",
            "range",
            "signed"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeArea } from 'fastcalc';\n\nconst upper = createFunction('4 - x^2', { id: 'upperCap' });\nconst lower = createFunction('x^2', { id: 'lowerBowl' });\nconst res = computeArea(upper, { range: [-1.4142, 1.4142], second: lower, steps: 200 });\nreturn { area: Number(res.area.toFixed(3)), signed: res.signed };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AreaResult."
    },
    {
      "id": "fastcalc-computearclength",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeArcLength",
      "title": "computeArcLength (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "ArcLength"
      },
      "summary": "Biểu tượng function thuộc nhóm Nguyên hàm, Tích phân & ODE, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeArcLength(target: EvaluableTarget | ParametricEntity | PolarEntity, options?: ComputeArcLengthOptions): ArcLengthResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget | ParametricEntity | PolarEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeArcLengthOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ArcLengthResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "length",
            "range"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeArcLength } from 'fastcalc';\n\nconst lineFn = createFunction('0.75*x + 1', { id: 'arcLine' });\nconst res = computeArcLength(lineFn, { range: [0, 4], steps: 100 });\nreturn { length: Number(res.length.toFixed(4)), expected: 5 };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ArcLengthResult."
    },
    {
      "id": "fastcalc-computesurfacearea",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeSurfaceArea",
      "title": "computeSurfaceArea (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SurfaceArea"
      },
      "summary": "Biểu tượng function thuộc nhóm Nguyên hàm, Tích phân & ODE, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSurfaceArea(target: EvaluableTarget, options: ComputeSurfaceAreaOptions): SurfaceAreaResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeSurfaceAreaOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SurfaceAreaResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "surfaceArea",
            "range"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeSurfaceArea } from 'fastcalc';\n\nconst frustum = createFunction('x + 1', { id: 'frustumLine' });\nconst res = computeSurfaceArea(frustum, { range: [0, 2], steps: 100 });\nreturn { surfaceArea: Number(res.surfaceArea.toFixed(3)), range: res.range };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SurfaceAreaResult."
    },
    {
      "id": "fastcalc-computesolid",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeSolid",
      "title": "Thể tích khối tròn xoay (1 đường cong hoặc giữa 2 đường cong)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Solid"
      },
      "summary": "Tính thể tích khối tròn xoay sinh bởi hình phẳng giới hạn bởi y = f(x) (và tùy chọn đường cong thứ hai y = g(x) theo phương pháp vòng đệm/vỏ trụ) khi quay quanh trục Ox hoặc Oy.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSolid(target: EvaluableTarget, options: ComputeSolidOptions): SolidResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeSolidOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SolidResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "volume",
            "axis",
            "range"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeSolid } from 'fastcalc';\n\nconst cone = computeSolid('0.5*x', { range: [0, 4], axis: 'x' });\nconst washer = computeSolid('x', { second: 'x^2', range: [0, 1], axis: 'x' });\nconst shell = computeSolid('x', { second: 'x^2', range: [0, 1], axis: 'y' });\nreturn {\n  coneVolume: Number(cone.volume.toFixed(4)),\n  washerOx: Number(washer.volume.toFixed(4)),\n  shellOy: Number(shell.volume.toFixed(4)),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SolidResult."
    },
    {
      "id": "fastcalc-computecrosssectionvolume",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeCrossSectionVolume",
      "title": "Thể tích vật thể có thiết diện S(x) vuông góc trục Ox",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "CrossSectionVolume"
      },
      "summary": "Tính V = ∫ₐᵇ S(x) dx với S(x) cho trực tiếp hoặc dựng tự động từ cạnh/đường kính/bán kính cho thiết diện hình vuông, tam giác đều, nửa hình tròn và hình tròn.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeCrossSectionVolume(target: ScalarTarget, options: ComputeCrossSectionVolumeOptions): CrossSectionVolumeResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeCrossSectionVolumeOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "CrossSectionVolumeResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "volume",
            "range",
            "shape",
            "steps",
            "minSectionArea",
            "maxSectionArea"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeCrossSectionVolume } from 'fastcalc';\n\nconst raw = computeCrossSectionVolume('4 - x^2', { range: [-2, 2] });\nconst squareSec = computeCrossSectionVolume('sqrt(1 - x^2)', { range: [-1, 1], shape: 'square' });\nconst triSec = computeCrossSectionVolume('2', { range: [0, 3], shape: 'equilateral-triangle' });\nreturn {\n  rawVolume: Number(raw.volume.toFixed(4)),\n  squareVolume: Number(squareSec.volume.toFixed(4)),\n  equilateralTriVolume: Number(triSec.volume.toFixed(4)),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CrossSectionVolumeResult."
    },
    {
      "id": "fastcalc-computecentroid",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "computeCentroid",
      "title": "computeCentroid (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Centroid"
      },
      "summary": "Biểu tượng function thuộc nhóm Nguyên hàm, Tích phân & ODE, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeCentroid(target: EvaluableTarget, options: ComputeCentroidOptions): CentroidResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeCentroidOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "CentroidResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "centroid",
            "area"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeCentroid } from 'fastcalc';\n\nconst semi = createFunction('sqrt(4 - x^2)', { id: 'semiDisk' });\nconst res = computeCentroid(semi, { range: [-2, 2], steps: 200 });\nreturn { cx: Number(res.centroid[0].toFixed(3)), cy: Number(res.centroid[1].toFixed(3)) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CentroidResult."
    },
    {
      "id": "fastcalc-createaccumulation",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "createAccumulation",
      "title": "createAccumulation (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Accumulation"
      },
      "summary": "Biểu tượng function thuộc nhóm Nguyên hàm, Tích phân & ODE, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createAccumulation(integrand: string | ScalarFn | FunctionEntity | PiecewiseEntity, options?: CreateAccumulationOptions): FunctionEntity",
        "parameters": [
          {
            "name": "integrand",
            "type": "string | ScalarFn | FunctionEntity | PiecewiseEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateAccumulationOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FunctionEntity"
      },
      "outputContract": {
        "kind": "json",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "variable",
            "params",
            "evaluate",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createAccumulation } from 'fastcalc';\n\nconst acc = createAccumulation('x^2', { id: 'accCubic', lowerBound: 0, steps: 100 });\nreturn { id: acc.id, atThree: Number(acc.evaluate(3).toFixed(4)) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FunctionEntity."
    },
    {
      "id": "fastcalc-solveintegralequation",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "solveIntegralEquation",
      "title": "Giải bài toán hàm ẩn tích phân & phương trình vi phân Lớp 12",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "IntegralEquation"
      },
      "summary": "Khôi phục f(x) symbolic hoặc RK4 từ bài toán giá trị ban đầu (IVP), phương trình vi phân tuyến tính cấp 1 (nhân tử tích phân / quy tắc nhân), tách biến, phương trình Fredholm chứa tham số tích phân, Volterra đạo hàm cận biến và phương trình hàm đối xứng.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveIntegralEquation(specOrEquation: string | SolveIntegralEquationSpec, optionsArg?: SolveIntegralEquationOptions): IntegralEquationResult",
        "parameters": [
          {
            "name": "specOrEquation",
            "type": "string | SolveIntegralEquationSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "optionsArg",
            "type": "SolveIntegralEquationOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "IntegralEquationResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "mode",
            "variable",
            "isSymbolic",
            "expr",
            "latex",
            "constantValue",
            "exactConstant",
            "solutionFunction",
            "evaluate",
            "evaluatedAt",
            "integralRange",
            "integralValue"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveIntegralEquation } from 'fastcalc';\n\nconst linear = solveIntegralEquation(\"x*f'(x) + f(x) = 3*x^2\", { at: [1, 2], evaluateAt: 2 });\nconst fredholm = solveIntegralEquation('f(x) = x + integral(t*f(t), t, 0, 1)', { evaluateAt: 3, integralRange: [0, 3] });\nconst volterra = solveIntegralEquation('integral(f(t), t, 0, x) = x^3 + 2*x', { evaluateAt: 2 });\nconst sym = solveIntegralEquation('f(x) + 2*f(-x) = 3*x^2 + x', { evaluateAt: 3 });\nreturn {\n  linearExpr: linear.expr,\n  linearAt2: linear.evaluatedAt,\n  fredholmConst: fredholm.constantValue,\n  fredholmIntegral: fredholm.integralValue,\n  volterraExpr: volterra.expr,\n  symExpr: sym.expr,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IntegralEquationResult."
    },
    {
      "id": "fastcalc-solveode",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "solveOde",
      "title": "solveOde (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "Ode"
      },
      "summary": "Biểu tượng function thuộc nhóm Nguyên hàm, Tích phân & ODE, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveOde(rhs: OdeRhs, options: SolveOdeOptions): OdeResult",
        "parameters": [
          {
            "name": "rhs",
            "type": "OdeRhs",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "SolveOdeOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "OdeResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "method",
            "points",
            "finalPoint",
            "steps"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveOde } from 'fastcalc';\n\nconst sol = solveOde((x, y) => x - y, { x0: 0, y0: 1, xEnd: 2, steps: 40, method: 'rk4' });\nreturn { method: sol.method, finalPoint: sol.finalPoint };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả OdeResult."
    },
    {
      "id": "fastcalc-solveoderk4",
      "groupId": "fastcalc-calc-integrals-ode",
      "name": "solveOdeRk4",
      "title": "solveOdeRk4 (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "OdeRk4"
      },
      "summary": "Biểu tượng function thuộc nhóm Nguyên hàm, Tích phân & ODE, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveOdeRk4(rhs: OdeRhs, options: SolveOdeRk4Options): OdeResult",
        "parameters": [
          {
            "name": "rhs",
            "type": "OdeRhs",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "SolveOdeRk4Options",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "OdeResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "method",
            "points",
            "finalPoint",
            "steps"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveOdeRk4 } from 'fastcalc';\n\nconst sol = solveOdeRk4('-2*x*y', { x0: 0, y0: 1, xEnd: 1, steps: 50 });\nreturn { steps: sol.steps, finalY: Number(sol.finalPoint[1].toFixed(4)) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả OdeResult."
    }
  ],
  "fastcalc-calc-sequences": [
    {
      "id": "fastcalc-createsequence",
      "groupId": "fastcalc-calc-sequences",
      "name": "createSequence",
      "title": "Tạo thực thể dãy số (công thức tổng quát, truy hồi cấp k, CSC/CSN)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "create",
        "targetObject": "Sequence"
      },
      "summary": "Khởi tạo thực thể dãy số uₙ theo biểu thức tường minh, hàm callback, hệ thức truy hồi cấp 1..k (tự tìm công thức tổng quát tuyến tính/Binet chính xác) hoặc CSC/CSN; tính số hạng & tổng riêng chính xác BigRat.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createSequence(spec: SequenceSpec, options?: CreateSequenceOptions): SequenceEntity",
        "parameters": [
          {
            "name": "spec",
            "type": "SequenceSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "CreateSequenceOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "SequenceEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "mode",
            "variable",
            "startIndex",
            "order",
            "expr",
            "latex",
            "recurrenceExpr",
            "generalTermExpr",
            "generalTermLatex",
            "initialTerms",
            "evaluate",
            "term",
            "termExact",
            "terms",
            "termsExact",
            "partialSum",
            "partialSumExact",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createSequence } from 'fastcalc';\n\nconst ratSeq = createSequence('(2*n + 1)/(n + 1)');\nconst fibSeq = createSequence({ recurrence: 'u1 + u2', initial: [1, 1] });\nreturn {\n  ratTermsExact: ratSeq.termsExact(4).map((t) => t.exact),\n  ratSum3Exact: ratSeq.partialSumExact(3).exact,\n  fibTerms: fibSeq.terms(7),\n  fibClosedForm: fibSeq.generalTermExpr,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SequenceEntity."
    },
    {
      "id": "fastcalc-computeiterativesequence",
      "groupId": "fastcalc-calc-functions",
      "name": "computeIterativeSequence",
      "title": "Dãy lặp u_{n+1} = f(u_n) & biểu đồ mạng nhện (Cobweb)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "IterativeSequence"
      },
      "summary": "Tính quỹ đạo dãy lặp, đoạn cobweb, điểm bất động và kiểm tra ánh xạ co |f'(x*)| < 1.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeIterativeSequence(fnOrExpr: string | ((x: number) => number), options: IterativeSequenceOptions): IterativeSequenceResult",
        "parameters": [
          {
            "name": "fnOrExpr",
            "type": "string | ((x: number) => number)",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "IterativeSequenceOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "IterativeSequenceResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "IterativeSequenceResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"iterative-sequence\""
          },
          {
            "name": "u0",
            "type": "number"
          },
          {
            "name": "steps",
            "type": "number"
          },
          {
            "name": "orbit",
            "type": "readonly number[]"
          },
          {
            "name": "cobwebSegments",
            "type": "readonly CobwebSegment[]"
          },
          {
            "name": "fixedPoint",
            "type": "number | null"
          },
          {
            "name": "derivativeAtFixedPoint",
            "type": "number | null"
          },
          {
            "name": "isContraction",
            "type": "boolean | null"
          },
          {
            "name": "convergenceType",
            "type": "\"constant\" | \"monotone\" | \"oscillating\" | \"divergent\""
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "u0",
            "steps",
            "orbit",
            "cobwebSegments",
            "fixedPoint",
            "derivativeAtFixedPoint",
            "isContraction",
            "convergenceType"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeIterativeSequence } from 'fastcalc';\n\nconst res = computeIterativeSequence('cos(x)', { u0: 0.5, steps: 20 });\nreturn { fixedPoint: res.fixedPoint, isContraction: res.isContraction, type: res.convergenceType };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IterativeSequenceResult."
    },
    {
      "id": "fastcalc-computesequenceanalysis",
      "groupId": "fastcalc-calc-sequences",
      "name": "computeSequenceAnalysis",
      "title": "Khảo sát dãy số: tăng/giảm, bị chặn, sai phân & nhận diện CSC/CSN",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SequenceAnalysis"
      },
      "summary": "Khảo sát toàn diện tính đơn điệu (tăng ngặt, giảm ngặt, không đổi, đan dấu) & tính bị chặn (trên/dưới) kèm chứng minh giải tích cho dãy hữu tỉ/CSC/CSN, bảng sai phân, tỉ số liên tiếp và gợi ý hội tụ.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSequenceAnalysis(target: SequenceTarget, options?: SequenceAnalysisOptions): SequenceAnalysisResult",
        "parameters": [
          {
            "name": "target",
            "type": "SequenceTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "SequenceAnalysisOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "SequenceAnalysisResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "mode",
            "startIndex",
            "order",
            "expr",
            "latex",
            "closedFormExpr",
            "closedFormLatex",
            "firstTerms",
            "partialSums",
            "firstDifferences",
            "consecutiveRatios",
            "monotonicity",
            "isIncreasing",
            "isStrictlyIncreasing",
            "isDecreasing",
            "isStrictlyDecreasing",
            "isMonotonic",
            "monotonicityProof",
            "boundedBelow",
            "boundedAbove",
            "isBounded",
            "lowerBound",
            "upperBound",
            "boundednessProof",
            "isArithmetic",
            "arithmeticDiff",
            "isGeometric",
            "geometricRatio",
            "convergenceHint"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeSequenceAnalysis } from 'fastcalc';\n\nconst rational = computeSequenceAnalysis('(2*n + 1)/(n + 1)');\nconst ap = computeSequenceAnalysis('3*n - 2');\nreturn {\n  rationalMono: rational.monotonicity,\n  rationalProof: rational.monotonicityProof,\n  rationalBounds: [rational.lowerBound?.exact, rational.upperBound?.exact],\n  rationalBounded: rational.isBounded,\n  apDetected: ap.isArithmetic,\n  apDiff: ap.arithmeticDiff?.exact,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SequenceAnalysisResult."
    },
    {
      "id": "fastcalc-computesequencesum",
      "groupId": "fastcalc-calc-sequences",
      "name": "computeSequenceSum",
      "title": "Tổng hữu hạn đóng (Faulhaber, CSC×CSN, telescoping)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SequenceSum"
      },
      "summary": "Tính tổng chính xác BigRat theo công thức đóng Faulhaber, CSC×CSN và sai phân rút gọn.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSequenceSum(spec: SequenceSumSpec): SequenceSumResult",
        "parameters": [
          {
            "name": "spec",
            "type": "SequenceSumSpec",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SequenceSumResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "SequenceSumResult",
        "fields": [
          {
            "name": "kind",
            "type": "string"
          },
          {
            "name": "sumExact",
            "type": "BigRat"
          },
          {
            "name": "exact",
            "type": "string"
          },
          {
            "name": "value",
            "type": "number"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "sumExact",
            "exact",
            "value"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeSequenceSum } from 'fastcalc';\n\nconst f2 = computeSequenceSum({ kind: 'faulhaber', power: 2, n: 10 });\nconst agp = computeSequenceSum({ kind: 'agp', u1: 1, d: 1, q: 2, n: 3 });\nreturn { sumSquares: f2.exact, agp: agp.exact };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SequenceSumResult."
    },
    {
      "id": "fastcalc-computesequenceasymptotic",
      "groupId": "fastcalc-calc-sequences",
      "name": "computeSequenceAsymptotic",
      "title": "Xác định bậc tăng & tiệm cận dãy số u_n ~ c·n^α",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SequenceAsymptotic"
      },
      "summary": "Ước lượng bậc lũy thừa α, hệ số c và phân loại tốc độ tăng trưởng của dãy số.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSequenceAsymptotic(target: SequenceEntity | string, options?: { readonly n1?: number | undefined; readonly n2?: number | undefined; }): SequenceAsymptoticResult",
        "parameters": [
          {
            "name": "target",
            "type": "SequenceEntity | string",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "{ readonly n1?: number | undefined; readonly n2?: number | undefined; }",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "SequenceAsymptoticResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "SequenceAsymptoticResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"sequence-asymptotic\""
          },
          {
            "name": "alpha",
            "type": "number | null"
          },
          {
            "name": "coefficient",
            "type": "number | null"
          },
          {
            "name": "expr",
            "type": "string | null"
          },
          {
            "name": "growthClass",
            "type": "\"polynomial\" | \"constant\" | \"decaying\" | \"superpolynomial\" | \"indeterminate\""
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "alpha",
            "coefficient",
            "expr",
            "growthClass"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeSequenceAsymptotic } from 'fastcalc';\n\nreturn computeSequenceAsymptotic('(3*n^2 + 5*n)/(n + 1)');",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SequenceAsymptoticResult."
    },
    {
      "id": "fastcalc-findsequenceindex",
      "groupId": "fastcalc-calc-sequences",
      "name": "findSequenceIndex",
      "title": "Tìm chỉ số n nhỏ nhất thỏa điều kiện dãy số",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "findSequenceIndex"
      },
      "summary": "Giải ngược tìm chỉ số n nhỏ nhất thỏa bất đẳng thức trên u_n hoặc S_n.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "findSequenceIndex(seq: SequenceEntity, options: FindSequenceIndexOptions): number | null",
        "parameters": [
          {
            "name": "seq",
            "type": "SequenceEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "FindSequenceIndexOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "number | null"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "number | null",
        "fields": [],
        "runtime": {
          "types": [
            "null",
            "number"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createSequence, findSequenceIndex } from 'fastcalc';\n\nconst seq = createSequence('2*n');\nreturn { firstIndexAbove15: findSequenceIndex(seq, { op: '>', value: 15 }) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number | null."
    },
    {
      "id": "fastcalc-solvelinearfractionalsequence",
      "groupId": "fastcalc-calc-sequences",
      "name": "solveLinearFractionalSequence",
      "title": "Giải dãy phân tuyến tính u_{n+1} = (a u_n + b)/(c u_n + d)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "solve",
        "targetObject": "LinearFractionalSequence"
      },
      "summary": "Giải phương trình đặc trưng, tìm công thức đóng và giới hạn dãy phân tuyến tính.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "solveLinearFractionalSequence(spec: LinearFractionalSeqSpec, options?: { readonly count?: number | undefined; }): LinearFractionalSeqResult",
        "parameters": [
          {
            "name": "spec",
            "type": "LinearFractionalSeqSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "{ readonly count?: number | undefined; }",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "LinearFractionalSeqResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "LinearFractionalSeqResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"linear-fractional-sequence\""
          },
          {
            "name": "caseType",
            "type": "\"linear\" | \"distinct-real-roots\" | \"double-root\" | \"complex-roots\""
          },
          {
            "name": "discriminant",
            "type": "number"
          },
          {
            "name": "fixedPoints",
            "type": "readonly number[]"
          },
          {
            "name": "terms",
            "type": "readonly number[]"
          },
          {
            "name": "closedFormExpr",
            "type": "string | null"
          },
          {
            "name": "limit",
            "type": "number | null"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "caseType",
            "discriminant",
            "fixedPoints",
            "terms",
            "closedFormExpr",
            "limit"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { solveLinearFractionalSequence } from 'fastcalc';\n\nreturn solveLinearFractionalSequence({ a: 1, b: 2, c: 1, d: 1, u0: 1 }, { count: 6 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LinearFractionalSeqResult."
    },
    {
      "id": "fastcalc-transformsequence",
      "groupId": "fastcalc-calc-sequences",
      "name": "transformSequence",
      "title": "Biến đổi dãy số (even, odd, shift, add, mul, map)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "transformSequence"
      },
      "summary": "Tạo dãy số mới bằng phép tách chỉ số chẵn/lẻ, dịch chỉ số hoặc biến đổi giá trị.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "transformSequence(seq: SequenceEntity, spec: SequenceTransformSpec): SequenceEntity",
        "parameters": [
          {
            "name": "seq",
            "type": "SequenceEntity",
            "required": true,
            "description": ""
          },
          {
            "name": "spec",
            "type": "SequenceTransformSpec",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SequenceEntity"
      },
      "outputContract": {
        "kind": "entity",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "mode",
            "variable",
            "startIndex",
            "order",
            "expr",
            "latex",
            "recurrenceExpr",
            "generalTermExpr",
            "generalTermLatex",
            "initialTerms",
            "evaluate",
            "term",
            "termExact",
            "terms",
            "termsExact",
            "partialSum",
            "partialSumExact",
            "kind",
            "id"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createSequence, transformSequence } from 'fastcalc';\n\nconst seq = createSequence('2*n');\nconst even = transformSequence(seq, { mode: 'even' });\nreturn { even3: even.term(3), terms: even.terms(4) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SequenceEntity."
    },
    {
      "id": "fastcalc-computeprogression",
      "groupId": "fastcalc-calc-sequences",
      "name": "computeProgression",
      "title": "Tính toán & giải ngược Cấp số cộng, Cấp số nhân & CSN lùi vô hạn",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Progression"
      },
      "summary": "Giải bài toán thuận & ngược cho Cấp số cộng (u₁, d) và Cấp số nhân (u₁, q) từ các giả thiết số hạng/tổng bất kỳ với phân số/căn bậc hai chính xác, hỗ trợ đa nhánh nghiệm ±q và tổng CSN lùi vô hạn |q| < 1.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeProgression(spec: ProgressionSpec, options?: ProgressionOptions): ProgressionResult",
        "parameters": [
          {
            "name": "spec",
            "type": "ProgressionSpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ProgressionOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ProgressionResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "type",
            "startIndex",
            "branchCount",
            "branches",
            "u1",
            "step",
            "generalTermExpr",
            "generalTermLatex",
            "sumFormulaExpr",
            "sumFormulaLatex",
            "termAtN",
            "sumAtN",
            "firstTerms",
            "partialSums",
            "isInfiniteConvergent",
            "infiniteSum",
            "term",
            "termExact",
            "sum",
            "sumExact"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeProgression } from 'fastcalc';\n\nconst apInv = computeProgression({ type: 'arithmetic', terms: [[3, 7], [7, 19]], n: 10 });\nconst gpInv = computeProgression({ type: 'geometric', terms: [[2, 6], [4, 54]], n: 5 });\nconst infGp = computeProgression({ type: 'geometric', u1: '3/2', q: '1/3' });\nreturn {\n  apU1: apInv.u1.exact,\n  apDiff: apInv.step.exact,\n  apSum10: apInv.sumAtN?.exact,\n  gpBranches: gpInv.branches.map((b) => ({ u1: b.u1.exact, q: b.step.exact, s5: b.sumAtN?.exact })),\n  infSum: infGp.infiniteSum?.exact,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ProgressionResult."
    },
    {
      "id": "fastcalc-checkprogression",
      "groupId": "fastcalc-calc-sequences",
      "name": "checkProgression",
      "title": "Kiểm tra CSC/CSN & tìm tham số m",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "check",
        "targetObject": "Progression"
      },
      "summary": "Kiểm chứng mảng số là CSC/CSN hoặc giải tìm m để 3 biểu thức lập thành CSC/CSN.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "checkProgression(items: readonly (number | string)[], options?: { readonly variable?: string | undefined; }): CheckProgressionResult",
        "parameters": [
          {
            "name": "items",
            "type": "readonly (number | string)[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "{ readonly variable?: string | undefined; }",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "CheckProgressionResult"
      },
      "outputContract": {
        "kind": "json",
        "typeName": "CheckProgressionResult",
        "fields": [
          {
            "name": "isArithmetic",
            "type": "boolean"
          },
          {
            "name": "isGeometric",
            "type": "boolean"
          },
          {
            "name": "kind",
            "type": "\"parametric\" | \"constant\" | \"none\" | \"arithmetic\" | \"geometric\""
          },
          {
            "name": "diff",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "ratio",
            "type": "number | undefined",
            "optional": true
          },
          {
            "name": "arithmeticParams",
            "type": "readonly number[] | undefined",
            "optional": true
          },
          {
            "name": "geometricParams",
            "type": "readonly number[] | undefined",
            "optional": true
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "isArithmetic",
            "isGeometric",
            "kind"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { checkProgression } from 'fastcalc';\n\nreturn checkProgression(['m + 1', '2*m + 3', '5*m - 1']);",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CheckProgressionResult."
    },
    {
      "id": "fastcalc-verifyinduction",
      "groupId": "fastcalc-calc-sequences",
      "name": "verifyInduction",
      "title": "Kiểm chứng quy nạp toán học",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "check",
        "targetObject": "Induction"
      },
      "summary": "Kiểm chứng bước cơ sở và bước quy nạp (sum, div, ineq, strong).",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "verifyInduction(spec: InductionSpec): InductionResult",
        "parameters": [
          {
            "name": "spec",
            "type": "InductionSpec",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "InductionResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "InductionResult",
        "fields": [
          {
            "name": "kind",
            "type": "string"
          },
          {
            "name": "valid",
            "type": "boolean"
          },
          {
            "name": "basePassed",
            "type": "boolean"
          },
          {
            "name": "checkedCount",
            "type": "number"
          },
          {
            "name": "failedAt",
            "type": "number | null"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "valid",
            "basePassed",
            "checkedCount",
            "failedAt"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { verifyInduction } from 'fastcalc';\n\nreturn verifyInduction({\n  kind: 'sum',\n  term: (n) => 2 * n - 1,\n  formula: (n) => n * n,\n  checkUpTo: 20,\n});",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InductionResult."
    }
  ],
  "fastcalc-calc-series-theorems": [
    {
      "id": "fastcalc-computetaylor",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "computeTaylor",
      "title": "computeTaylor (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Taylor"
      },
      "summary": "Biểu tượng function thuộc nhóm Chuỗi, Nội suy & Định lý Giải tích, export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeTaylor(target: EvaluableTarget, options?: ComputeTaylorOptions): TaylorResult",
        "parameters": [
          {
            "name": "target",
            "type": "EvaluableTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeTaylorOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "TaylorResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "at",
            "degree",
            "coefficients",
            "polynomial",
            "evaluate"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createFunction, computeTaylor } from 'fastcalc';\n\nconst cosFn = createFunction('cos(x)', { id: 'cosTaylor' });\nconst taylor = computeTaylor(cosFn, { at: 0, degree: 4 });\nreturn { degree: taylor.degree, coeffs: taylor.coefficients.map((c) => Number(c.toFixed(3))) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TaylorResult."
    },
    {
      "id": "fastcalc-computetaylorremainder",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "computeTaylorRemainder",
      "title": "Khai triển Taylor symbolic & đánh giá phần dư Lagrange/tích phân",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "TaylorRemainder"
      },
      "summary": "Xuất đa thức Taylor P_n(x), sai số thực, cận trên phần dư Lagrange và phần dư tích phân.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeTaylorRemainder(target: ScalarTarget, options: TaylorRemainderOptions): TaylorRemainderResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "TaylorRemainderOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "TaylorRemainderResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "at",
            "x",
            "degree",
            "polynomialExpr",
            "approximation",
            "exactValue",
            "actualError",
            "lagrangeBound",
            "integralRemainder"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeTaylorRemainder } from 'fastcalc';\n\nreturn computeTaylorRemainder('exp(x)', { at: 0, x: 0.5, degree: 3 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TaylorRemainderResult."
    },
    {
      "id": "fastcalc-computepowerseries",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "computePowerSeries",
      "title": "Chuỗi lũy thừa & Bán kính hội tụ",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "PowerSeries"
      },
      "summary": "Ước lượng bán kính hội tụ R, khoảng hội tụ tại hai đầu mút và giá trị chuỗi tại x.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computePowerSeries(coeffExprOrFn: IndexFn, options?: PowerSeriesOptions): PowerSeriesResult",
        "parameters": [
          {
            "name": "coeffExprOrFn",
            "type": "IndexFn",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "PowerSeriesOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "PowerSeriesResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "center",
            "radius",
            "intervalNotation"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computePowerSeries } from 'fastcalc';\n\nreturn computePowerSeries((n) => 1 / (n + 1), { center: 0, x: 0.5 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PowerSeriesResult."
    },
    {
      "id": "fastcalc-computefourierseries",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "computeFourierSeries",
      "title": "Chuỗi Fourier hàm tuần hoàn",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "FourierSeries"
      },
      "summary": "Tính hệ số Fourier a_0, a_n, b_n và tổng riêng S_N(x) trên chu kì cho trước.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeFourierSeries(target: ScalarTarget, options?: FourierSeriesOptions): FourierSeriesResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "FourierSeriesOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FourierSeriesResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "range",
            "period",
            "harmonics",
            "a0",
            "an",
            "bn",
            "evaluate"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeFourierSeries } from 'fastcalc';\n\nconst res = computeFourierSeries((x) => x, { range: [-Math.PI, Math.PI], harmonics: 5 });\nreturn res.evaluate(1);",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FourierSeriesResult."
    },
    {
      "id": "fastcalc-computeinfiniteseries",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "computeInfiniteSeries",
      "title": "Chuỗi số vô hạn & Tiêu chuẩn hội tụ",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "InfiniteSeries"
      },
      "summary": "Tính tổng riêng, tăng tốc Aitken và kiểm tra các tiêu chuẩn hội tụ (d'Alembert, Cauchy, Raabe, Leibniz).",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeInfiniteSeries(termExprOrFn: IndexFn, options?: InfiniteSeriesOptions): InfiniteSeriesResult",
        "parameters": [
          {
            "name": "termExprOrFn",
            "type": "IndexFn",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "InfiniteSeriesOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "InfiniteSeriesResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "startIndex",
            "partialTerms",
            "partialSum",
            "partialSums",
            "acceleratedEstimate",
            "convergence",
            "tests"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeInfiniteSeries } from 'fastcalc';\n\nreturn computeInfiniteSeries((n) => 1 / (n * n), { startIndex: 1, partialTerms: 200 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InfiniteSeriesResult."
    },
    {
      "id": "fastcalc-computeinfiniteproduct",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "computeInfiniteProduct",
      "title": "Tích vô hạn & Tích riêng",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "InfiniteProduct"
      },
      "summary": "Tính tích riêng Π(1 + a_n), kiểm tra hội tụ qua chuỗi logarit và ước lượng giới hạn.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeInfiniteProduct(termOrFactor: IndexFn, options?: InfiniteProductOptions): InfiniteProductResult",
        "parameters": [
          {
            "name": "termOrFactor",
            "type": "IndexFn",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "InfiniteProductOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "InfiniteProductResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "startIndex",
            "partialTerms",
            "partialProduct",
            "partialProducts",
            "logSeriesSum",
            "converges"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeInfiniteProduct } from 'fastcalc';\n\nreturn computeInfiniteProduct((n) => -1 / (4 * n * n), { startIndex: 1, partialTerms: 200 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InfiniteProductResult."
    },
    {
      "id": "fastcalc-computefinitedifferences",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "computeFiniteDifferences",
      "title": "Bảng sai phân hữu hạn & đa thức Newton",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "FiniteDifferences"
      },
      "summary": "Tính bảng sai phân Δ^k u_i và suy ra đa thức nội suy Newton.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeFiniteDifferences(targetOrValues: SequenceEntity | readonly (number | string | BigRat)[], options?: FiniteDifferencesOptions): FiniteDifferencesResult",
        "parameters": [
          {
            "name": "targetOrValues",
            "type": "SequenceEntity | readonly (number | string | BigRat)[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "FiniteDifferencesOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "FiniteDifferencesResult"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "FiniteDifferencesResult",
        "fields": [
          {
            "name": "kind",
            "type": "\"finite-differences\""
          },
          {
            "name": "startIndex",
            "type": "number"
          },
          {
            "name": "values",
            "type": "readonly number[]"
          },
          {
            "name": "layers",
            "type": "readonly (readonly BigRat[])[]"
          },
          {
            "name": "polynomialDegree",
            "type": "number | null"
          },
          {
            "name": "newtonCoefficients",
            "type": "readonly BigRat[]"
          },
          {
            "name": "evaluate",
            "type": "(n: number) => number"
          }
        ],
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "startIndex",
            "values",
            "layers",
            "polynomialDegree",
            "newtonCoefficients",
            "evaluate"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeFiniteDifferences } from 'fastcalc';\n\nconst res = computeFiniteDifferences([1, 4, 9, 16, 25], { startIndex: 1 });\nreturn { degree: res.polynomialDegree, u6: res.evaluate(6), u10: res.evaluate(10) };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FiniteDifferencesResult."
    },
    {
      "id": "fastcalc-computepolynomialinterpolation",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "computePolynomialInterpolation",
      "title": "Đa thức nội suy Lagrange/Newton & Chebyshev/Legendre",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "PolynomialInterpolation"
      },
      "summary": "Dựng đa thức nội suy qua tập điểm hoặc sinh đa thức trực giao Chebyshev T_n, U_n, Legendre P_n.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computePolynomialInterpolation(spec: PolyInterpSpec): PolyInterpResult",
        "parameters": [
          {
            "name": "spec",
            "type": "PolyInterpSpec",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "PolyInterpResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "mode",
            "degree",
            "coefficients",
            "expr",
            "evaluate"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computePolynomialInterpolation } from 'fastcalc';\n\nconst p = computePolynomialInterpolation({ family: 'chebyshev-t', degree: 2 });\nreturn { expr: p.expr, coefficients: p.coefficients };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PolyInterpResult."
    },
    {
      "id": "fastcalc-computesturmrootscount",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "computeSturmRootsCount",
      "title": "Đếm chính xác số nghiệm thực phân biệt bằng định lí Sturm",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SturmRootsCount"
      },
      "summary": "Dựng chuỗi Sturm chính xác BigRat và đếm số nghiệm phân biệt trên (a, b].",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSturmRootsCount(coeffsAscending: readonly (number | string | BigRat)[], range: readonly [number, number]): SturmRootsResult",
        "parameters": [
          {
            "name": "coeffsAscending",
            "type": "readonly (number | string | BigRat)[]",
            "required": true,
            "description": ""
          },
          {
            "name": "range",
            "type": "readonly [number, number]",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SturmRootsResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "range",
            "rootCount",
            "signChangesA",
            "signChangesB",
            "chainLength"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeSturmRootsCount } from 'fastcalc';\n\nreturn computeSturmRootsCount([-2, 5, -4, 1], [0, 3]);",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SturmRootsResult."
    },
    {
      "id": "fastcalc-verifydarbouxproperty",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "verifyDarbouxProperty",
      "title": "Kiểm chứng tính chất giá trị trung gian của đạo hàm (Darboux)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "check",
        "targetObject": "DarbouxProperty"
      },
      "summary": "Kiểm tra hệ số góc k giữa f'(a) và f'(b) và tìm điểm c ∈ (a, b) có f'(c) = k.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "verifyDarbouxProperty(target: ScalarTarget, options: DarbouxOptions): DarbouxResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "DarbouxOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "DarbouxResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "leftDerivative",
            "rightDerivative",
            "targetSlope",
            "inInterval",
            "pointsC"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { verifyDarbouxProperty } from 'fastcalc';\n\nreturn verifyDarbouxProperty('x^2', { range: [0, 3], targetSlope: 4 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DarbouxResult."
    },
    {
      "id": "fastcalc-verifygausslucastheorem",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "verifyGaussLucasTheorem",
      "title": "Kiểm chứng định lí Gauss–Lucas trong mặt phẳng phức",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "check",
        "targetObject": "GaussLucasTheorem"
      },
      "summary": "Tìm nghiệm phức của P(z) và P'(z) rồi kiểm tra toàn bộ nghiệm P'(z) nằm trong bao lồi.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "verifyGaussLucasTheorem(coeffsAscending: readonly number[]): GaussLucasResult",
        "parameters": [
          {
            "name": "coeffsAscending",
            "type": "readonly number[]",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "GaussLucasResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "polynomialRoots",
            "derivativeRoots",
            "convexHull",
            "allInsideConvexHull"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { verifyGaussLucasTheorem } from 'fastcalc';\n\nreturn verifyGaussLucasTheorem([-1, 0, 0, 1]);",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GaussLucasResult."
    },
    {
      "id": "fastcalc-verifymeanvaluetheorem",
      "groupId": "fastcalc-calc-series-theorems",
      "name": "verifyMeanValueTheorem",
      "title": "Kiểm chứng định lí Rolle, Lagrange (MVT) & Cauchy",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "check",
        "targetObject": "MeanValueTheorem"
      },
      "summary": "Tìm các điểm c ∈ (a, b) thỏa mãn định lí giá trị trung bình Rolle, Lagrange hoặc Cauchy.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "verifyMeanValueTheorem(target: ScalarTarget, options: MeanValueTheoremOptions): MeanValueTheoremResult",
        "parameters": [
          {
            "name": "target",
            "type": "ScalarTarget",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "MeanValueTheoremOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "MeanValueTheoremResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "theorem",
            "range",
            "targetSlope",
            "satisfied",
            "pointsC"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { verifyMeanValueTheorem } from 'fastcalc';\n\nreturn verifyMeanValueTheorem('x^2', { range: [0, 2], type: 'lagrange' });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MeanValueTheoremResult."
    }
  ],
  "fastcalc-calc-finance-prob": [
    {
      "id": "fastcalc-computesimpleinterest",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "computeSimpleInterest",
      "title": "Tính lãi đơn & giải ngược P, r, t",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SimpleInterest"
      },
      "summary": "Tính lãi đơn A = P(1 + rt) và giải ngược biến còn thiếu.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSimpleInterest(options: SimpleInterestOptions): SimpleInterestResult",
        "parameters": [
          {
            "name": "options",
            "type": "SimpleInterestOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SimpleInterestResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "principal",
            "rate",
            "time",
            "interest",
            "amount"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeSimpleInterest } from 'fastcalc';\n\nreturn computeSimpleInterest({ principal: 1000, rate: 0.05, time: 3 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SimpleInterestResult."
    },
    {
      "id": "fastcalc-computecompoundinterest",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "computeCompoundInterest",
      "title": "Tính lãi kép rời rạc/liên tục, EAR & lạm phát",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "CompoundInterest"
      },
      "summary": "Tính lãi kép, lãi suất thực hiệu dụng EAR, sức mua lạm phát và giải ngược P, r, t.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeCompoundInterest(options: CompoundInterestOptions): CompoundInterestResult",
        "parameters": [
          {
            "name": "options",
            "type": "CompoundInterestOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "CompoundInterestResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "principal",
            "rate",
            "time",
            "compoundingPerYear",
            "continuous",
            "interest",
            "amount",
            "effectiveAnnualRate"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeCompoundInterest } from 'fastcalc';\n\nreturn computeCompoundInterest({ principal: 1000, rate: 0.12, time: 2, compoundingPerYear: 12 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CompoundInterestResult."
    },
    {
      "id": "fastcalc-computeannuity",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "computeAnnuity",
      "title": "Quỹ rút tiền định kỳ & hiện giá thuần NPV",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Annuity"
      },
      "summary": "Tính số kỳ tối đa đến khi cạn quỹ, mức rút tối đa hoặc NPV dòng tiền.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeAnnuity(options: AnnuityOptions): AnnuityResult",
        "parameters": [
          {
            "name": "options",
            "type": "AnnuityOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "AnnuityResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "ratePerPeriod"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeAnnuity } from 'fastcalc';\n\nreturn computeAnnuity({ cashFlows: [-1000, 600, 600], ratePerPeriod: 0.1 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AnnuityResult."
    },
    {
      "id": "fastcalc-computeloanschedule",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "computeLoanSchedule",
      "title": "Lịch trả nợ vay (trả góp đều / gốc đều)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "LoanSchedule"
      },
      "summary": "Lập bảng trả nợ chi tiết từng kỳ với dư nợ cuối kỳ bằng 0.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeLoanSchedule(options: LoanScheduleOptions): LoanScheduleResult",
        "parameters": [
          {
            "name": "options",
            "type": "LoanScheduleOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "LoanScheduleResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "method",
            "principal",
            "ratePerPeriod",
            "periods",
            "firstPayment",
            "lastPayment",
            "totalPayment",
            "totalInterest",
            "schedule"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeLoanSchedule } from 'fastcalc';\n\nconst res = computeLoanSchedule({ principal: 12000, ratePerPeriod: 0.01, periods: 12 });\nreturn { firstPayment: res.firstPayment, totalInterest: res.totalInterest, rows: res.schedule.length };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LoanScheduleResult."
    },
    {
      "id": "fastcalc-computesavingsplan",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "computeSavingsPlan",
      "title": "Gửi tiết kiệm định kỳ (đầu/cuối kỳ)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SavingsPlan"
      },
      "summary": "Tính số dư cuối kỳ hoặc giải ngược mức gửi/số kỳ cần thiết.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeSavingsPlan(options: SavingsPlanOptions): SavingsPlanResult",
        "parameters": [
          {
            "name": "options",
            "type": "SavingsPlanOptions",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "SavingsPlanResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "deposit",
            "ratePerPeriod",
            "periods",
            "timing",
            "initialPrincipal",
            "totalDeposited",
            "totalInterest",
            "finalBalance"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeSavingsPlan } from 'fastcalc';\n\nreturn computeSavingsPlan({ deposit: 100, ratePerPeriod: 0.01, periods: 12 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SavingsPlanResult."
    },
    {
      "id": "fastcalc-comparefinancialplans",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "compareFinancialPlans",
      "title": "So sánh 2 phương án tài chính",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "compareFinancialPlans"
      },
      "summary": "Đối chiếu chênh lệch tổng lãi, số dư cuối kỳ và chọn phương án tối ưu.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "compareFinancialPlans(planA: FinancialPlanSummary, planB: FinancialPlanSummary, options?: { readonly goal?: 'maximize-balance' | 'minimize-cost' | undefined; }): ComparePlansResult",
        "parameters": [
          {
            "name": "planA",
            "type": "FinancialPlanSummary",
            "required": true,
            "description": ""
          },
          {
            "name": "planB",
            "type": "FinancialPlanSummary",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "{ readonly goal?: 'maximize-balance' | 'minimize-cost' | undefined; }",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ComparePlansResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "goal",
            "interestDiff",
            "balanceDiff",
            "paymentDiff",
            "betterPlan"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { compareFinancialPlans } from 'fastcalc';\n\nreturn compareFinancialPlans({ name: 'A', finalBalance: 1200 }, { name: 'B', finalBalance: 1150 });",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ComparePlansResult."
    },
    {
      "id": "fastcalc-computecontinuousdistribution",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "computeContinuousDistribution",
      "title": "Phân phối xác suất liên tục (Đều, Mũ, Chuẩn & hàm mật độ f(x) tùy ý)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "ContinuousDistribution"
      },
      "summary": "Kiểm tra tính hợp lệ và chuẩn hóa hàm mật độ PDF f(x), tính hàm phân phối tích lũy CDF F(x), xác suất P(c ≤ X ≤ d), phân vị quantile(p), kỳ vọng, phương sai, trung vị, mode và độ lệch.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeContinuousDistribution(spec: ProbabilityTarget | ContinuousDistributionFamilySpec, options?: ComputeContinuousDistributionOptions): ContinuousDistributionResult",
        "parameters": [
          {
            "name": "spec",
            "type": "ProbabilityTarget | ContinuousDistributionFamilySpec",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeContinuousDistributionOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ContinuousDistributionResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "family",
            "support",
            "rawIntegral",
            "normalizationFactor",
            "isNormalized",
            "mean",
            "secondMoment",
            "variance",
            "stdDev",
            "median",
            "mode",
            "skewness",
            "pdf",
            "cdf",
            "probability",
            "quantile",
            "intervalProbability",
            "cdfAt",
            "quantileValue"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeContinuousDistribution } from 'fastcalc';\n\nconst normal = computeContinuousDistribution({ family: 'normal', mean: 10, stdDev: 2 }, { interval: [8, 12], quantile: 0.975 });\nconst custom = computeContinuousDistribution('x', { range: [0, 2], normalize: true, interval: [0, 1] });\nreturn {\n  normalProb1Sigma: Number((normal.intervalProbability ?? 0).toFixed(4)),\n  normalQuantile975: Number((normal.quantileValue ?? 0).toFixed(4)),\n  customMean: Number(custom.mean.toFixed(4)),\n  customVar: Number(custom.variance.toFixed(4)),\n  customP01: Number((custom.intervalProbability ?? 0).toFixed(4)),\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContinuousDistributionResult."
    },
    {
      "id": "fastcalc-welfordstats",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "welfordStats",
      "title": "Thống kê mẫu trực tuyến ổn định số theo thuật toán Welford",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "welfordStats"
      },
      "summary": "Tính trung bình, tổng bình phương độ lệch M2, phương sai tổng thể và phương sai mẫu hiệu chỉnh một lượt duyệt (single-pass) tránh sai số triệt tiêu số thực.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "welfordStats(values: readonly number[]): Readonly<{ n: number; mean: number; m2: number; varPop: number; varSample: number; }>",
        "parameters": [
          {
            "name": "values",
            "type": "readonly number[]",
            "required": true,
            "description": ""
          }
        ],
        "returnType": "Readonly<{ n: number; mean: number; m2: number; varPop: number; varSample: number; }>"
      },
      "outputContract": {
        "kind": "metrics",
        "typeName": "Readonly<{ n: number; mean: number; m2: number; varPop: number; varSample: number; }>",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "n",
            "mean",
            "m2",
            "varPop",
            "varSample"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { welfordStats } from 'fastcalc';\n\nconst stats = welfordStats([10, 12, 14, 16, 18]);\nreturn {\n  n: stats.n,\n  mean: stats.mean,\n  m2: stats.m2,\n  varPop: stats.varPop,\n  varSample: stats.varSample,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ n: number; mean: number; m2: number; varPop: number; varSample: number; }>."
    },
    {
      "id": "fastcalc-computecomplex",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "computeComplex",
      "title": "Số phức z = a + bi, dạng lượng giác, căn bậc n & phương trình phức",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "Complex"
      },
      "summary": "Tính chính xác phép toán số phức (+, -, *, /, lũy thừa, De Moivre), môđun |z|, số phức liên hợp, argument, khai căn bậc n và giải phương trình bậc nhất/bậc hai/đa thức trên tập C.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeComplex(input: ComplexInput, options?: ComputeComplexOptions): ComplexAnalysisResult",
        "parameters": [
          {
            "name": "input",
            "type": "ComplexInput",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeComplexOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ComplexAnalysisResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "operation",
            "value",
            "roots",
            "solutions",
            "polynomialCoeffs",
            "discriminant",
            "vieta"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeComplex } from 'fastcalc';\n\nconst arith = computeComplex('(1 + 2*i)/(3 - i) + i^2025');\nconst roots = computeComplex(-16, { op: 'roots', rootOrder: 4 });\nconst eq = computeComplex('z^2 - 2*z + 5 = 0', { op: 'solve' });\nreturn {\n  arithCartesian: arith.value.cartesian,\n  modulus: arith.value.modulus,\n  polarR: Number(arith.value.polarForm.r.toFixed(4)),\n  fourthRoots: roots.roots.map((r) => r.cartesian),\n  quadSolutions: eq.solutions.map((s) => s.cartesian),\n  vietaSum: eq.vieta?.sum.cartesian,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ComplexAnalysisResult."
    },
    {
      "id": "fastcalc-computecomplexlocus",
      "groupId": "fastcalc-calc-finance-prob",
      "name": "computeComplexLocus",
      "title": "Quỹ tích điểm biểu diễn số phức & cực trị môđun min/max |z - w|",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc"
      ],
      "importSource": "package",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "ComplexLocus"
      },
      "summary": "Nhận diện tự động quỹ tích số phức (đường tròn, đường thẳng trung trực, đường tròn Apollonius, elip) và giải bài toán cực trị min/max môđun kèm tọa độ điểm z* đạt cực trị.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "computeComplexLocus(locusInput: ComplexLocusInput, options?: ComputeComplexLocusOptions): ComplexLocusResult",
        "parameters": [
          {
            "name": "locusInput",
            "type": "ComplexLocusInput",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ComputeComplexLocusOptions",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "ComplexLocusResult"
      },
      "outputContract": {
        "kind": "metrics",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "locusType",
            "equation",
            "latex",
            "center",
            "radius",
            "exactRadius",
            "line",
            "ellipse",
            "extremumTarget",
            "min",
            "max"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { computeComplexLocus } from 'fastcalc';\n\nconst circleMin = computeComplexLocus('|z - 3 - 4*i| = 2', { extremum: 'max:|z|' });\nconst lineMin = computeComplexLocus('|z - 1| = |z + i|', { extremum: 'min:|z - 2 - 2*i|' });\nreturn {\n  circleType: circleMin.locusType,\n  circleCenter: circleMin.center?.cartesian,\n  circleRadius: circleMin.radius,\n  maxModulus: circleMin.max?.exact?.exact,\n  maxAtZ: circleMin.max?.z.cartesian,\n  lineEq: lineMin.line?.equation,\n  lineMinDist: lineMin.min?.exact?.exact,\n};",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ComplexLocusResult."
    }
  ],
  "fastcalc-graphics-scenes": [
    {
      "id": "fastcalc-axeslayer",
      "groupId": "fastcalc-graphics-scenes",
      "name": "axesLayer",
      "title": "axesLayer (fastcalc/ir)",
      "kind": "function",
      "subpath": "fastcalc/ir",
      "exportSubpaths": [
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "scene",
        "targetObject": "axesLayer"
      },
      "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastcalc/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "axesLayer(viewport: Viewport, themeOrId?: string | ThemeSpec): Layer",
        "parameters": [
          {
            "name": "viewport",
            "type": "Viewport",
            "required": true,
            "description": ""
          },
          {
            "name": "themeOrId",
            "type": "string | ThemeSpec",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "Layer"
      },
      "outputContract": {
        "kind": "json",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "id",
            "primitives"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { fitViewport, axesLayer } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [-5, 5], y: [-5, 5] }, { width: 400, height: 300 });\nconst layer = axesLayer(vp, 'nordic-textbook');\nreturn { id: layer.id, primitiveCount: layer.primitives.length };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Layer."
    },
    {
      "id": "fastcalc-legendlayer",
      "groupId": "fastcalc-graphics-scenes",
      "name": "legendLayer",
      "title": "legendLayer (fastcalc/ir)",
      "kind": "function",
      "subpath": "fastcalc/ir",
      "exportSubpaths": [
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "scene",
        "targetObject": "legendLayer"
      },
      "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastcalc/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "legendLayer(items: readonly LegendItem[], viewport: Viewport, themeOrId?: string | ThemeSpec): Layer",
        "parameters": [
          {
            "name": "items",
            "type": "readonly LegendItem[]",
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
            "name": "themeOrId",
            "type": "string | ThemeSpec",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "Layer"
      },
      "outputContract": {
        "kind": "json",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "kind",
            "id",
            "primitives"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { fitViewport, legendLayer } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [-3, 3], y: [-2, 2] }, { width: 420, height: 280 });\nconst layer = legendLayer([\n  { label: 'f(x) = sin(x)', color: '#1d4ed8' },\n  { label: 'g(x) = cos(x)', color: '#dc2626', dash: [4, 4] },\n], vp);\nreturn { id: layer.id, primitiveCount: layer.primitives.length };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Layer."
    },
    {
      "id": "fastcalc-buildscene",
      "groupId": "fastcalc-graphics-scenes",
      "name": "buildScene",
      "title": "buildScene (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "scene",
        "targetObject": "Scene"
      },
      "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "buildScene(input?: BuildSceneInput, options?: SceneOptions): SceneIR",
        "parameters": [
          {
            "name": "input",
            "type": "BuildSceneInput",
            "required": false,
            "description": ""
          },
          {
            "name": "options",
            "type": "SceneOptions",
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
      "exampleCode": "import { createFunction } from 'fastcalc';\nimport { buildScene } from 'fastcalc/ir';\nconst cubic = createFunction('x^3 - 3*x', { id: 'Cubic' });\nreturn buildScene(cubic, { width: 480, height: 320 });",
      "exampleOutput": "scene-ir",
      "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
    },
    {
      "id": "fastcalc-createscenebuilder",
      "groupId": "fastcalc-graphics-scenes",
      "name": "createSceneBuilder",
      "title": "createSceneBuilder (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "scene",
        "targetObject": "SceneBuilder"
      },
      "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastcalc\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "createSceneBuilder(options?: SceneOptions): SceneBuilder",
        "parameters": [
          {
            "name": "options",
            "type": "SceneOptions",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": []
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createSceneBuilder } from 'fastcalc/ir';\nreturn createSceneBuilder({ title: 'Builder Demo', width: 400, height: 300 })\n  .setViewport({ x: [-2, 2], y: [-1, 4] })\n  .addPolyline({ id: 'curve', points: [[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]], stroke: '#2563eb' })\n  .addLegend([{ label: 'y = x²', color: '#2563eb' }])\n  .build();",
      "exampleOutput": "scene-ir",
      "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
    }
  ],
  "fastcalc-graphics-drivers": [
    {
      "id": "fastcalc-rendercanvas",
      "groupId": "fastcalc-graphics-drivers",
      "name": "renderCanvas",
      "title": "renderCanvas (fastcalc)",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/canvas"
      ],
      "importSource": "/canvas",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "render",
        "targetObject": "Canvas"
      },
      "summary": "Vẽ SceneIR lên Canvas 2D.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/canvas",
          "purpose": "Subpath export fastcalc/canvas"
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
      "exampleCode": "import { createFunction } from 'fastcalc';\nimport { buildScene } from 'fastcalc/ir';\nimport { renderCanvas } from 'fastcalc/canvas';\nconst context = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {{}}]));\nreturn renderCanvas(buildScene([createFunction('sin(x)', { id: 'Sine' }), createFunction('cos(x)', { id: 'Cosine' })]), context);",
      "exampleOutput": "canvas",
      "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
    },
    {
      "id": "fastcalc-canvasdriver",
      "groupId": "fastcalc-graphics-drivers",
      "name": "CanvasDriver",
      "title": "CanvasDriver (fastcalc)",
      "kind": "class",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/canvas"
      ],
      "importSource": "/canvas",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "render",
        "targetObject": "CanvasDriver"
      },
      "summary": "Dùng CanvasDriver vẽ SceneIR.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/canvas",
          "purpose": "Subpath export fastcalc/canvas"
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
      "exampleCode": "import { createFunction } from 'fastcalc';\nimport { createSceneBuilder } from 'fastcalc/ir';\nimport { CanvasDriver } from 'fastcalc/canvas';\nconst cubic = createFunction('x^3 - x', { id: 'cubic' });\nconst points = Array.from({ length: 41 }, (_, i) => [-2 + i / 10, cubic.evaluate(-2 + i / 10)]);\nconst scene = createSceneBuilder({ title: 'y = x³ − x', width: 480, height: 320 })\n  .setViewport({ x: [-2, 2], y: [-6, 6] })\n  .addPolyline({ id: 'curve', points, stroke: '#2563eb' })\n  .build();\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst driver = new CanvasDriver({ scale: 2 });\nreturn { summary: driver.render(scene, ctx), scene };",
      "exampleOutput": "canvas",
      "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
    },
    {
      "id": "fastcalc-niceticks",
      "groupId": "fastcalc-graphics-drivers",
      "name": "niceTicks",
      "title": "niceTicks (fastcalc/ir)",
      "kind": "function",
      "subpath": "fastcalc/ir",
      "exportSubpaths": [
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "niceTicks"
      },
      "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastcalc/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "niceTicks(span: readonly [number, number], count?: number): TickSet",
        "parameters": [
          {
            "name": "span",
            "type": "readonly [number, number]",
            "required": true,
            "description": ""
          },
          {
            "name": "count",
            "type": "number",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "TickSet"
      },
      "outputContract": {
        "kind": "json",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "step",
            "values"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { niceTicks } from 'fastcalc/ir';\n\nconst ticks = niceTicks([-3.7, 8.2], 6);\nreturn { step: ticks.step, values: ticks.values };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TickSet."
    },
    {
      "id": "fastcalc-fitviewport",
      "groupId": "fastcalc-graphics-drivers",
      "name": "fitViewport",
      "title": "fitViewport (fastcalc/ir)",
      "kind": "function",
      "subpath": "fastcalc/ir",
      "exportSubpaths": [
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "fitViewport"
      },
      "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastcalc/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "fitViewport(boundsOrPoints: Bounds | readonly Point2D[], options?: ViewportOptions): Viewport",
        "parameters": [
          {
            "name": "boundsOrPoints",
            "type": "Bounds | readonly Point2D[]",
            "required": true,
            "description": ""
          },
          {
            "name": "options",
            "type": "ViewportOptions",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "width",
            "height",
            "padding",
            "bounds",
            "grid",
            "xTicks",
            "yTicks"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { fitViewport } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [-4, 4], y: [-2, 6] }, { width: 480, height: 320, padding: 32 });\nreturn { width: vp.width, height: vp.height, xStep: vp.xTicks.step };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport."
    },
    {
      "id": "fastcalc-toviewportpoint",
      "groupId": "fastcalc-graphics-drivers",
      "name": "toViewportPoint",
      "title": "toViewportPoint (fastcalc/ir)",
      "kind": "function",
      "subpath": "fastcalc/ir",
      "exportSubpaths": [
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "toViewportPoint"
      },
      "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastcalc/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "toViewportPoint(viewport: Viewport, pt: Point2D): Point2D",
        "parameters": [
          {
            "name": "viewport",
            "type": "Viewport",
            "required": true,
            "description": ""
          },
          {
            "name": "pt",
            "type": "Point2D",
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
      "exampleCode": "import { fitViewport, toViewportPoint } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 400, height: 400, padding: 20 });\nconst px = toViewportPoint(vp, [5, 5]);\nreturn { pixelX: px[0], pixelY: px[1] };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Point2D."
    },
    {
      "id": "fastcalc-hittestscene",
      "groupId": "fastcalc-graphics-drivers",
      "name": "hitTestScene",
      "title": "hitTestScene (fastcalc/ir)",
      "kind": "function",
      "subpath": "fastcalc/ir",
      "exportSubpaths": [
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "hitTestScene"
      },
      "summary": "Tìm primitive dưới con trỏ trên SceneIR.",
      "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
        }
      ],
      "relatedApis": [],
      "syntax": {
        "signature": "hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerance?: number): HitTestResult",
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
            "name": "tolerance",
            "type": "number",
            "required": false,
            "description": ""
          }
        ],
        "returnType": "HitTestResult"
      },
      "outputContract": {
        "kind": "json",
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
        "runtime": {
          "types": [
            "object"
          ],
          "requiredKeys": [
            "hit",
            "distance"
          ]
        },
        "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
      },
      "exampleCode": "import { createSceneBuilder, fitViewport, toViewportPoint, hitTestScene } from 'fastcalc/ir';\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport({ x: [0, 4], y: [0, 4] })\n  .addCircle({ id: 'peak', center: [2, 2], radiusPx: 6 })\n  .build();\nconst { x, y, padding } = scene.viewport;\nconst viewport = fitViewport({ x, y }, { width: scene.width, height: scene.height, padding: padding[0] });\nreturn hitTestScene(scene, toViewportPoint(viewport, [2, 2]), 10);",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HitTestResult."
    },
    {
      "id": "fastcalc-getscenelatexlabels",
      "groupId": "fastcalc-graphics-drivers",
      "name": "getSceneLatexLabels",
      "title": "getSceneLatexLabels (fastcalc/ir)",
      "kind": "function",
      "subpath": "fastcalc/ir",
      "exportSubpaths": [
        "fastcalc/ir"
      ],
      "importSource": "/ir",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "compute",
        "targetObject": "SceneLatexLabels"
      },
      "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastcalc/ir\".",
      "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc/ir",
          "purpose": "Subpath export fastcalc/ir"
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
      "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'fastcalc/ir';\n\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport({ x: [-2, 2], y: [-1, 3] })\n  .addText({ id: 'lbl', at: [0, 1], text: 'f(0)=1', latex: 'f(0) = 1' })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { count: labels.length, firstLatex: labels[0]?.latex ?? null };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly LatexLabel[]."
    },
    {
      "id": "fastcalc-rendersvg",
      "groupId": "fastcalc-graphics-drivers",
      "name": "renderSvg",
      "title": "Vẽ đồ thị hàm số ra chuỗi SVG",
      "kind": "function",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/svg"
      ],
      "importSource": "/svg",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "render",
        "targetObject": "Svg"
      },
      "summary": "Dựng SceneIR rồi xuất SVG bằng renderSvg.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/svg",
          "purpose": "Subpath export fastcalc/svg"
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
      "exampleCode": "import { createFunction } from 'fastcalc';\nimport { buildScene } from 'fastcalc/ir';\nimport { renderSvg } from 'fastcalc/svg';\nreturn renderSvg(buildScene(createFunction('1/(x - 1)', { id: 'Pole' })), { title: 'renderSvg' });",
      "exampleOutput": "svg",
      "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
    },
    {
      "id": "fastcalc-svgdriver",
      "groupId": "fastcalc-graphics-drivers",
      "name": "SvgDriver",
      "title": "SvgDriver (fastcalc)",
      "kind": "class",
      "subpath": "fastcalc",
      "exportSubpaths": [
        "fastcalc",
        "fastcalc/svg"
      ],
      "importSource": "/svg",
      "semanticIdentity": {
        "packagePrefix": "calc",
        "intent": "render",
        "targetObject": "SvgDriver"
      },
      "summary": "Dùng SvgDriver với tùy chọn mặc định cho SceneIR.",
      "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
      "modules": [
        {
          "name": "fastcalc",
          "purpose": "Subpath export fastcalc"
        },
        {
          "name": "fastcalc/svg",
          "purpose": "Subpath export fastcalc/svg"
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
      "exampleCode": "import { createFunction } from 'fastcalc';\nimport { buildScene } from 'fastcalc/ir';\nimport { SvgDriver } from 'fastcalc/svg';\nconst driver = new SvgDriver();\nreturn driver.renderToString(buildScene(createFunction('exp(-x^2)', { id: 'Bell' })));",
      "exampleOutput": "svg",
      "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
    }
  ],
  "fastcalc-graphics-tables-io": [
    {
      "id": "fastcalc-encodejson",
      "groupId": "fastcalc-graphics-tables-io",
      "name": "encodeJson",
      "title": "encodeJson (fastcalc)",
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
      "exampleCode": "import { createFunction, computeSummary } from 'fastcalc';\nimport { encodeJson } from 'fastcalc/serialization';\n\nconst fn = createFunction('x^2 - 9', { id: 'encQuad' });\nconst json = encodeJson(computeSummary(fn, { range: [-4, 4] }));\nreturn { byteLength: json.length, hasSchema: json.includes('schemaVersion') };",
      "exampleOutput": "data",
      "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
    }
  ]
};
