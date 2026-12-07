import type { JsLibrary } from '../../types/atlas';

export const fastcalcLibrary: JsLibrary = {
  "id": "fastcalc",
  "name": "FastCalc",
  "packageName": "fastcalc",
  "version": "2.0.0",
  "description": "Giải tích hàm số thực (đạo hàm, tích phân, giới hạn, ODE, Taylor) và đồ họa toán học đa driver (SVG, Canvas).",
  "majorGroups": [
    {
      "id": "fastcalc-pillar-config",
      "scope": "public",
      "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
      "description": "Khởi tạo workspace/context/registry, phiên bản và cấu hình toàn cục.",
      "groups": [
        {
          "id": "fastcalc-config-context",
          "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
          "description": "Khởi tạo workspace/context/registry, phiên bản, cấu hình và metadata.",
          "items": [
            {
              "id": "fastcalc-configureglobal",
              "groupId": "fastcalc-config-context",
              "name": "configureGlobal",
              "title": "configureGlobal (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastcalc';\n\nconst updated = configureGlobal({ theme: 'nordic-textbook', tolerance: 1e-7 });\nreturn { appliedTheme: updated.theme, tolerance: getGlobalSetup().tolerance };"
            },
            {
              "id": "fastcalc-createcontext",
              "groupId": "fastcalc-config-context",
              "name": "createContext",
              "title": "createContext (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createContext, createFunction, computeDomain } from 'fastcalc';\n\nconst calcCtx = createContext({ locale: 'vi' });\nconst fn = createFunction('sqrt(x - 2)', { id: 'ctxSqrt', context: calcCtx });\nconst dom = computeDomain(fn, { range: [0, 8] });\nreturn { id: fn.id, intervals: dom.intervals, contextType: calcCtx.constructor.name };"
            },
            {
              "id": "fastcalc-defaultcontext",
              "groupId": "fastcalc-config-context",
              "name": "defaultContext",
              "title": "defaultContext (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { defaultContext, createFunction } from 'fastcalc';\n\nconst fn = createFunction('x^2 - 4*x + 3', { id: 'defQuad', context: defaultContext });\nreturn { registeredId: fn.id, hasDefault: defaultContext.has('defQuad') };"
            },
            {
              "id": "fastcalc-fastcalccontext",
              "groupId": "fastcalc-config-context",
              "name": "FastCalcContext",
              "title": "Khởi tạo ngữ cảnh giải tích FastCalcContext",
              "kind": "class",
              "subpath": "fastcalc",
              "summary": "Khởi tạo trực tiếp lớp FastCalcContext độc lập và tính tóm tắt hàm số.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new FastCalcContext(options?: ContextOptions)",
                "parameters": []
              },
              "exampleCode": "import { FastCalcContext, createFunction, computeSummary } from 'fastcalc';\n\nconst isolated = new FastCalcContext({ locale: 'en' });\ncreateFunction('x^3 - 3*x', { id: 'isoCubic', context: isolated });\nconst summary = computeSummary(isolated.get('isoCubic'), { range: [-2, 2] });\nreturn { stored: isolated.list(), range: summary.range, roots: summary.roots };"
            },
            {
              "id": "fastcalc-getglobalsetup",
              "groupId": "fastcalc-config-context",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { getGlobalSetup } from 'fastcalc';\n\nconst cfg = getGlobalSetup();\nreturn { locale: cfg.locale, theme: cfg.theme, tolerance: cfg.tolerance };"
            },
            {
              "id": "fastcalc-requireversion",
              "groupId": "fastcalc-config-context",
              "name": "requireVersion",
              "title": "requireVersion (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { requireVersion, VERSION } from 'fastcalc';\n\nrequireVersion('2.0.0');\nreturn { verifiedMin: '2.0.0', activeVersion: VERSION, compatible: true };"
            },
            {
              "id": "fastcalc-version",
              "groupId": "fastcalc-config-context",
              "name": "VERSION",
              "title": "VERSION (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { VERSION } from 'fastcalc';\n\nreturn { package: 'fastcalc', version: VERSION, major: Number(VERSION.split('.')[0]) };"
            },
            {
              "id": "fastcalc-version-date",
              "groupId": "fastcalc-config-context",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { VERSION_DATE } from 'fastcalc';\n\nreturn { releaseDate: VERSION_DATE, year: Number(VERSION_DATE.slice(0, 4)) };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-data",
      "scope": "public",
      "name": "2. Khởi tạo & Biến đổi Dữ liệu",
      "description": "Tạo thực thể, phân phối đặc biệt, biến đổi, lọc và quản lý trạng thái.",
      "groups": [
        {
          "id": "fastcalc-data-create",
          "name": "2a. Khởi tạo Đối tượng & Dữ liệu",
          "description": "Tạo thực thể hình học, hàm số, đồ thị và tập dữ liệu gốc.",
          "items": [
            {
              "id": "fastcalc-createconic",
              "groupId": "fastcalc-data-create",
              "name": "createConic",
              "title": "createConic (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createConic } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createConic } from 'fastcalc';\n\nconst ellipse = createConic({ type: 'ellipse', center: [1, -1], a: 4, b: 2 }, { id: 'ell1' });\nreturn { id: ellipse.id, conicType: ellipse.conicType, atCenter: ellipse.evaluate(1, -1) };"
            },
            {
              "id": "fastcalc-createfunction",
              "groupId": "fastcalc-data-create",
              "name": "createFunction",
              "title": "createFunction (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createFunction } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\n\nconst quad = createFunction('2*x^2 - 8*x + 6', { id: 'parabola' });\nreturn { id: quad.id, kind: quad.kind, atThree: quad.evaluate(3) };"
            },
            {
              "id": "fastcalc-createimplicit",
              "groupId": "fastcalc-data-create",
              "name": "createImplicit",
              "title": "createImplicit (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createImplicit } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createImplicit } from 'fastcalc';\n\nconst folium = createImplicit('x^3 + y^3 - 3*x*y', {\n  id: 'folium',\n  bounds: { x: [-3, 3], y: [-3, 3] },\n});\nreturn { id: folium.id, residualAtOrigin: folium.evaluate(0, 0) };"
            },
            {
              "id": "fastcalc-createintervalset",
              "groupId": "fastcalc-data-create",
              "name": "createIntervalSet",
              "title": "Khởi tạo tập hợp số thực dạng khoảng / hợp khoảng",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Phân tích ký hiệu khoảng/đoạn/nửa khoảng/tập rời rạc (ví dụ [-2, 1) U [1, 3], R \\ {0, 2}), hợp nhất chuẩn hóa và hỗ trợ kiểm tra thuộc tính.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createIntervalSet(input: RealIntervalInput | RealIntervalInput[] | string, options?: CreateIntervalSetOptions): IntervalSetEntity",
                "parameters": []
              },
              "exampleCode": "import { createIntervalSet } from 'fastcalc';\n\nconst dom = createIntervalSet('R \\\\ {0, 2}');\nreturn { notation: dom.notation, latex: dom.latex, has1: dom.contains(1), has0: dom.contains(0) };"
            },
            {
              "id": "fastcalc-createparametric",
              "groupId": "fastcalc-data-create",
              "name": "createParametric",
              "title": "createParametric (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createParametric } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createParametric } from 'fastcalc';\n\nconst lissajous = createParametric('3*cos(t)', '2*sin(2*t)', {\n  id: 'lissajous',\n  tRange: [0, 2 * Math.PI],\n});\nreturn { id: lissajous.id, start: lissajous.evaluate(0) };"
            },
            {
              "id": "fastcalc-createpiecewise",
              "groupId": "fastcalc-data-create",
              "name": "createPiecewise",
              "title": "createPiecewise (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createPiecewise } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createPiecewise } from 'fastcalc';\n\nconst pw = createPiecewise([\n  { range: [-5, 0], expr: '-x + 1' },\n  { range: [0, 5], expr: 'x^2 + 1' },\n], { id: 'pwRamp' });\nreturn { id: pw.id, atNeg2: pw.evaluate(-2), atTwo: pw.evaluate(2) };"
            },
            {
              "id": "fastcalc-createpolar",
              "groupId": "fastcalc-data-create",
              "name": "createPolar",
              "title": "createPolar (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createPolar } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createPolar } from 'fastcalc';\n\nconst rose = createPolar('2*cos(3*t)', {\n  id: 'rose3',\n  thetaRange: [0, Math.PI],\n});\nreturn { id: rose.id, rAtZero: rose.evaluateRadius(0), ptAtZero: rose.evaluate(0) };"
            },
            {
              "id": "fastcalc-createpolyline",
              "groupId": "fastcalc-data-create",
              "name": "createPolyline",
              "title": "createPolyline (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createPolyline } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createPolyline } from 'fastcalc';\n\nconst tri = createPolyline([[0, 0], [4, 0], [2, 3]], { id: 'triWave', closed: true });\nreturn { id: tri.id, vertexCount: tri.points.length, closed: tri.closed };"
            },
            {
              "id": "fastcalc-createpolynomial",
              "groupId": "fastcalc-data-create",
              "name": "createPolynomial",
              "title": "Khởi tạo thực thể đa thức một biến chính xác",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Phân tích mảng hệ số hoặc biểu thức đại số một biến (như (x-1)*(2*x-1)) thành thực thể đa thức với hệ số BigRat chính xác, bậc, eval và LaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPolynomial(input: string | readonly NumberInput[], options?: CreatePolynomialOptions): PolynomialEntity",
                "parameters": []
              },
              "exampleCode": "import { createPolynomial } from 'fastcalc';\n\nconst p = createPolynomial('(x - 1)*(x - 2)*(2*x - 1)', { id: 'p_cubic' });\nreturn { id: p.id, degree: p.degree, expr: p.expr, latex: p.latex, atHalf: p.evaluate(0.5) };"
            },
            {
              "id": "fastcalc-createsequence",
              "groupId": "fastcalc-data-create",
              "name": "createSequence",
              "title": "Tạo thực thể dãy số (công thức tổng quát, truy hồi cấp k, CSC/CSN)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Khởi tạo thực thể dãy số uₙ theo biểu thức tường minh, hàm callback, hệ thức truy hồi cấp 1..k (tự tìm công thức tổng quát tuyến tính/Binet chính xác) hoặc CSC/CSN; tính số hạng & tổng riêng chính xác BigRat.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createSequence(spec: SequenceSpec, options?: CreateSequenceOptions): SequenceEntity",
                "parameters": []
              },
              "exampleCode": "import { createSequence } from 'fastcalc';\n\nconst ratSeq = createSequence('(2*n + 1)/(n + 1)');\nconst fibSeq = createSequence({ recurrence: 'u1 + u2', initial: [1, 1] });\nreturn {\n  ratTermsExact: ratSeq.termsExact(4).map((t) => t.exact),\n  ratSum3Exact: ratSeq.partialSumExact(3).exact,\n  fibTerms: fibSeq.terms(7),\n  fibClosedForm: fibSeq.generalTermExpr,\n};"
            },
            {
              "id": "fastcalc-createspline",
              "groupId": "fastcalc-data-create",
              "name": "createSpline",
              "title": "createSpline (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSpline } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createSpline } from 'fastcalc';\n\nconst sp = createSpline([[0, 0], [1, 2], [3, 1], [4, 3]], { id: 'smoothSp', tension: 0.5 });\nreturn { id: sp.id, midpoint: sp.evaluate(0.5) };"
            },
            {
              "id": "fastcalc-parseexpression",
              "groupId": "fastcalc-data-create",
              "name": "parseExpression",
              "title": "parseExpression (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { parseExpression } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { parseExpression } from 'fastcalc';\n\nconst ast = parseExpression('2*x^2 + 3*x - 7');\nreturn { kind: ast.kind, op: ast.kind === 'binary' ? ast.op : null };"
            }
          ]
        },
        {
          "id": "fastcalc-data-special",
          "name": "2b. Dựng Hình Đặc biệt & Phân phối",
          "description": "Đối tượng dẫn xuất chuyên sâu: điểm đặc biệt tam giác, phép biến hình, phân phối xác suất.",
          "items": [
            {
              "id": "fastcalc-createaccumulation",
              "groupId": "fastcalc-data-special",
              "name": "createAccumulation",
              "title": "createAccumulation (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createAccumulation } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createAccumulation } from 'fastcalc';\n\nconst acc = createAccumulation('x^2', { id: 'accCubic', lowerBound: 0, steps: 100 });\nreturn { id: acc.id, atThree: Number(acc.evaluate(3).toFixed(4)) };"
            },
            {
              "id": "fastcalc-createcomposite",
              "groupId": "fastcalc-data-special",
              "name": "createComposite",
              "title": "createComposite (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createComposite } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createComposite } from 'fastcalc';\n\nconst comp = createComposite('sin(x)', 'x^2 + 1', { id: 'sinQuad' });\nreturn { id: comp.id, atZero: Number(comp.evaluate(0).toFixed(4)) };"
            },
            {
              "id": "fastcalc-createtransform",
              "groupId": "fastcalc-data-special",
              "name": "createTransform",
              "title": "Biến đổi đồ thị (tịnh tiến, co giãn, đối xứng, trị tuyệt đối, chuỗi)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tạo thực thể hàm mới từ các phép tịnh tiến f(x-dx)+dy, co giãn ky·f(kx·x), đối xứng Ox/Oy/O, biến đổi affine, absX/absY hoặc pipeline nhiều bước kèm lan truyền expr & domain.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createTransform(target: EvaluableTarget, transform: TransformInput, options?: CreateTransformOptions): FunctionEntity",
                "parameters": []
              },
              "exampleCode": "import { createTransform, computeRange } from 'fastcalc';\n\nconst g = createTransform('x^2', [{ kind: 'translate', dx: 1, dy: -4 }, 'absY']);\nreturn {\n  expr: g.expr,\n  atZero: g.evaluate(0),\n  atOne: g.evaluate(1),\n  range: computeRange(g).notation,\n};"
            },
            {
              "id": "fastcalc-derivepiecewisebranch",
              "groupId": "fastcalc-data-special",
              "name": "derivePiecewiseBranch",
              "title": "derivePiecewiseBranch (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { derivePiecewiseBranch } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createPiecewise, derivePiecewiseBranch } from 'fastcalc';\n\nconst pw = createPiecewise([\n  { range: [-3, 1], expr: '2*x + 3' },\n  { range: [1, 5], expr: 'x^2 + 4' },\n], { id: 'pwSrc' });\nconst branch = derivePiecewiseBranch(pw, 1, { id: 'secondBranch' });\nreturn { id: branch.id, atThree: branch.evaluate(3) };"
            }
          ]
        },
        {
          "id": "fastcalc-data-transform",
          "name": "2c. Biến đổi, Lọc & Trạng thái",
          "description": "Biến đổi, lọc, chuẩn hóa dữ liệu, quản lý metadata và trạng thái Context.",
          "items": [
            {
              "id": "fastcalc-deriveparams",
              "groupId": "fastcalc-data-transform",
              "name": "deriveParams",
              "title": "deriveParams (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { deriveParams } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, deriveParams } from 'fastcalc';\n\nconst parametricFn = createFunction('a*x^2 + b*x + c', {\n  id: 'paramQuad',\n  params: { a: 2 },\n});\nconst derived = deriveParams(parametricFn, { b: -5 });\nreturn { names: derived.names, unbound: derived.unbound };"
            },
            {
              "id": "fastcalc-transformsequence",
              "groupId": "fastcalc-data-transform",
              "name": "transformSequence",
              "title": "Biến đổi dãy số (even, odd, shift, add, mul, map)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tạo dãy số mới bằng phép tách chỉ số chẵn/lẻ, dịch chỉ số hoặc biến đổi giá trị.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "transformSequence(seq: SequenceEntity, spec: SequenceTransformSpec): SequenceEntity",
                "parameters": []
              },
              "exampleCode": "import { createSequence, transformSequence } from 'fastcalc';\n\nconst seq = createSequence('2*n');\nconst even = transformSequence(seq, { mode: 'even' });\nreturn { even3: even.term(3), terms: even.terms(4) };"
            },
            {
              "id": "fastcalc-transformtrig",
              "groupId": "fastcalc-data-transform",
              "name": "transformTrig",
              "title": "Rút gọn & biến đổi công thức lượng giác (cộng, nhân đôi, hạ bậc, tích ↔ tổng)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Hỗ trợ rút gọn biểu thức & đồng nhất thức lượng giác (chuẩn hóa chuỗi điều hòa Fourier chính xác, cung liên kết, góc đặc biệt), công thức cộng/nhân đôi/nhân ba, hạ bậc, biến đổi tích thành tổng và tổng thành tích.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "transformTrig(expr: string, options?: TrigTransformOptions): TrigTransformResult",
                "parameters": []
              },
              "exampleCode": "import { transformTrig } from 'fastcalc';\n\nconst simplified = transformTrig('(sin(x) + cos(x))^2 - sin(2*x)');\nconst reduced = transformTrig('sin(x)^2', { mode: 'reduce-power' });\nconst sumProd = transformTrig('sin(3*x) + sin(x)', { mode: 'sum-to-product' });\nconst prodSum = transformTrig('sin(3*x)*cos(x)', { mode: 'product-to-sum' });\nreturn {\n  simplified: simplified.expr,\n  reduced: reduced.expr,\n  sumToProduct: sumProd.expr,\n  productToSum: prodSum.expr,\n  verified: simplified.verifiedEquivalence,\n};"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-compute",
      "scope": "public",
      "name": "3. Tính toán, Giải thuật & Kiểm tra",
      "description": "Chỉ số cơ bản, giải thuật lõi, giải tích, suy diễn và vị từ kiểm tra.",
      "groups": [
        {
          "id": "fastcalc-compute-metrics",
          "name": "3a. Chỉ số, Thuộc tính & Khảo sát Cơ bản",
          "description": "Tính đại lượng cơ bản, thống kê mô tả, khảo sát hàm sơ cấp và truy xuất thuộc tính.",
          "items": [
            {
              "id": "fastcalc-bigratmath",
              "groupId": "fastcalc-compute-metrics",
              "name": "BigRatMath",
              "title": "Số học hữu tỉ chính xác BigRatMath",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Không gian tên thao tác phân số chính xác tuyệt đối với BigInt: parse, cộng trừ nhân chia, lũy thừa nguyên, rút gọn, hỗn số, gcd/lcm.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "BigRatMath: { parse, from, add, sub, mul, div, pow, abs, neg, compare, equals, isZero, toNumber, toString, toMixed, gcd, lcm }",
                "parameters": []
              },
              "exampleCode": "import { BigRatMath } from 'fastcalc';\n\nconst a = BigRatMath.parse('1/3');\nconst b = BigRatMath.parse('1/6');\nconst sum = BigRatMath.add(a, b);\nconst p = BigRatMath.pow(BigRatMath.parse('2/3'), -2);\nreturn { sum: BigRatMath.toString(sum), pow: BigRatMath.toString(p), mixed: BigRatMath.toMixed(p), gcd: BigRatMath.gcd(24n, 36n).toString() };"
            },
            {
              "id": "fastcalc-computearea",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeArea",
              "title": "computeArea (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeArea } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeArea } from 'fastcalc';\n\nconst upper = createFunction('4 - x^2', { id: 'upperCap' });\nconst lower = createFunction('x^2', { id: 'lowerBowl' });\nconst res = computeArea(upper, { range: [-1.4142, 1.4142], second: lower, steps: 200 });\nreturn { area: Number(res.area.toFixed(3)), signed: res.signed };"
            },
            {
              "id": "fastcalc-computedomain",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeDomain",
              "title": "Tìm tập xác định giải tích chính xác trên R (computeDomain)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm tập xác định giải tích chính xác trên toàn trục số thực (phân thức, căn thức, lũy thừa hữu tỉ, lôgarit, lượng giác ngược, tan/cot, hàm nhiều công thức) xuất ký hiệu chuẩn + LaTeX, giữ tương thích dò số trên đoạn.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeDomain(target: EvaluableTarget, options?: ComputeDomainOptions): DomainResult",
                "parameters": []
              },
              "exampleCode": "import { computeDomain } from 'fastcalc';\n\nconst dom = computeDomain('sqrt(x - 2) / (x - 5)');\nreturn {\n  isExact: dom.isExact,\n  notation: dom.notation,\n  latex: dom.latex,\n  hasTwo: dom.contains(2),\n  hasFive: dom.contains(5),\n  conditions: dom.conditions.map((c) => c.conditionExpr),\n};"
            },
            {
              "id": "fastcalc-computelimit",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeLimit",
              "title": "Tính giới hạn hàm số symbolic & khử 7 dạng vô định (L'Hôpital / liên hợp)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính giới hạn hữu hạn/vô cực tại điểm x₀± hoặc ±∞: rút gọn phân thức, liên hợp căn bậc 2–3, quy tắc L'Hôpital, thứ tự tăng trưởng eˣ ≫ xᵇ ≫ lnᵃ x, định lí kẹp, phát hiện dao động sin(1/x) và khử cả 7 dạng vô định (0/0, ∞/∞, 0·∞, ∞-∞, 1^∞, 0⁰, ∞⁰).",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeLimit(target: EvaluableTarget, options: ComputeLimitOptions): LimitResult",
                "parameters": []
              },
              "exampleCode": "import { computeLimit } from 'fastcalc';\n\nconst zeroZero = computeLimit('(sqrt(x + 3) - 2)/(x - 1)', { at: 1 });\nconst trig = computeLimit('(x - sin(x))/x^3', { at: 0 });\nconst infDom = computeLimit('exp(x)/x^100', { at: Infinity });\nconst radNegInf = computeLimit('sqrt(4*x^2 + 3*x) + 2*x', { at: -Infinity });\nconst oneInf = computeLimit('(1 + 3/x)^(2*x)', { at: Infinity });\nconst osc = computeLimit('sin(1/x)', { at: 0 });\nreturn {\n  radicalZeroZero: zeroZero.exactValue?.exact,\n  trigLhopital: trig.exactValue?.exact,\n  expDominates: infDom.value,\n  radNegInf: radNegInf.exactValue?.exact,\n  oneInfExact: oneInf.exactValue?.exact,\n  oscStatus: osc.status,\n};"
            },
            {
              "id": "fastcalc-computelinerelation",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeLineRelation",
              "title": "computeLineRelation (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeLineRelation } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeLineRelation } from 'fastcalc';\n\nconst f = createFunction('x^2', { id: 'relParab' });\nconst res = computeLineRelation(f, { line: { slope: 2, intercept: -1 }, range: [-2, 4] });\nreturn { relation: res.relation, intersections: res.intersections };"
            },
            {
              "id": "fastcalc-computepowerseries",
              "groupId": "fastcalc-compute-metrics",
              "name": "computePowerSeries",
              "title": "Chuỗi lũy thừa & Bán kính hội tụ",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Ước lượng bán kính hội tụ R, khoảng hội tụ tại hai đầu mút và giá trị chuỗi tại x.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePowerSeries(coeffFn, options?): PowerSeriesResult",
                "parameters": []
              },
              "exampleCode": "import { computePowerSeries } from 'fastcalc';\n\nreturn computePowerSeries((n) => 1 / (n + 1), { center: 0, x: 0.5 });"
            },
            {
              "id": "fastcalc-computesummary",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeSummary",
              "title": "computeSummary (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSummary } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSummary } from 'fastcalc';\n\nconst fn = createFunction('x^2 - 2*x - 3', { id: 'sumQuad' });\nconst summary = computeSummary(fn, { range: [-2, 4] });\nreturn { roots: summary.roots, yIntercept: summary.yIntercept, min: summary.min };"
            },
            {
              "id": "fastcalc-computesymmetry",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeSymmetry",
              "title": "Xét tính chẵn, lẻ, trục đối xứng x = x₀ & tâm đối xứng I(x₀, y₀)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Kiểm tra tính đối xứng qua 0 của TXĐ, phân loại even/odd/neither và tự động tìm trục đối xứng x = x₀ (parabol, GTTĐ, lượng giác) hoặc tâm đối xứng I(x₀, y₀) bất kì (bậc 3, phân thức nhất biến/bậc 2/1).",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSymmetry(target: EvaluableTarget, options?: ComputeSymmetryOptions): SymmetryResult",
                "parameters": []
              },
              "exampleCode": "import { computeSymmetry } from 'fastcalc';\n\nreturn {\n  cubicOdd: computeSymmetry('x^3 - 5*x').symmetry,\n  paraAxis: computeSymmetry('x^2 - 4*x + 5').symmetryAxis?.equation,\n  cubicCenter: computeSymmetry('x^3 - 3*x^2 + 2').symmetryCenter?.notation,\n  homoCenter: computeSymmetry('(2*x + 1)/(x - 1)').symmetryCenter?.notation,\n  semiAxis: computeSymmetry('sqrt(4 - (x - 1)^2)').symmetryAxis?.equation,\n};"
            },
            {
              "id": "fastcalc-computevaluetable",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeValueTable",
              "title": "computeValueTable (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeValueTable } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeValueTable } from 'fastcalc';\n\nconst recip = createFunction('1 / (x - 1)', { id: 'recipFn' });\nconst tbl = computeValueTable(recip, { xValues: [-1, 0, 1, 2, 3] });\nreturn { rowCount: tbl.rows.length, atOne: tbl.rows[2].y };"
            }
          ]
        },
        {
          "id": "fastcalc-compute-algorithms",
          "name": "3b. Giải thuật, Giải tích & Suy diễn Nâng cao",
          "description": "Thuật toán đồ thị, tích phân/ODE, giải hình học/tối ưu, hồi quy và xác suất.",
          "items": [
            {
              "id": "fastcalc-classifynumber",
              "groupId": "fastcalc-compute-algorithms",
              "name": "classifyNumber",
              "title": "Phân loại số theo các tập số (N, Z, Q, I, R)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Xác định tập hợp số nhỏ nhất, toàn bộ tập chứa, tính nguyên tố (Miller-Rabin chính xác), vô tỉ và biểu diễn phân số/LaTeX của một số hoặc biểu thức số.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "classifyNumber(value: NumberInput): NumberClassificationResult",
                "parameters": []
              },
              "exampleCode": "import { classifyNumber } from 'fastcalc';\n\nconst seven = classifyNumber(7);\nconst root2 = classifyNumber('sqrt(2)');\nreturn { sevenSets: seven.sets.join(','), isPrime7: seven.isPrime, root2Irrational: root2.isIrrational, root2Sets: root2.sets.join(',') };"
            },
            {
              "id": "fastcalc-comparefinancialplans",
              "groupId": "fastcalc-compute-algorithms",
              "name": "compareFinancialPlans",
              "title": "So sánh 2 phương án tài chính",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Đối chiếu chênh lệch tổng lãi, số dư cuối kỳ và chọn phương án tối ưu.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "compareFinancialPlans(planA, planB, options?): ComparePlansResult",
                "parameters": []
              },
              "exampleCode": "import { compareFinancialPlans } from 'fastcalc';\n\nreturn compareFinancialPlans({ name: 'A', finalBalance: 1200 }, { name: 'B', finalBalance: 1150 });"
            },
            {
              "id": "fastcalc-compileexpression",
              "groupId": "fastcalc-compute-algorithms",
              "name": "compileExpression",
              "title": "compileExpression (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { compileExpression } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { compileExpression } from 'fastcalc';\n\nconst evalPoly = compileExpression('x^3 - 6*x + 1');\nreturn { atZero: evalPoly({ x: 0 }), atTwo: evalPoly({ x: 2 }) };"
            },
            {
              "id": "fastcalc-computealgebraicextremum",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeAlgebraicExtremum",
              "title": "Tìm cực trị đại số THCS chính xác (GTNN, GTLN trên R & miền điều kiện)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Đưa biểu thức về dạng tổng bình phương (hoàn thành bình phương 1 biến hoặc đa biến), áp dụng phương pháp miền giá trị Δx ≥ 0 cho phân thức bậc 2, AM-GM và chia khoảng GTTĐ để tìm GTNN/GTLN chính xác kèm dấu bằng.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeAlgebraicExtremum(expr: string, options?: AlgebraicExtremumOptions): AlgebraicExtremumResult",
                "parameters": []
              },
              "exampleCode": "import { computeAlgebraicExtremum } from 'fastcalc';\n\nconst mv = computeAlgebraicExtremum('x^2 + 2*y^2 - 2*x*y - 2*x - 4*y + 15');\nconst rat = computeAlgebraicExtremum('(x^2 + x + 1)/(x^2 + 1)');\nconst amgm = computeAlgebraicExtremum('x + 4/x', { constraints: ['x > 0'] });\nreturn {\n  sosForm: mv.canonicalForm,\n  mvMin: mv.min?.value.exact,\n  ratMin: rat.min?.value.exact,\n  ratMax: rat.max?.value.exact,\n  amgmMin: amgm.min?.value.exact,\n};"
            },
            {
              "id": "fastcalc-computeannuity",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeAnnuity",
              "title": "Quỹ rút tiền định kỳ & hiện giá thuần NPV",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính số kỳ tối đa đến khi cạn quỹ, mức rút tối đa hoặc NPV dòng tiền.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeAnnuity(options: AnnuityOptions): AnnuityResult",
                "parameters": []
              },
              "exampleCode": "import { computeAnnuity } from 'fastcalc';\n\nreturn computeAnnuity({ cashFlows: [-1000, 600, 600], ratePerPeriod: 0.1 });"
            },
            {
              "id": "fastcalc-computeantiderivative",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeAntiderivative",
              "title": "Tìm nguyên hàm bất định symbolic ∫ f(x)dx = F(x) + C (hoặc họ số)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính nguyên hàm symbolic qua bảng cơ bản, đổi biến u-substitution, từng phần IBP (lũy thừa·eˣ/lượng giác/ln), phân thức hữu tỉ hệ số phân số, hạ bậc lượng giác, kèm kiểm chứng đạo hàm F'(x) = f(x), hằng số C từ F(x₀)=y₀ và fallback tích lũy số.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeAntiderivative(target: EvaluableTarget, options?: ComputeAntiderivativeOptions): AntiderivativeResult",
                "parameters": []
              },
              "exampleCode": "import { computeAntiderivative } from 'fastcalc';\n\nconst poly = computeAntiderivative('3*x^2 - 4*x + 5');\nconst rat = computeAntiderivative('(2*x + 3)/(x^2 - 3*x + 2)');\nconst ibp = computeAntiderivative('x * exp(x)');\nconst ivp = computeAntiderivative('3*x^2 - 2', { at: { x: 1, y: 5 } });\nreturn {\n  polyGeneral: poly.generalExpr,\n  ratExpr: rat.expr,\n  ibpExpr: ibp.expr,\n  particularConstant: ivp.exactConstant?.exact,\n  particularAt2: ivp.evaluate(2),\n};"
            },
            {
              "id": "fastcalc-computearclength",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeArcLength",
              "title": "computeArcLength (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeArcLength } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeArcLength } from 'fastcalc';\n\nconst lineFn = createFunction('0.75*x + 1', { id: 'arcLine' });\nconst res = computeArcLength(lineFn, { range: [0, 4], steps: 100 });\nreturn { length: Number(res.length.toFixed(4)), expected: 5 };"
            },
            {
              "id": "fastcalc-computeasymptotes",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeAsymptotes",
              "title": "computeAsymptotes (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeAsymptotes } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeAsymptotes } from 'fastcalc';\n\nconst rat = createFunction('(2*x^2 + 1) / (x - 1)', { id: 'ratAsymp' });\nconst res = computeAsymptotes(rat, { range: [-10, 10] });\nreturn { vertical: res.vertical, oblique: res.oblique };"
            },
            {
              "id": "fastcalc-computecentroid",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeCentroid",
              "title": "computeCentroid (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeCentroid } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeCentroid } from 'fastcalc';\n\nconst semi = createFunction('sqrt(4 - x^2)', { id: 'semiDisk' });\nconst res = computeCentroid(semi, { range: [-2, 2], steps: 200 });\nreturn { cx: Number(res.centroid[0].toFixed(3)), cy: Number(res.centroid[1].toFixed(3)) };"
            },
            {
              "id": "fastcalc-computecomplex",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeComplex",
              "title": "Số phức z = a + bi, dạng lượng giác, căn bậc n & phương trình phức",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính chính xác phép toán số phức (+, -, *, /, lũy thừa, De Moivre), môđun |z|, số phức liên hợp, argument, khai căn bậc n và giải phương trình bậc nhất/bậc hai/đa thức trên tập C.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeComplex(target: ComplexInput | number, options?: ComputeComplexOptions): ComplexAnalysisResult",
                "parameters": []
              },
              "exampleCode": "import { computeComplex } from 'fastcalc';\n\nconst arith = computeComplex('(1 + 2*i)/(3 - i) + i^2025');\nconst roots = computeComplex(-16, { op: 'roots', rootOrder: 4 });\nconst eq = computeComplex('z^2 - 2*z + 5 = 0', { op: 'solve' });\nreturn {\n  arithCartesian: arith.value.cartesian,\n  modulus: arith.value.modulus,\n  polarR: Number(arith.value.polarForm.r.toFixed(4)),\n  fourthRoots: roots.roots.map((r) => r.cartesian),\n  quadSolutions: eq.solutions.map((s) => s.cartesian),\n  vietaSum: eq.vieta?.sum.cartesian,\n};"
            },
            {
              "id": "fastcalc-computecomplexlocus",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeComplexLocus",
              "title": "Quỹ tích điểm biểu diễn số phức & cực trị môđun min/max |z - w|",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Nhận diện tự động quỹ tích số phức (đường tròn, đường thẳng trung trực, đường tròn Apollonius, elip) và giải bài toán cực trị min/max môđun kèm tọa độ điểm z* đạt cực trị.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeComplexLocus(locusExpr: string, options?: ComputeComplexLocusOptions): ComplexLocusResult",
                "parameters": []
              },
              "exampleCode": "import { computeComplexLocus } from 'fastcalc';\n\nconst circleMin = computeComplexLocus('|z - 3 - 4*i| = 2', { extremum: 'max:|z|' });\nconst lineMin = computeComplexLocus('|z - 1| = |z + i|', { extremum: 'min:|z - 2 - 2*i|' });\nreturn {\n  circleType: circleMin.locusType,\n  circleCenter: circleMin.center?.cartesian,\n  circleRadius: circleMin.radius,\n  maxModulus: circleMin.max?.exact?.exact,\n  maxAtZ: circleMin.max?.z.cartesian,\n  lineEq: lineMin.line?.equation,\n  lineMinDist: lineMin.min?.exact?.exact,\n};"
            },
            {
              "id": "fastcalc-computecompoundinterest",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeCompoundInterest",
              "title": "Tính lãi kép rời rạc/liên tục, EAR & lạm phát",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính lãi kép, lãi suất thực hiệu dụng EAR, sức mua lạm phát và giải ngược P, r, t.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeCompoundInterest(options: CompoundInterestOptions): CompoundInterestResult",
                "parameters": []
              },
              "exampleCode": "import { computeCompoundInterest } from 'fastcalc';\n\nreturn computeCompoundInterest({ principal: 1000, rate: 0.12, time: 2, compoundingPerYear: 12 });"
            },
            {
              "id": "fastcalc-computeconcavity",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeConcavity",
              "title": "computeConcavity (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeConcavity } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeConcavity } from 'fastcalc';\n\nconst cubic = createFunction('x^3 - 3*x^2 + 2', { id: 'concCubic' });\nconst res = computeConcavity(cubic, { range: [-1, 3], samples: 120 });\nreturn { intervals: res.intervals.length, inflectionPoints: res.inflectionPoints };"
            },
            {
              "id": "fastcalc-computeconic",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeConic",
              "title": "computeConic (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeConic } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createConic, computeConic } from 'fastcalc';\n\nconst hyp = createConic({ type: 'hyperbola', center: [0, 0], a: 3, b: 4 }, { id: 'hyp1' });\nconst info = computeConic(hyp);\nreturn { conicType: info.conicType, eccentricity: info.eccentricity, fociCount: info.foci.length };"
            },
            {
              "id": "fastcalc-computecontinuity",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeContinuity",
              "title": "Xét tính liên tục & phân loại điểm gián đoạn tại x₀",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Kiểm tra f(x₀) và giới hạn trái/phải symbolic tại x₀ để kết luận hàm liên tục hay gián đoạn loại khử được (removable), bước nhảy (jump), vô cực (infinite) hoặc thiếu giá trị (missing).",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeContinuity(target: EvaluableTarget, options: ComputeContinuityOptions): ContinuityResult",
                "parameters": []
              },
              "exampleCode": "import { computeContinuity, createPiecewise } from 'fastcalc';\n\nconst removable = computeContinuity('(x^2 - 1)/(x - 1)', { at: 1 });\nconst pole = computeContinuity('1/(x - 2)', { at: 2 });\nconst pw = createPiecewise([\n  { condition: (x) => x < 1, expr: '2*x' },\n  { condition: (x) => x >= 1, expr: 'x + 5' },\n]);\nconst jump = computeContinuity(pw, { at: 1 });\nreturn {\n  removableType: removable.discontinuityType,\n  removableLimits: [removable.leftLimit, removable.rightLimit],\n  poleType: pole.discontinuityType,\n  jumpType: jump.discontinuityType,\n  jumpLimits: [jump.leftLimit, jump.rightLimit],\n};"
            },
            {
              "id": "fastcalc-computecontinuousdistribution",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeContinuousDistribution",
              "title": "Phân phối xác suất liên tục (Đều, Mũ, Chuẩn & hàm mật độ f(x) tùy ý)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Kiểm tra tính hợp lệ và chuẩn hóa hàm mật độ PDF f(x), tính hàm phân phối tích lũy CDF F(x), xác suất P(c ≤ X ≤ d), phân vị quantile(p), kỳ vọng, phương sai, trung vị, mode và độ lệch.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeContinuousDistribution(spec: EvaluableTarget | ContinuousDistributionFamilySpec, options?: ComputeContinuousDistributionOptions): ContinuousDistributionResult",
                "parameters": []
              },
              "exampleCode": "import { computeContinuousDistribution } from 'fastcalc';\n\nconst normal = computeContinuousDistribution({ family: 'normal', mean: 10, stdDev: 2 }, { interval: [8, 12], quantile: 0.975 });\nconst custom = computeContinuousDistribution('x', { range: [0, 2], normalize: true, interval: [0, 1] });\nreturn {\n  normalProb1Sigma: Number((normal.intervalProbability ?? 0).toFixed(4)),\n  normalQuantile975: Number((normal.quantileValue ?? 0).toFixed(4)),\n  customMean: Number(custom.mean.toFixed(4)),\n  customVar: Number(custom.variance.toFixed(4)),\n  customP01: Number((custom.intervalProbability ?? 0).toFixed(4)),\n};"
            },
            {
              "id": "fastcalc-computecoord2d",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeCoord2D",
              "title": "Hình học giải tích phẳng Oxy (khoảng cách, trung điểm, vectơ)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính chính xác (dạng phân số & căn thức) khoảng cách 2 điểm, trung điểm, điểm chia đoạn theo tỉ số, phương trình đường thẳng, đường trung trực, trọng tâm, diện tích tam giác và tích vô hướng/góc 2 vectơ.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeCoord2D(input: Coord2DInput, options?: ComputeCoord2DOptions): Coord2DResult",
                "parameters": []
              },
              "exampleCode": "import { computeCoord2D } from 'fastcalc';\n\nconst seg = computeCoord2D({ A: [1, 2], B: [5, 8], C: [3, 1] });\nconst vec = computeCoord2D({ u: [2, 3], v: [-3, 2] });\nreturn {\n  distanceAB: seg.distance?.exact,\n  midpoint: [seg.midpoint?.x.exact, seg.midpoint?.y.exact],\n  centroid: [seg.centroid?.x.exact, seg.centroid?.y.exact],\n  triangleArea: seg.triangleArea?.exact,\n  isPerp: vec.isPerpendicular,\n};"
            },
            {
              "id": "fastcalc-computecrosssectionvolume",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeCrossSectionVolume",
              "title": "Thể tích vật thể có thiết diện S(x) vuông góc trục Ox",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính V = ∫ₐᵇ S(x) dx với S(x) cho trực tiếp hoặc dựng tự động từ cạnh/đường kính/bán kính cho thiết diện hình vuông, tam giác đều, nửa hình tròn và hình tròn.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeCrossSectionVolume(target: EvaluableTarget, options: ComputeCrossSectionVolumeOptions): CrossSectionVolumeResult",
                "parameters": []
              },
              "exampleCode": "import { computeCrossSectionVolume } from 'fastcalc';\n\nconst raw = computeCrossSectionVolume('4 - x^2', { range: [-2, 2] });\nconst squareSec = computeCrossSectionVolume('sqrt(1 - x^2)', { range: [-1, 1], shape: 'square' });\nconst triSec = computeCrossSectionVolume('2', { range: [0, 3], shape: 'equilateral-triangle' });\nreturn {\n  rawVolume: Number(raw.volume.toFixed(4)),\n  squareVolume: Number(squareSec.volume.toFixed(4)),\n  equilateralTriVolume: Number(triSec.volume.toFixed(4)),\n};"
            },
            {
              "id": "fastcalc-computecurveintersections",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeCurveIntersections",
              "title": "computeCurveIntersections (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeCurveIntersections } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeCurveIntersections } from 'fastcalc';\n\nconst f1 = createFunction('x^2', { id: 'parab' });\nconst f2 = createFunction('2*x + 3', { id: 'secant' });\nconst pts = computeCurveIntersections(f1, f2, { range: [-2, 4], samples: 200 });\nreturn { count: pts.length, points: pts };"
            },
            {
              "id": "fastcalc-computecurvepath",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeCurvePath",
              "title": "computeCurvePath (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeCurvePath } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeCurvePath } from 'fastcalc';\n\nconst wave = createFunction('cos(2*x)', { id: 'cosWave' });\nconst pts = computeCurvePath(wave, { range: [0, Math.PI], samples: 16 });\nreturn { pointCount: pts.length, first: pts[0], last: pts[pts.length - 1] };"
            },
            {
              "id": "fastcalc-computederivative",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeDerivative",
              "title": "Đạo hàm symbolic f'(x) & đạo hàm cấp cao f^(n)(x)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính đạo hàm symbolic (AST + rút gọn phân thức GCD) cho đa thức, phân thức, lượng giác, mũ/lôgarit, căn thức đến cấp 20 (hoặc sai phân số cho callback đến cấp 8), xuất expr, LaTeX, giá trị chính xác tại x₀ và FunctionEntity đạo hàm.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeDerivative(target: EvaluableTarget, options?: ComputeDerivativeOptions): DerivativeResult",
                "parameters": []
              },
              "exampleCode": "import { computeDerivative } from 'fastcalc';\n\nconst d1 = computeDerivative('(2*x + 1)/(x - 1)', { at: 3 });\nconst dSin = computeDerivative('sin(2*x)', { at: 0 });\nconst d5 = computeDerivative('x^5 - 2*x^3', { order: 3, at: 2 });\nreturn {\n  ratDerivExpr: d1.expr,\n  ratDerivAt3: d1.exactValue?.exact,\n  sinDerivExpr: dSin.expr,\n  sinDerivAt0: dSin.value,\n  order3At2: d5.exactValue?.exact,\n};"
            },
            {
              "id": "fastcalc-computedifferentiability",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeDifferentiability",
              "title": "computeDifferentiability (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeDifferentiability } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeDifferentiability } from 'fastcalc';\n\nconst cusp = createFunction('abs(x - 2)', { id: 'absCorner' });\nconst res = computeDifferentiability(cusp, { at: 2 });\nreturn {\n  differentiable: res.differentiable,\n  leftDerivative: res.leftDerivative,\n  rightDerivative: res.rightDerivative,\n};"
            },
            {
              "id": "fastcalc-computedifferential",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeDifferential",
              "title": "Vi phân dy = f'(x)dx & xấp xỉ tuyến tính L(x)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính công thức vi phân symbolic dy = f'(x)dx, giá trị vi phân tại (x₀, dx), phương trình xấp xỉ tuyến tính L(x) = f(x₀) + f'(x₀)(x - x₀), sai số xấp xỉ và giá trị phân số chính xác.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeDifferential(target: EvaluableTarget, options?: ComputeDifferentialOptions): DifferentialResult",
                "parameters": []
              },
              "exampleCode": "import { computeDifferential } from 'fastcalc';\n\nconst diff = computeDifferential('sqrt(x)', { at: 4, dx: 0.1 });\nreturn {\n  differentialExpr: diff.differentialExpr,\n  exactSlope: diff.exactSlope?.exact,\n  exactDy: diff.exactDifferential?.exact,\n  linearExpr: diff.linearExpr,\n  approxSqrt41: diff.linearApproximation,\n  actualSqrt41: diff.actualValue,\n  error: diff.approximationError,\n};"
            },
            {
              "id": "fastcalc-computefinitedifferences",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeFiniteDifferences",
              "title": "Bảng sai phân hữu hạn & đa thức Newton",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính bảng sai phân Δ^k u_i và suy ra đa thức nội suy Newton.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeFiniteDifferences(targetOrValues, options?): FiniteDifferencesResult",
                "parameters": []
              },
              "exampleCode": "import { computeFiniteDifferences } from 'fastcalc';\n\nconst res = computeFiniteDifferences([1, 4, 9, 16, 25], { startIndex: 1 });\nreturn { degree: res.polynomialDegree, u6: res.evaluate(6), u10: res.evaluate(10) };"
            },
            {
              "id": "fastcalc-computefourierseries",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeFourierSeries",
              "title": "Chuỗi Fourier hàm tuần hoàn",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính hệ số Fourier a_0, a_n, b_n và tổng riêng S_N(x) trên chu kì cho trước.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeFourierSeries(fn, options?): FourierSeriesResult",
                "parameters": []
              },
              "exampleCode": "import { computeFourierSeries } from 'fastcalc';\n\nconst res = computeFourierSeries((x) => x, { range: [-Math.PI, Math.PI], harmonics: 5 });\nreturn res.evaluate(1);"
            },
            {
              "id": "fastcalc-computeimplicitanalysis",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeImplicitAnalysis",
              "title": "Dựng đường đồng mức Marching Squares & tiếp tuyến đường cong ẩn F(x, y) = 0",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Trích xuất đường cong mức F(x, y) = c bằng thuật toán Marching Squares (khử điểm yên ngựa và nối chuỗi polyline), tính độ dài cung xấp xỉ, vector gradient (Fx, Fy), tiếp tuyến và pháp tuyến.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeImplicitAnalysis(target: ImplicitEntity | ((x: number, y: number) => number) | string, options?: ComputeImplicitAnalysisOptions): ImplicitAnalysisResult",
                "parameters": []
              },
              "exampleCode": "import { createImplicit, computeImplicitAnalysis } from 'fastcalc';\n\nconst curve = createImplicit('x^2 + y^2 - 25', { bounds: { x: [-6, 6], y: [-6, 6] } });\nconst info = computeImplicitAnalysis(curve, { resolution: 50, at: [3, 4] });\nreturn {\n  contours: info.contours.length,\n  arcLength: Number(info.totalArcLength.toFixed(4)),\n  gradientAt3_4: info.tangent?.gradient,\n  tangentLine: info.tangent?.tangentLine?.equation,\n  normalLine: info.tangent?.normalLine?.equation,\n};"
            },
            {
              "id": "fastcalc-computeinfiniteproduct",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeInfiniteProduct",
              "title": "Tích vô hạn & Tích riêng",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính tích riêng Π(1 + a_n), kiểm tra hội tụ qua chuỗi logarit và ước lượng giới hạn.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeInfiniteProduct(termFn, options?): InfiniteProductResult",
                "parameters": []
              },
              "exampleCode": "import { computeInfiniteProduct } from 'fastcalc';\n\nreturn computeInfiniteProduct((n) => -1 / (4 * n * n), { startIndex: 1, partialTerms: 200 });"
            },
            {
              "id": "fastcalc-computeinfiniteseries",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeInfiniteSeries",
              "title": "Chuỗi số vô hạn & Tiêu chuẩn hội tụ",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính tổng riêng, tăng tốc Aitken và kiểm tra các tiêu chuẩn hội tụ (d'Alembert, Cauchy, Raabe, Leibniz).",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeInfiniteSeries(termFn, options?): InfiniteSeriesResult",
                "parameters": []
              },
              "exampleCode": "import { computeInfiniteSeries } from 'fastcalc';\n\nreturn computeInfiniteSeries((n) => 1 / (n * n), { startIndex: 1, partialTerms: 200 });"
            },
            {
              "id": "fastcalc-computeintegral",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeIntegral",
              "title": "computeIntegral (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeIntegral } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeIntegral } from 'fastcalc';\n\nconst expBell = createFunction('exp(-x^2)', { id: 'gaussIntegrand' });\nconst res = computeIntegral(expBell, { range: [0, 1], steps: 100 });\nreturn { value: Number(res.value.toFixed(4)), steps: res.steps };"
            },
            {
              "id": "fastcalc-computeintervalcontinuity",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeIntervalContinuity",
              "title": "Xét tính liên tục trên khoảng (a, b) hoặc đoạn [a, b]",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Phân tích tập xác định symbolic, điểm gián đoạn trong (a, b) (lỗ hổng, tiệm cận tan/phân thức, hàm bậc thang floor, ghép nhánh piecewise) và giới hạn một phía tại hai đầu mút [a, b], xuất kèm các khoảng liên tục IntervalSetEntity.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeIntervalContinuity(target: ScalarTarget, options: ComputeIntervalContinuityOptions): IntervalContinuityResult",
                "parameters": []
              },
              "exampleCode": "import { computeIntervalContinuity } from 'fastcalc';\n\nconst hole = computeIntervalContinuity('(x^2 - 1)/(x - 1)', { range: [0, 2] });\nconst sqrtClosed = computeIntervalContinuity('sqrt(x)', { range: [0, 4] });\nconst stepFn = computeIntervalContinuity('floor(x)', { range: [0.2, 2.5] });\nreturn {\n  holeContinuous: hole.continuous,\n  holeAt: hole.discontinuities[0]?.at,\n  holeIntervals: hole.continuousIntervals.notation,\n  sqrtClosedContinuous: sqrtClosed.continuous,\n  floorJumps: stepFn.discontinuities.map((d) => d.at),\n};"
            },
            {
              "id": "fastcalc-computeintervalop",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeIntervalOp",
              "title": "Phép toán tập hợp trên các khoảng số thực",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Thực hiện phép hợp (union), giao (intersection), hiệu (difference), hiệu đối xứng và phần bù (complement) trên các tập khoảng số thực.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeIntervalOp(a: IntervalSetInput, op: IntervalOpKind, b?: IntervalSetInput): IntervalSetEntity",
                "parameters": []
              },
              "exampleCode": "import { createIntervalSet, computeIntervalOp } from 'fastcalc';\n\nconst a = createIntervalSet('[-2, 3)');\nconst b = createIntervalSet('(0, 5]');\nconst inter = computeIntervalOp(a, 'intersection', b);\nconst diff = computeIntervalOp(a, 'difference', b);\nreturn { intersection: inter.notation, difference: diff.notation };"
            },
            {
              "id": "fastcalc-computeinverse",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeInverse",
              "title": "Tìm hàm ngược f^-1(x) chính xác & kiểm tra đơn ánh 1-1",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Kiểm tra đơn điệu 1-1, suy ra công thức biểu thức symbolic f^-1(x), miền xác định/giá trị ngược, FunctionEntity mới và bộ đánh giá số chính xác.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeInverse(target: EvaluableTarget, options?: ComputeInverseOptions): InverseResult",
                "parameters": []
              },
              "exampleCode": "import { computeInverse } from 'fastcalc';\n\nconst inv = computeInverse('2*sqrt(x - 1) + 3');\nreturn {\n  isOneToOne: inv.isOneToOne,\n  inverseExpr: inv.inverseExpr,\n  inverseDomain: inv.inverseDomain?.notation,\n  atSeven: inv.evaluateInverse(7),\n};"
            },
            {
              "id": "fastcalc-computeiterativesequence",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeIterativeSequence",
              "title": "Dãy lặp u_{n+1} = f(u_n) & biểu đồ mạng nhện (Cobweb)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính quỹ đạo dãy lặp, đoạn cobweb, điểm bất động và kiểm tra ánh xạ co |f'(x*)| < 1.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeIterativeSequence(fnOrExpr, options: { u0, steps? }): IterativeSequenceResult",
                "parameters": []
              },
              "exampleCode": "import { computeIterativeSequence } from 'fastcalc';\n\nconst res = computeIterativeSequence('cos(x)', { u0: 0.5, steps: 20 });\nreturn { fixedPoint: res.fixedPoint, isContraction: res.isContraction, type: res.convergenceType };"
            },
            {
              "id": "fastcalc-computekinematics",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeKinematics",
              "title": "computeKinematics (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeKinematics } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createParametric, computeKinematics } from 'fastcalc';\n\nconst helix2d = createParametric('2*cos(t)', '2*sin(t)', { id: 'orbit', tRange: [0, 2 * Math.PI] });\nconst kin = computeKinematics(helix2d, { at: Math.PI / 4 });\nreturn { speed: Number(kin.speed.toFixed(4)), curvature: Number(kin.curvature.toFixed(4)) };"
            },
            {
              "id": "fastcalc-computelhopitalsteps",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeLhopitalSteps",
              "title": "Xuất từng bước biến đổi theo quy tắc L'Hôpital",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tự động lấy đạo hàm tử/mẫu theo từng bậc qua AST khi gặp 0/0 hoặc ∞/∞.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeLhopitalSteps(numExpr, denExpr, options?): LhopitalStepsResult",
                "parameters": []
              },
              "exampleCode": "import { computeLhopitalSteps } from 'fastcalc';\n\nreturn computeLhopitalSteps('sin(x)', 'x', { at: 0 });"
            },
            {
              "id": "fastcalc-computelinearfeasibleregion",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeLinearFeasibleRegion",
              "title": "Tìm miền nghiệm hệ bất phương trình bậc nhất 2 ẩn (đa giác/tia vô hạn)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Giải chính xác theo phân số hữu tỉ BigRat miền nghiệm của hệ BPT bậc nhất 2 ẩn: xuất các đỉnh theo thứ tự ngược chiều kim đồng hồ, các cạnh, tia vô hạn (unbounded), diện tích đa giác và hàm kiểm tra thuộc miền.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeLinearFeasibleRegion(constraints: readonly LinearConstraintInput[], options?: LinearFeasibleRegionOptions): LinearFeasibleRegionResult",
                "parameters": []
              },
              "exampleCode": "import { computeLinearFeasibleRegion } from 'fastcalc';\n\nconst region = computeLinearFeasibleRegion(['x + 2*y <= 8', '2*x + y <= 10', 'x >= 0', 'y >= 0']);\nreturn {\n  status: region.status,\n  vertices: region.vertices.map((v) => v.coords),\n  area: region.area?.exact,\n  containsInterior: region.contains(2, 2),\n  containsOutside: region.contains(5, 1),\n};"
            },
            {
              "id": "fastcalc-computelineparabola",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeLineParabola",
              "title": "Tương giao đường thẳng (d) & Parabol (P) và biện luận tham số m",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm tọa độ giao điểm, tiếp điểm chính xác giữa đường thẳng và Parabol; khi có tham số m tự động biện luận ĐK cắt tại 2 điểm, tiếp xúc, vô giao điểm và giải điều kiện Vi-ét theo tham số m.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeLineParabola(spec: LineParabolaInput, options?: LineParabolaOptions): LineParabolaResult",
                "parameters": []
              },
              "exampleCode": "import { computeLineParabola } from 'fastcalc';\n\nconst exact = computeLineParabola({ parabola: 'y = x^2', line: 'y = 2*x + 3' });\nconst param = computeLineParabola(\n  { parabola: 'y = x^2', line: 'y = 2*x + m' },\n  { vietaCondition: 'x1^2 + x2^2 = 10' },\n);\nreturn {\n  relation: exact.relation,\n  intersections: exact.intersections.map((p) => [p.x.exact, p.y.exact]),\n  twoIntersectionsM: param.parametricAnalysis?.twoIntersections.notation,\n  tangentM: param.parametricAnalysis?.tangentValues.map((v) => v.exact),\n  conditionM: param.parametricAnalysis?.conditionSatisfied,\n};"
            },
            {
              "id": "fastcalc-computeloanschedule",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeLoanSchedule",
              "title": "Lịch trả nợ vay (trả góp đều / gốc đều)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Lập bảng trả nợ chi tiết từng kỳ với dư nợ cuối kỳ bằng 0.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeLoanSchedule(options: LoanScheduleOptions): LoanScheduleResult",
                "parameters": []
              },
              "exampleCode": "import { computeLoanSchedule } from 'fastcalc';\n\nconst res = computeLoanSchedule({ principal: 12000, ratePerPeriod: 0.01, periods: 12 });\nreturn { firstPayment: res.firstPayment, totalInterest: res.totalInterest, rows: res.schedule.length };"
            },
            {
              "id": "fastcalc-computenormal",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeNormal",
              "title": "computeNormal (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeNormal } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeNormal } from 'fastcalc';\n\nconst curve = createFunction('x^2', { id: 'normParab' });\nconst norm = computeNormal(curve, { at: 1 });\nreturn { slope: Number(norm.slope.toFixed(3)), equation: norm.equation };"
            },
            {
              "id": "fastcalc-computeoptimum",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeOptimum",
              "title": "computeOptimum (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeOptimum } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeOptimum } from 'fastcalc';\n\nconst quartic = createFunction('x^4 - 4*x^2 + 1', { id: 'doubleWell' });\nconst opt = computeOptimum(quartic, { range: [-2.5, 2.5], samples: 200 });\nreturn { min: opt.min, max: opt.max, localMinCount: opt.localMinima.length };"
            },
            {
              "id": "fastcalc-computeparamcondition",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeParamCondition",
              "title": "computeParamCondition (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeParamCondition } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { computeParamCondition } from 'fastcalc';\n\nconst res = computeParamCondition('x^2 - m*x + 1', {\n  paramName: 'm',\n  paramRange: [-4, 4],\n  xRange: [-5, 5],\n  paramSteps: 16,\n  predicate: (rootsCount) => rootsCount === 2,\n});\nreturn { paramName: res.paramName, matchingCount: res.matchingValues.length, totalTested: res.totalTested };"
            },
            {
              "id": "fastcalc-computeparametricanalysis",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeParametricAnalysis",
              "title": "computeParametricAnalysis (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeParametricAnalysis } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createParametric, computeParametricAnalysis } from 'fastcalc';\n\nconst cycloid = createParametric('t - sin(t)', '1 - cos(t)', {\n  id: 'cycloid',\n  tRange: [0, 2 * Math.PI],\n});\nconst info = computeParametricAnalysis(cycloid, { steps: 120 });\nreturn { arcLength: Number(info.arcLength.toFixed(3)), endPoint: info.endPoint };"
            },
            {
              "id": "fastcalc-computeperiod",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computePeriod",
              "title": "Tìm chu kì tuần hoàn cơ bản T chính xác của hàm lượng giác",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Phân tích chu kì tuần hoàn từng thành phần (sin, cos, tan, cot, bậc chẵn, |·|), tính bội chung nhỏ nhất hữu tỉ chính xác theo π, khử giao thoa điều hòa về chu kì T nhỏ nhất và hỗ trợ dò số.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePeriod(target: EvaluableTarget, options?: ComputePeriodOptions): PeriodResult",
                "parameters": []
              },
              "exampleCode": "import { computePeriod } from 'fastcalc';\n\nconst sum = computePeriod('sin(2*x) + cos(3*x)');\nconst pow4 = computePeriod('sin(x)^4 + cos(x)^4');\nconst linear = computePeriod('x + sin(x)');\nreturn {\n  sumPeriodExact: sum.exact,\n  pow4PeriodExact: pow4.exact,\n  components: sum.componentPeriods.map((c) => c.exact),\n  linearPeriodic: linear.isPeriodic,\n};"
            },
            {
              "id": "fastcalc-computepolaranalysis",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computePolarAnalysis",
              "title": "Khảo sát đường cong tọa độ cực r = r(θ) (độ dài cung, diện tích quạt, tiếp tuyến)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính độ dài cung cực ∫√(r² + r'²) dθ, diện tích hình quạt ½∫r² dθ, góc qua cực, tính đối xứng, khung bao và phương trình tiếp tuyến ngang/đứng/tại θ₀.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePolarAnalysis(polar: PolarEntity, options?: ComputePolarAnalysisOptions): PolarAnalysisResult",
                "parameters": []
              },
              "exampleCode": "import { createPolar, computePolarAnalysis } from 'fastcalc';\n\nconst cardioid = createPolar('2*(1 + cos(theta))', { thetaRange: [0, 2 * Math.PI] });\nconst analysis = computePolarAnalysis(cardioid, { at: Math.PI / 3, steps: 300 });\nreturn {\n  arcLength: Number(analysis.arcLength.toFixed(6)),\n  sectorArea: Number(analysis.sectorArea.toFixed(6)),\n  symXAxis: analysis.symmetry.xAxis,\n  tangentAtPiOver3: analysis.tangent?.line.equation,\n  horizontalCount: analysis.horizontalTangents.length,\n  verticalCount: analysis.verticalTangents.length,\n};"
            },
            {
              "id": "fastcalc-computepolynomial",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computePolynomial",
              "title": "Phân tích đa thức: nghiệm hữu tỉ, Viète, đạo hàm & nguyên hàm",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm toàn bộ nghiệm hữu tỉ theo định lý nghiệm hữu tỉ và bội nghiệm, tách nhân tử tuyến tính, tính tổng/tích Viète, đạo hàm và nguyên hàm chính xác.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePolynomial(target: PolynomialInput, options?: ComputePolynomialOptions): PolynomialAnalysisResult",
                "parameters": []
              },
              "exampleCode": "import { createPolynomial, computePolynomial } from 'fastcalc';\n\nconst p = createPolynomial('2*x^3 - 7*x^2 + 7*x - 2');\nconst info = computePolynomial(p, { at: 3 });\nreturn {\n  roots: info.rationalRoots.join(', '),\n  derivative: info.derivative.expr,\n  sumOfRoots: info.vieta?.sumOfRoots,\n  atThree: info.valueAt?.exact,\n};"
            },
            {
              "id": "fastcalc-computepolynomialinterpolation",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computePolynomialInterpolation",
              "title": "Đa thức nội suy Lagrange/Newton & Chebyshev/Legendre",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Dựng đa thức nội suy qua tập điểm hoặc sinh đa thức trực giao Chebyshev T_n, U_n, Legendre P_n.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePolynomialInterpolation(spec): PolyInterpResult",
                "parameters": []
              },
              "exampleCode": "import { computePolynomialInterpolation } from 'fastcalc';\n\nconst p = computePolynomialInterpolation({ family: 'chebyshev-t', degree: 2 });\nreturn { expr: p.expr, coefficients: p.coefficients };"
            },
            {
              "id": "fastcalc-computepolynomialop",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computePolynomialOp",
              "title": "Phép toán đa thức: cộng, trừ, nhân, chia Euclid, UCLN & hợp",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Thực hiện phép cộng, trừ, nhân, chia lấy thương & dư (Euclidean division), tìm UCLN (monic GCD) và hợp hàm P(Q(x)) trên hệ số hữu tỉ chính xác.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePolynomialOp(a: PolynomialInput, op: PolynomialOpKind, b: PolynomialInput): PolynomialOpResult",
                "parameters": []
              },
              "exampleCode": "import { createPolynomial, computePolynomialOp } from 'fastcalc';\n\nconst a = createPolynomial('x^3 - 1');\nconst b = createPolynomial('x^2 - 1');\nconst div = computePolynomialOp(a, 'div', b);\nconst gcd = computePolynomialOp(a, 'gcd', b);\nreturn { quotient: div.quotient?.expr, remainder: div.remainder?.expr, gcd: gcd.result?.expr };"
            },
            {
              "id": "fastcalc-computeprogression",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeProgression",
              "title": "Tính toán & giải ngược Cấp số cộng, Cấp số nhân & CSN lùi vô hạn",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Giải bài toán thuận & ngược cho Cấp số cộng (u₁, d) và Cấp số nhân (u₁, q) từ các giả thiết số hạng/tổng bất kỳ với phân số/căn bậc hai chính xác, hỗ trợ đa nhánh nghiệm ±q và tổng CSN lùi vô hạn |q| < 1.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeProgression(spec: ProgressionSpec, options?: ProgressionOptions): ProgressionResult",
                "parameters": []
              },
              "exampleCode": "import { computeProgression } from 'fastcalc';\n\nconst apInv = computeProgression({ type: 'arithmetic', terms: [[3, 7], [7, 19]], n: 10 });\nconst gpInv = computeProgression({ type: 'geometric', terms: [[2, 6], [4, 54]], n: 5 });\nconst infGp = computeProgression({ type: 'geometric', u1: '3/2', q: '1/3' });\nreturn {\n  apU1: apInv.u1.exact,\n  apDiff: apInv.step.exact,\n  apSum10: apInv.sumAtN?.exact,\n  gpBranches: gpInv.branches.map((b) => ({ u1: b.u1.exact, q: b.step.exact, s5: b.sumAtN?.exact })),\n  infSum: infGp.infiniteSum?.exact,\n};"
            },
            {
              "id": "fastcalc-computequadraticsigncondition",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeQuadraticSignCondition",
              "title": "Xét dấu & định tham số m để tam thức bậc hai luôn giữ dấu trên R",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Giải chính xác điều kiện tham số m để a(m)x² + b(m)x + c(m) luôn dương/âm/không âm/không dương ∀x ∈ ℝ, tự động xét trường hợp suy biến a(m) = 0 và tính biệt thức thu gọn.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeQuadraticSignCondition(target: QuadraticSignTarget, options?: QuadraticSignConditionOptions): QuadraticSignConditionResult",
                "parameters": []
              },
              "exampleCode": "import { computeQuadraticSignCondition } from 'fastcalc';\n\nconst paramSign = computeQuadraticSignCondition('(m - 1)*x^2 + 2*(m - 1)*x + 3 > 0');\nconst nonParam = computeQuadraticSignCondition('x^2 + x + 1 > 0');\nreturn {\n  discriminant: paramSign.discriminantExpr,\n  quadraticBranch: paramSign.quadraticCase.notation,\n  solution: paramSign.notation,\n  degenerateM1Holds: paramSign.degenerateCases[0]?.holdsForAllReal,\n  nonParamSatisfied: nonParam.satisfied,\n};"
            },
            {
              "id": "fastcalc-computerange",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeRange",
              "title": "Tìm tập giá trị chính xác của hàm số (computeRange)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính tập giá trị trên TXĐ tự nhiên hoặc miền ràng buộc cho hàm bậc nhất, bậc hai, phân thức bậc 1/1 & 2/2, căn thức, trị tuyệt đối, mũ/lôgarit, a·sin+b·cos, piecewise và hàm tổng quát.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeRange(target: EvaluableTarget, options?: ComputeRangeOptions): RangeResult",
                "parameters": []
              },
              "exampleCode": "import { computeRange } from 'fastcalc';\n\nconst rat = computeRange('(x^2 + x + 1)/(x^2 + 1)');\nconst trig = computeRange('3*sin(2*x) - 4*cos(2*x) + 1');\nreturn {\n  ratRange: rat.notation,\n  ratMin: rat.min?.exact,\n  ratMax: rat.max?.exact,\n  trigRange: trig.notation,\n  method: trig.method,\n};"
            },
            {
              "id": "fastcalc-computeriemann",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeRiemann",
              "title": "Tính tổng Riemann & sai số tích phân",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính tổng Riemann (trái, phải, giữa, hình thang) trên [a, b] kèm tích phân chuẩn và sai số.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeRiemann(target: EvaluableTarget, options: { range, steps?, method? }): RiemannResult",
                "parameters": []
              },
              "exampleCode": "import { computeRiemann } from 'fastcalc';\n\nconst res = computeRiemann('x^2', { range: [0, 2], steps: 4, method: 'midpoint' });\nreturn {\n  midpoint: res.midpoint,\n  left: res.left,\n  right: res.right,\n  trapezoid: res.trapezoid,\n  exactIntegral: res.exactIntegral,\n  error: res.error,\n};"
            },
            {
              "id": "fastcalc-computeriemannlimit",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeRiemannLimit",
              "title": "Giới hạn tổng Riemann lim (1/n) Σ f(k/n)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Quy đổi và tính chính xác giới hạn tổng Riemann về tích phân xác định ∫_a^b f(x) dx.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeRiemannLimit(fExprOrFn, options?): RiemannLimitResult",
                "parameters": []
              },
              "exampleCode": "import { computeRiemannLimit } from 'fastcalc';\n\nreturn computeRiemannLimit('x^2', { range: [0, 1] });"
            },
            {
              "id": "fastcalc-computesavingsplan",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSavingsPlan",
              "title": "Gửi tiết kiệm định kỳ (đầu/cuối kỳ)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính số dư cuối kỳ hoặc giải ngược mức gửi/số kỳ cần thiết.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSavingsPlan(options: SavingsPlanOptions): SavingsPlanResult",
                "parameters": []
              },
              "exampleCode": "import { computeSavingsPlan } from 'fastcalc';\n\nreturn computeSavingsPlan({ deposit: 100, ratePerPeriod: 0.01, periods: 12 });"
            },
            {
              "id": "fastcalc-computesequenceanalysis",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSequenceAnalysis",
              "title": "Khảo sát dãy số: tăng/giảm, bị chặn, sai phân & nhận diện CSC/CSN",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Khảo sát toàn diện tính đơn điệu (tăng ngặt, giảm ngặt, không đổi, đan dấu) & tính bị chặn (trên/dưới) kèm chứng minh giải tích cho dãy hữu tỉ/CSC/CSN, bảng sai phân, tỉ số liên tiếp và gợi ý hội tụ.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSequenceAnalysis(target: SequenceTarget, options?: SequenceAnalysisOptions): SequenceAnalysisResult",
                "parameters": []
              },
              "exampleCode": "import { computeSequenceAnalysis } from 'fastcalc';\n\nconst rational = computeSequenceAnalysis('(2*n + 1)/(n + 1)');\nconst ap = computeSequenceAnalysis('3*n - 2');\nreturn {\n  rationalMono: rational.monotonicity,\n  rationalProof: rational.monotonicityProof,\n  rationalBounds: [rational.lowerBound?.exact, rational.upperBound?.exact],\n  rationalBounded: rational.isBounded,\n  apDetected: ap.isArithmetic,\n  apDiff: ap.arithmeticDiff?.exact,\n};"
            },
            {
              "id": "fastcalc-computesequenceasymptotic",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSequenceAsymptotic",
              "title": "Xác định bậc tăng & tiệm cận dãy số u_n ~ c·n^α",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Ước lượng bậc lũy thừa α, hệ số c và phân loại tốc độ tăng trưởng của dãy số.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSequenceAsymptotic(target, options?): SequenceAsymptoticResult",
                "parameters": []
              },
              "exampleCode": "import { computeSequenceAsymptotic } from 'fastcalc';\n\nreturn computeSequenceAsymptotic('(3*n^2 + 5*n)/(n + 1)');"
            },
            {
              "id": "fastcalc-computesequencelimit",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSequenceLimit",
              "title": "Tính giới hạn dãy số lim(n→∞) uₙ theo ngữ nghĩa rời rạc n ∈ ℕ",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Giải chính xác giới hạn dãy phân thức hữu tỉ, hiệu căn thức liên hợp, tỉ số hàm mũ chủ đạo, dạng Euler (1 + a/n)^(bn), CSC/CSN, dãy đan dấu (-1)ⁿ / sin(kπn), hệ thức truy hồi và định lí kẹp.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSequenceLimit(target: SequenceTarget, options?: ComputeSequenceLimitOptions): SequenceLimitResult",
                "parameters": []
              },
              "exampleCode": "import { computeSequenceLimit, createSequence } from 'fastcalc';\n\nconst rat = computeSequenceLimit('(2*n^2 + 3*n - 1)/(5*n^2 + 4)');\nconst rad = computeSequenceLimit('sqrt(n^2 + 3*n) - n');\nconst exp = computeSequenceLimit('(3^n + 2*4^n)/(4^(n + 1) - 5*2^n)');\nconst euler = computeSequenceLimit('(1 + 2/n)^(3*n)');\nconst rec = createSequence({ recurrence: '0.5*u + 3', initial: [0] });\nconst osc = computeSequenceLimit('(-1)^n');\nreturn {\n  ratExact: rat.exactValue?.exact,\n  radValue: rad.value,\n  expExact: exp.exactValue?.exact,\n  eulerApprox: Number(euler.value?.toFixed(4)),\n  recLimit: computeSequenceLimit(rec).value,\n  oscStatus: osc.status,\n};"
            },
            {
              "id": "fastcalc-computesequencesum",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSequenceSum",
              "title": "Tổng hữu hạn đóng (Faulhaber, CSC×CSN, telescoping)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính tổng chính xác BigRat theo công thức đóng Faulhaber, CSC×CSN và sai phân rút gọn.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSequenceSum(spec: SequenceSumSpec): SequenceSumResult",
                "parameters": []
              },
              "exampleCode": "import { computeSequenceSum } from 'fastcalc';\n\nconst f2 = computeSequenceSum({ kind: 'faulhaber', power: 2, n: 10 });\nconst agp = computeSequenceSum({ kind: 'agp', u1: 1, d: 1, q: 2, n: 3 });\nreturn { sumSquares: f2.exact, agp: agp.exact };"
            },
            {
              "id": "fastcalc-computesimpleinterest",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSimpleInterest",
              "title": "Tính lãi đơn & giải ngược P, r, t",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính lãi đơn A = P(1 + rt) và giải ngược biến còn thiếu.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSimpleInterest(options: SimpleInterestOptions): SimpleInterestResult",
                "parameters": []
              },
              "exampleCode": "import { computeSimpleInterest } from 'fastcalc';\n\nreturn computeSimpleInterest({ principal: 1000, rate: 0.05, time: 3 });"
            },
            {
              "id": "fastcalc-computesolid",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSolid",
              "title": "Thể tích khối tròn xoay (1 đường cong hoặc giữa 2 đường cong)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính thể tích khối tròn xoay sinh bởi hình phẳng giới hạn bởi y = f(x) (và tùy chọn đường cong thứ hai y = g(x) theo phương pháp vòng đệm/vỏ trụ) khi quay quanh trục Ox hoặc Oy.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSolid(fn: EvaluableTarget, options: { range: [number, number]; axis?: \"x\" | \"y\"; second?: EvaluableTarget; steps?: number }): SolidResult",
                "parameters": []
              },
              "exampleCode": "import { computeSolid } from 'fastcalc';\n\nconst cone = computeSolid('0.5*x', { range: [0, 4], axis: 'x' });\nconst washer = computeSolid('x', { second: 'x^2', range: [0, 1], axis: 'x' });\nconst shell = computeSolid('x', { second: 'x^2', range: [0, 1], axis: 'y' });\nreturn {\n  coneVolume: Number(cone.volume.toFixed(4)),\n  washerOx: Number(washer.volume.toFixed(4)),\n  shellOy: Number(shell.volume.toFixed(4)),\n};"
            },
            {
              "id": "fastcalc-computesolutionsat",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSolutionsAt",
              "title": "computeSolutionsAt (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSolutionsAt } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSolutionsAt } from 'fastcalc';\n\nconst trig = createFunction('sin(x)', { id: 'trigWave' });\nconst roots = computeSolutionsAt(trig, { range: [0, 7], y: 0.5, samples: 200 });\nreturn { solutionCount: roots.length, firstRoot: roots[0] };"
            },
            {
              "id": "fastcalc-computespecialpoints",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSpecialPoints",
              "title": "computeSpecialPoints (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSpecialPoints } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSpecialPoints } from 'fastcalc';\n\nconst poly = createFunction('x^3 - 3*x', { id: 'specCubic' });\nconst pts = computeSpecialPoints(poly, { range: [-2.5, 2.5] });\nreturn {\n  xIntercepts: pts.xIntercepts.length,\n  yIntercept: pts.yIntercept,\n  extrema: pts.extrema.length,\n};"
            },
            {
              "id": "fastcalc-computestolzlimit",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeStolzLimit",
              "title": "Giới hạn dãy qua định lí Stolz–Cesaro",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính lim (a_n / b_n) dựa trên tỉ số sai phân (a_{n+1} - a_n) / (b_{n+1} - b_n).",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeStolzLimit(aSeqOrFn, bSeqOrFn, options?): StolzLimitResult",
                "parameters": []
              },
              "exampleCode": "import { computeStolzLimit } from 'fastcalc';\n\nreturn computeStolzLimit((n) => n * n, (n) => n * (n + 1));"
            },
            {
              "id": "fastcalc-computesturmrootscount",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSturmRootsCount",
              "title": "Đếm chính xác số nghiệm thực phân biệt bằng định lí Sturm",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Dựng chuỗi Sturm chính xác BigRat và đếm số nghiệm phân biệt trên (a, b].",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSturmRootsCount(coeffsAscending, range): SturmRootsResult",
                "parameters": []
              },
              "exampleCode": "import { computeSturmRootsCount } from 'fastcalc';\n\nreturn computeSturmRootsCount([-2, 5, -4, 1], [0, 3]);"
            },
            {
              "id": "fastcalc-computesurfacearea",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSurfaceArea",
              "title": "computeSurfaceArea (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSurfaceArea } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSurfaceArea } from 'fastcalc';\n\nconst frustum = createFunction('x + 1', { id: 'frustumLine' });\nconst res = computeSurfaceArea(frustum, { range: [0, 2], steps: 100 });\nreturn { surfaceArea: Number(res.surfaceArea.toFixed(3)), range: res.range };"
            },
            {
              "id": "fastcalc-computetangents",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeTangents",
              "title": "computeTangents (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeTangents } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeTangents } from 'fastcalc';\n\nconst expFn = createFunction('exp(x)', { id: 'expCurve' });\nconst tan = computeTangents(expFn, { at: 0 });\nreturn { slope: Number(tan.slope.toFixed(3)), equation: tan.equation };"
            },
            {
              "id": "fastcalc-computetaylor",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeTaylor",
              "title": "computeTaylor (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeTaylor } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeTaylor } from 'fastcalc';\n\nconst cosFn = createFunction('cos(x)', { id: 'cosTaylor' });\nconst taylor = computeTaylor(cosFn, { at: 0, degree: 4 });\nreturn { degree: taylor.degree, coeffs: taylor.coefficients.map((c) => Number(c.toFixed(3))) };"
            },
            {
              "id": "fastcalc-computetaylorremainder",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeTaylorRemainder",
              "title": "Khai triển Taylor symbolic & đánh giá phần dư Lagrange/tích phân",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Xuất đa thức Taylor P_n(x), sai số thực, cận trên phần dư Lagrange và phần dư tích phân.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTaylorRemainder(target, options): TaylorRemainderResult",
                "parameters": []
              },
              "exampleCode": "import { computeTaylorRemainder } from 'fastcalc';\n\nreturn computeTaylorRemainder('exp(x)', { at: 0, x: 0.5, degree: 3 });"
            },
            {
              "id": "fastcalc-computevariationtable",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeVariationTable",
              "title": "Lập Bảng biến thiên đầy đủ trên R hoặc đoạn [a, b] (kể cả ±∞ & cột tiệm cận ||)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Phân tích tập xác định, điểm tới hạn symbolic, khoảng đơn điệu, cực trị, giới hạn tại ±∞ và cột gián đoạn tiệm cận đứng (doubleBar || kèm giới hạn trái/phải) trên toàn trục thực hoặc đoạn [a, b].",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeVariationTable(target: EvaluableTarget, options?: ComputeVariationTableOptions): VariationTableResult",
                "parameters": []
              },
              "exampleCode": "import { computeVariationTable } from 'fastcalc';\n\nconst cubic = computeVariationTable('x^3 - 3*x + 1');\nconst homo = computeVariationTable('(2*x + 1)/(x - 1)');\nreturn {\n  cubicPoints: cubic.points.map((p) => ({ x: p.x, y: p.y, kind: p.kind })),\n  cubicTrends: cubic.intervals.map((iv) => iv.trend),\n  homoPole: homo.points[1],\n  homoSigns: homo.intervals.map((iv) => iv.derivativeSign),\n};"
            },
            {
              "id": "fastcalc-convertangle",
              "groupId": "fastcalc-compute-algorithms",
              "name": "convertAngle",
              "title": "Đổi đơn vị góc (Radian ↔ Độ ↔ Grad), DMS, góc phần tư & giá trị lượng giác",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Chuyển đổi chính xác giữa Radian (dạng bội số π), Độ (kèm độ–phút–giây DMS) và Grad; chuẩn hóa góc về [0, 2π), xác định cung phần tư và giá trị lượng giác sin/cos/tan/cot đặc biệt.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertAngle(input: NumberInput | string, options?: ConvertAngleOptions): ConvertAngleResult",
                "parameters": []
              },
              "exampleCode": "import { convertAngle } from 'fastcalc';\n\nconst rad = convertAngle('135°');\nconst deg = convertAngle('3*pi/4', { to: 'deg' });\nreturn {\n  radExact: rad.exact,\n  degExact: deg.exact,\n  quadrant: rad.quadrant,\n  sin135: rad.trigValues.sin.exact,\n  cos135: rad.trigValues.cos.exact,\n  dms: rad.dms.formatted,\n};"
            },
            {
              "id": "fastcalc-convertrepeatingdecimal",
              "groupId": "fastcalc-compute-algorithms",
              "name": "convertRepeatingDecimal",
              "title": "Đổi số thập phân vô hạn tuần hoàn sang phân số",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Quy đổi chính xác chuỗi như \"0.(36)\" sang phân số tối giản BigRat.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertRepeatingDecimal(input: string): RepeatingDecimalResult",
                "parameters": []
              },
              "exampleCode": "import { convertRepeatingDecimal } from 'fastcalc';\n\nconst r = convertRepeatingDecimal('0.(36)');\nreturn { exact: r.exact, latex: r.latex, value: r.value };"
            },
            {
              "id": "fastcalc-deriveantiderivative",
              "groupId": "fastcalc-compute-algorithms",
              "name": "deriveAntiderivative",
              "title": "Sinh thực thể hàm nguyên hàm FunctionEntity F(x)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tạo thực thể FunctionEntity bất biến biểu diễn nguyên hàm F(x) thỏa mãn hằng số C hoặc điều kiện đầu F(x₀)=y₀ (tự fallback sang tích lũy Simpson khi hàm không có nguyên hàm sơ cấp).",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "deriveAntiderivative(target: EvaluableTarget, options?: DeriveAntiderivativeOptions): FunctionEntity",
                "parameters": []
              },
              "exampleCode": "import { deriveAntiderivative } from 'fastcalc';\n\nconst F = deriveAntiderivative('cos(x)', { at: [0, 2] });\nconst G = deriveAntiderivative('exp(-x^2)', { at: { x: 0, y: 0 }, steps: 200 });\nreturn {\n  expr: F.expr,\n  fAtPiOver2: F.evaluate(Math.PI / 2),\n  gaussianAt1: Number(G.evaluate(1).toFixed(5)),\n};"
            },
            {
              "id": "fastcalc-derivederivative",
              "groupId": "fastcalc-compute-algorithms",
              "name": "deriveDerivative",
              "title": "Sinh thực thể hàm đạo hàm FunctionEntity f^(n)(x)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tạo thực thể FunctionEntity bất biến biểu diễn đạo hàm cấp n của hàm số/biểu thức (giữ công thức symbolic khi có AST) và đăng ký tùy chọn vào FastCalcContext.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "deriveDerivative(target: EvaluableTarget, options?: DeriveDerivativeOptions): FunctionEntity",
                "parameters": []
              },
              "exampleCode": "import { deriveDerivative, computeSolutionsAt } from 'fastcalc';\n\nconst fPrime = deriveDerivative('x^3 - 3*x + 1');\nreturn {\n  derivativeExpr: fPrime.expr,\n  atTwo: fPrime.evaluate(2),\n  criticalPoints: computeSolutionsAt(fPrime, { range: [-3, 3] }),\n};"
            },
            {
              "id": "fastcalc-evaluateast",
              "groupId": "fastcalc-compute-algorithms",
              "name": "evaluateAst",
              "title": "evaluateAst (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { evaluateAst } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { parseExpression, evaluateAst } from 'fastcalc';\n\nconst ast = parseExpression('a*x^2 + b*x + c');\nconst value = evaluateAst(ast, { a: 2, b: -3, c: 4, x: 5 });\nreturn { value, expected: 39 };"
            },
            {
              "id": "fastcalc-evaluateexact",
              "groupId": "fastcalc-compute-algorithms",
              "name": "evaluateExact",
              "title": "Tính giá trị biểu thức số học chính xác",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Đánh giá biểu thức số học theo phân số hữu tỉ BigRat chính xác (rút gọn lũy thừa hữu tỉ, căn bậc n chính xác) và chuyển dự phòng số thực khi gặp hằng số/hàm siêu việt.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "evaluateExact(expr: string): ExactEvalResult",
                "parameters": []
              },
              "exampleCode": "import { evaluateExact } from 'fastcalc';\n\nconst res = evaluateExact('1/3 + 1/6 + (9/4)^(1/2) + cbrt(-8)');\nreturn { isExact: res.isExact, exact: res.exact, value: res.value };"
            },
            {
              "id": "fastcalc-expandexpression",
              "groupId": "fastcalc-compute-algorithms",
              "name": "expandExpression",
              "title": "Khai triển biểu thức đa thức nhiều biến",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Khai triển tích, lũy thừa nguyên không âm và tổ hợp tuyến tính của biểu thức nhiều biến, sau đó thu gọn về dạng chuẩn.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "expandExpression(expr: string): SimplifiedExpressionResult",
                "parameters": []
              },
              "exampleCode": "import { expandExpression } from 'fastcalc';\n\nconst e = expandExpression('(x + y)^2 - (x - y)^2');\nreturn { expr: e.expr, latex: e.latex, variables: e.variables };"
            },
            {
              "id": "fastcalc-extractvariables",
              "groupId": "fastcalc-compute-algorithms",
              "name": "extractVariables",
              "title": "extractVariables (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { extractVariables } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { parseExpression, extractVariables } from 'fastcalc';\n\nconst ast = parseExpression('m*x + n*sin(t)');\nconst vars = extractVariables(ast);\nreturn { variables: [...vars] };"
            },
            {
              "id": "fastcalc-findsequenceindex",
              "groupId": "fastcalc-compute-algorithms",
              "name": "findSequenceIndex",
              "title": "Tìm chỉ số n nhỏ nhất thỏa điều kiện dãy số",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Giải ngược tìm chỉ số n nhỏ nhất thỏa bất đẳng thức trên u_n hoặc S_n.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "findSequenceIndex(seq: SequenceEntity, options: FindSequenceIndexOptions): number | null",
                "parameters": []
              },
              "exampleCode": "import { createSequence, findSequenceIndex } from 'fastcalc';\n\nconst seq = createSequence('2*n');\nreturn { firstIndexAbove15: findSequenceIndex(seq, { op: '>', value: 15 }) };"
            },
            {
              "id": "fastcalc-formatlatex",
              "groupId": "fastcalc-compute-algorithms",
              "name": "formatLatex",
              "title": "Chuyển biểu thức toán học sang chuỗi LaTeX",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biến đổi chuỗi biểu thức fastcalc (phân thức, căn thức, lũy thừa, hằng số pi/e, hàm lượng giác/log) sang cú pháp LaTeX chuẩn.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "formatLatex(expr: string): string",
                "parameters": []
              },
              "exampleCode": "import { formatLatex } from 'fastcalc';\n\nreturn {\n  rationalExpr: formatLatex('(x^2 + 1)/sqrt(x)'),\n  trigExpr: formatLatex('2*sin(x) + cos(pi*x)'),\n};"
            },
            {
              "id": "fastcalc-max-ast-depth",
              "groupId": "fastcalc-compute-algorithms",
              "name": "MAX_AST_DEPTH",
              "title": "MAX_AST_DEPTH (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MAX_AST_DEPTH } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { MAX_AST_DEPTH, parseExpression } from 'fastcalc';\n\nconst ast = parseExpression('sin(x^2 + 1)');\nreturn { maxDepth: MAX_AST_DEPTH, rootKind: ast.kind };"
            },
            {
              "id": "fastcalc-max-expression-length",
              "groupId": "fastcalc-compute-algorithms",
              "name": "MAX_EXPRESSION_LENGTH",
              "title": "MAX_EXPRESSION_LENGTH (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MAX_EXPRESSION_LENGTH } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { MAX_EXPRESSION_LENGTH, parseExpression } from 'fastcalc';\n\nconst expr = 'x^3 - 2*x + 5';\nconst ast = parseExpression(expr);\nreturn { maxLen: MAX_EXPRESSION_LENGTH, exprLen: expr.length, parsedKind: ast.kind };"
            },
            {
              "id": "fastcalc-simplifyexpression",
              "groupId": "fastcalc-compute-algorithms",
              "name": "simplifyExpression",
              "title": "Rút gọn biểu thức đại số & lượng giác cơ bản",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Thu gọn hằng số hữu tỉ, khử phần tử đơn vị/không, gộp các số hạng đồng dạng (kể cả số hạng chứa sin, cos, hàm) và trả về biểu thức + LaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "simplifyExpression(expr: string): SimplifiedExpressionResult",
                "parameters": []
              },
              "exampleCode": "import { simplifyExpression } from 'fastcalc';\n\nconst s = simplifyExpression('1/3*x + 1/6*x + 2*sin(x) + 3*sin(x) - 0*y');\nreturn { expr: s.expr, latex: s.latex, variables: s.variables };"
            },
            {
              "id": "fastcalc-simplifyradical",
              "groupId": "fastcalc-compute-algorithms",
              "name": "simplifyRadical",
              "title": "Rút gọn căn thức bậc n chính xác",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Đưa thừa số ra ngoài dấu căn và trục căn thức ở mẫu cho căn bậc hai hoặc căn bậc n, trả về dạng chính xác và chuỗi LaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "simplifyRadical(radicand: NumberInput, options?: SimplifyRadicalOptions): RadicalResult",
                "parameters": []
              },
              "exampleCode": "import { simplifyRadical } from 'fastcalc';\n\nconst r2 = simplifyRadical(72);\nconst rFrac = simplifyRadical('1/2');\nconst r3 = simplifyRadical(-54, { index: 3 });\nreturn { sqrt72: r2.exact, half: rFrac.latex, cbrtNeg54: r3.exact };"
            },
            {
              "id": "fastcalc-solveequation",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveEquation",
              "title": "Giải phương trình THCS–THPT chính xác",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Giải chính xác phương trình bậc nhất, bậc hai (kèm Δ & Vi-ét), trùng phương, tích, chứa ẩn ở mẫu (tìm ĐKXĐ & loại nghiệm ngoại lai), chứa dấu GTTĐ và phương trình vô tỉ.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveEquation(target: string | PolynomialEntity | QuadraticSpec, options?: SolveEquationOptions): EquationSolveResult",
                "parameters": []
              },
              "exampleCode": "import { solveEquation } from 'fastcalc';\n\nconst quad = solveEquation('x^2 - 2*x - 1 = 0');\nconst rad = solveEquation('sqrt(x + 2) = x');\nconst rat = solveEquation('1/(x - 1) + 2/(x + 1) = 3/(x^2 - 1)');\nreturn {\n  quadRoots: quad.solutions.map((s) => s.exact),\n  vietaSum: quad.vieta?.sumOfRoots.exact,\n  radValid: rad.solutions.map((s) => s.exact),\n  radExtraneous: rad.extraneousRoots.map((s) => s.exact),\n  ratValid: rat.solutions.map((s) => s.exact),\n};"
            },
            {
              "id": "fastcalc-solveexplogequation",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveExpLogEquation",
              "title": "Giải phương trình Mũ & Lôgarit lớp 11–12 chính xác",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm ĐKXĐ, phân loại phương pháp giải (cùng cơ số, đặt ẩn phụ, đẳng cấp, liên hợp, lôgarit hóa, đổi cơ số logBase(a, x), tính đơn điệu) và xuất nghiệm chính xác kèm loại nghiệm ngoại lai.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveExpLogEquation(target: string, options?: ExpLogEquationOptions): ExpLogEquationResult",
                "parameters": []
              },
              "exampleCode": "import { solveExpLogEquation } from 'fastcalc';\n\nconst subst = solveExpLogEquation('4^x - 5*2^x + 4 = 0');\nconst changeBase = solveExpLogEquation('logBase(2, x) + logBase(4, x) = 3');\nconst conjugate = solveExpLogEquation('(2 + sqrt(3))^x + (2 - sqrt(3))^x = 4');\nreturn {\n  substType: subst.equationType,\n  substRoots: subst.solutions.map((s) => s.exact),\n  changeBaseRoots: changeBase.solutions.map((s) => s.exact),\n  conjugateRoots: conjugate.solutions.map((s) => s.exact),\n};"
            },
            {
              "id": "fastcalc-solveexploginequality",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveExpLogInequality",
              "title": "Giải bất phương trình & hệ BPT Mũ – Lôgarit",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm ĐKXĐ (kể cả cơ số chứa ẩn trong logBase(a(x), u(x))), xét chiều đơn điệu (a > 1 và 0 < a < 1), lập bảng xét dấu và xuất tập nghiệm khoảng/hợp khoảng chuẩn.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveExpLogInequality(input: string | readonly string[], options?: ExpLogInequalityOptions): ExpLogInequalityResult",
                "parameters": []
              },
              "exampleCode": "import { solveExpLogInequality } from 'fastcalc';\n\nconst decLog = solveExpLogInequality('logBase(0.5, x - 1) >= -2');\nconst expQuad = solveExpLogInequality('4^x - 5*2^x + 4 < 0');\nconst varBase = solveExpLogInequality('logBase(x, 2) > 1');\nreturn {\n  decLogDomain: decLog.domain.notation,\n  decLogNotation: decLog.notation,\n  expQuadNotation: expQuad.notation,\n  varBaseNotation: varBase.notation,\n};"
            },
            {
              "id": "fastcalc-solveinequality",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveInequality",
              "title": "Giải bất phương trình & hệ bất phương trình 1 ẩn",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm ĐKXĐ, lập bảng xét dấu và xuất tập nghiệm chuẩn dạng khoảng/hợp khoảng cho BPT bậc nhất, bậc hai, tích/thương, GTTĐ, vô tỉ, BPT kép và hệ BPT.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveInequality(input: string | readonly string[], options?: SolveInequalityOptions): InequalitySolveResult",
                "parameters": []
              },
              "exampleCode": "import { solveInequality } from 'fastcalc';\n\nconst ratIneq = solveInequality('(x + 1)/(x - 2) >= 0');\nconst sysIneq = solveInequality(['2*x - 1 > 0', 'x^2 - 9 <= 0']);\nconst radIneq = solveInequality('sqrt(x + 2) >= x');\nreturn {\n  rationalNotation: ratIneq.notation,\n  systemNotation: sysIneq.notation,\n  radicalNotation: radIneq.notation,\n  hasTwoInRad: radIneq.contains(2),\n};"
            },
            {
              "id": "fastcalc-solveintegralequation",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveIntegralEquation",
              "title": "Giải bài toán hàm ẩn tích phân & phương trình vi phân Lớp 12",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Khôi phục f(x) symbolic hoặc RK4 từ bài toán giá trị ban đầu (IVP), phương trình vi phân tuyến tính cấp 1 (nhân tử tích phân / quy tắc nhân), tách biến, phương trình Fredholm chứa tham số tích phân, Volterra đạo hàm cận biến và phương trình hàm đối xứng.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveIntegralEquation(specOrEquation: string | SolveIntegralEquationSpec, options?: SolveIntegralEquationOptions): IntegralEquationResult",
                "parameters": []
              },
              "exampleCode": "import { solveIntegralEquation } from 'fastcalc';\n\nconst linear = solveIntegralEquation(\"x*f'(x) + f(x) = 3*x^2\", { at: [1, 2], evaluateAt: 2 });\nconst fredholm = solveIntegralEquation('f(x) = x + integral(t*f(t), t, 0, 1)', { evaluateAt: 3, integralRange: [0, 3] });\nconst volterra = solveIntegralEquation('integral(f(t), t, 0, x) = x^3 + 2*x', { evaluateAt: 2 });\nconst sym = solveIntegralEquation('f(x) + 2*f(-x) = 3*x^2 + x', { evaluateAt: 3 });\nreturn {\n  linearExpr: linear.expr,\n  linearAt2: linear.evaluatedAt,\n  fredholmConst: fredholm.constantValue,\n  fredholmIntegral: fredholm.integralValue,\n  volterraExpr: volterra.expr,\n  symExpr: sym.expr,\n};"
            },
            {
              "id": "fastcalc-solvelinearfractionalsequence",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveLinearFractionalSequence",
              "title": "Giải dãy phân tuyến tính u_{n+1} = (a u_n + b)/(c u_n + d)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Giải phương trình đặc trưng, tìm công thức đóng và giới hạn dãy phân tuyến tính.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveLinearFractionalSequence(spec, options?): LinearFractionalSeqResult",
                "parameters": []
              },
              "exampleCode": "import { solveLinearFractionalSequence } from 'fastcalc';\n\nreturn solveLinearFractionalSequence({ a: 1, b: 2, c: 1, d: 1, u0: 1 }, { count: 6 });"
            },
            {
              "id": "fastcalc-solvelinearprogram2d",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveLinearProgram2D",
              "title": "Giải bài toán quy hoạch tuyến tính 2 ẩn (tối ưu F = ax + by + c)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm giá trị lớn nhất / nhỏ nhất chính xác của hàm mục tiêu tuyến tính F = ax + by + c trên miền nghiệm BPT 2 ẩn, liệt kê mọi đỉnh tối ưu, phát hiện vô số nghiệm trên cạnh và trạng thái không bị chặn.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveLinearProgram2D(spec: LinearProgram2DSpec, options?: LinearProgram2DOptions): LinearProgram2DResult",
                "parameters": []
              },
              "exampleCode": "import { solveLinearProgram2D } from 'fastcalc';\n\nconst lp = solveLinearProgram2D({\n  objective: 'F = 3*x + 2*y',\n  constraints: ['x + 2*y <= 8', '2*x + y <= 10', 'x >= 0', 'y >= 0'],\n});\nreturn {\n  status: lp.status,\n  maxValue: lp.max?.value.exact,\n  maxAt: lp.max?.optimalVertices.map((v) => v.coords),\n  minValue: lp.min?.value.exact,\n  vertexCount: lp.vertexEvaluations.length,\n};"
            },
            {
              "id": "fastcalc-solveode",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveOde",
              "title": "solveOde (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveOde } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { solveOde } from 'fastcalc';\n\nconst sol = solveOde((x, y) => x - y, { x0: 0, y0: 1, xEnd: 2, steps: 40, method: 'rk4' });\nreturn { method: sol.method, finalPoint: sol.finalPoint };"
            },
            {
              "id": "fastcalc-solveoderk4",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveOdeRk4",
              "title": "solveOdeRk4 (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveOdeRk4 } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { solveOdeRk4 } from 'fastcalc';\n\nconst sol = solveOdeRk4('-2*x*y', { x0: 0, y0: 1, xEnd: 1, steps: 50 });\nreturn { steps: sol.steps, finalY: Number(sol.finalPoint[1].toFixed(4)) };"
            },
            {
              "id": "fastcalc-solveparametriccalculus",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveParametricCalculus",
              "title": "Biện luận giải tích bài toán giải tích chứa tham số m (ra tập khoảng liên tục)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm tập giá trị liên tục chính xác của tham số m (IntervalSetEntity) cho đơn điệu trên R hoặc K, số cực trị / điều kiện Vi-ét nghiệm f'(x)=0, và biện luận số nghiệm phương trình f(x) = g(m).",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveParametricCalculus(target: string | ParametricCalculusSpec, options?: SolveParametricCalculusOptions): ParametricCalculusResult",
                "parameters": []
              },
              "exampleCode": "import { solveParametricCalculus } from 'fastcalc';\n\nconst monoR = solveParametricCalculus('(1/3)*x^3 - m*x^2 + (m + 2)*x', {\n  mode: 'monotonicity',\n  direction: 'increasing',\n});\nconst vieta = solveParametricCalculus('x^3 - 3*m*x^2 + 3*(m^2 - 1)*x', {\n  mode: 'extremum',\n  extremumCondition: 'x1 > 0, x2 > 0',\n});\nconst roots3 = solveParametricCalculus('x^3 - 3*x = m', {\n  mode: 'root-count',\n  rootCount: 3,\n});\nreturn {\n  monoR: monoR.notation,\n  vietaPositive: vieta.notation,\n  threeRoots: roots3.notation,\n  allRootCases: roots3.cases.map((c) => ({ count: c.count, m: c.notation })),\n};"
            },
            {
              "id": "fastcalc-solvesystem",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveSystem",
              "title": "Giải hệ phương trình THCS tuyến tính & phi tuyến",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Giải chính xác hệ bậc nhất 2 ẩn (Cramer D, Dx, Dy), hệ n ẩn (Gauss-Jordan), hệ đặt ẩn phụ, thế bậc nhất–bậc hai, đối xứng loại I–II và hệ đẳng cấp bậc 2.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveSystem(equations: readonly string[] | LinearSystemMatrixSpec, options?: SolveSystemOptions): SystemSolveResult",
                "parameters": []
              },
              "exampleCode": "import { solveSystem } from 'fastcalc';\n\nconst linear = solveSystem(['2*x + y = 5', 'x - y = 1']);\nconst sym1 = solveSystem(['x + y = 5', 'x^2 + y^2 = 13']);\nconst sym2 = solveSystem(['x^2 = 2*x + y', 'y^2 = 2*y + x']);\nreturn {\n  linearSol: linear.solutions[0],\n  cramerD: linear.determinants?.D.exact,\n  sym1Pairs: sym1.tupleValues,\n  sym2Count: sym2.solutions.length,\n};"
            },
            {
              "id": "fastcalc-solvetangentlines",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveTangentLines",
              "title": "Giải các bài toán tiếp tuyến đồ thị (qua điểm, hệ số góc k, song song, vuông góc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm tất cả phương trình tiếp tuyến của y = f(x) tại x₀ (at), tại tung độ y₀ (atY), biết hệ số góc k (slope), song song đường thẳng d (tự loại tiếp tuyến trùng d), vuông góc d, hoặc đi qua điểm A(xₐ, yₐ) ngoài đồ thị.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveTangentLines(target: EvaluableTarget, options: SolveTangentLinesOptions): TangentLinesResult",
                "parameters": []
              },
              "exampleCode": "import { solveTangentLines } from 'fastcalc';\n\nconst throughA = solveTangentLines('x^2', { through: [0, -4] });\nconst parallel = solveTangentLines('x^3', { parallelTo: 'y = 3*x - 2' });\nconst bySlope = solveTangentLines('x^3 - 3*x^2 + 2', { slope: 9 });\nreturn {\n  throughZeroNeg4: throughA.tangents.map((t) => t.equation),\n  parallelExcludedCoincident: parallel.excludedCoincidentCount,\n  parallelTangents: parallel.tangents.map((t) => t.equation),\n  slope9Equations: bySlope.tangents.map((t) => t.equation),\n};"
            },
            {
              "id": "fastcalc-solvetrigequation",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveTrigEquation",
              "title": "Giải phương trình lượng giác cơ bản & cổ điển (xuất họ nghiệm kπ / k2π)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Giải chính xác các PT lượng giác cơ bản (sin, cos, tan, cot), PT tương ứng f(u)=g(v), bậc nhất a·sin u + b·cos u = c, bậc hai/đa thức, đẳng cấp bậc 2, đối xứng sin+cos, tích/phân thức kèm lọc ĐKXĐ và nghiệm trên [a, b].",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveTrigEquation(target: string, options?: TrigEquationOptions): TrigEquationResult",
                "parameters": []
              },
              "exampleCode": "import { solveTrigEquation } from 'fastcalc';\n\nconst basic = solveTrigEquation('sin(2*x - pi/6) = sqrt(3)/2', { range: [0, Math.PI] });\nconst classic = solveTrigEquation('sin(x) + sqrt(3)*cos(x) = 1');\nconst homo = solveTrigEquation('sin(x)^2 - 3*sin(x)*cos(x) + 2*cos(x)^2 = 0');\nreturn {\n  basicType: basic.equationType,\n  basicFamilies: basic.families.map((f) => f.expr),\n  rangeRoots: basic.rangeSolutions.map((r) => r.exact),\n  classicFamilies: classic.families.map((f) => f.expr),\n  homoFamilies: homo.families.map((f) => f.expr),\n};"
            },
            {
              "id": "fastcalc-verifydarbouxproperty",
              "groupId": "fastcalc-compute-algorithms",
              "name": "verifyDarbouxProperty",
              "title": "Kiểm chứng tính chất giá trị trung gian của đạo hàm (Darboux)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Kiểm tra hệ số góc k giữa f'(a) và f'(b) và tìm điểm c ∈ (a, b) có f'(c) = k.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "verifyDarbouxProperty(target, options): DarbouxResult",
                "parameters": []
              },
              "exampleCode": "import { verifyDarbouxProperty } from 'fastcalc';\n\nreturn verifyDarbouxProperty('x^2', { range: [0, 3], targetSlope: 4 });"
            },
            {
              "id": "fastcalc-verifygausslucastheorem",
              "groupId": "fastcalc-compute-algorithms",
              "name": "verifyGaussLucasTheorem",
              "title": "Kiểm chứng định lí Gauss–Lucas trong mặt phẳng phức",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm nghiệm phức của P(z) và P'(z) rồi kiểm tra toàn bộ nghiệm P'(z) nằm trong bao lồi.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "verifyGaussLucasTheorem(coeffsAscending): GaussLucasResult",
                "parameters": []
              },
              "exampleCode": "import { verifyGaussLucasTheorem } from 'fastcalc';\n\nreturn verifyGaussLucasTheorem([-1, 0, 0, 1]);"
            },
            {
              "id": "fastcalc-verifyinduction",
              "groupId": "fastcalc-compute-algorithms",
              "name": "verifyInduction",
              "title": "Kiểm chứng quy nạp toán học",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Kiểm chứng bước cơ sở và bước quy nạp (sum, div, ineq, strong).",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "verifyInduction(spec: InductionSpec): InductionResult",
                "parameters": []
              },
              "exampleCode": "import { verifyInduction } from 'fastcalc';\n\nreturn verifyInduction({\n  kind: 'sum',\n  term: (n) => 2 * n - 1,\n  formula: (n) => n * n,\n  checkUpTo: 20,\n});"
            },
            {
              "id": "fastcalc-verifyinequality",
              "groupId": "fastcalc-compute-algorithms",
              "name": "verifyInequality",
              "title": "Chứng minh & kiểm chứng bất đẳng thức sơ cấp (AM-GM, Bunyakovsky, SOS)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Hỗ trợ trực tiếp BĐT AM-GM (Cauchy), Cauchy-Schwarz (Bunyakovsky), Engel (Schwarz dạng phân thức), tự động tách tổng bình phương SOS chính xác cho BĐT đại số nhiều biến hoặc tìm phản ví dụ khi BĐT sai.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "verifyInequality(input: string | InequalityTemplateSpec, options?: VerifyInequalityOptions): VerifyInequalityResult",
                "parameters": []
              },
              "exampleCode": "import { verifyInequality } from 'fastcalc';\n\nconst sos = verifyInequality('a^2 + b^2 + c^2 >= a*b + b*c + c*a');\nconst nesbitt = verifyInequality('a/(b + c) + b/(c + a) + c/(a + b) >= 3/2', {\n  constraints: ['a > 0', 'b > 0', 'c > 0'],\n});\nconst amgm = verifyInequality({ theorem: 'am-gm', terms: [2, 8] });\nreturn {\n  sosHolds: sos.holds,\n  sosProof: sos.sosDecomposition,\n  nesbittMethod: nesbitt.method,\n  amgmBounds: amgm.evaluatedBounds,\n};"
            },
            {
              "id": "fastcalc-verifyintermediatevalue",
              "groupId": "fastcalc-compute-algorithms",
              "name": "verifyIntermediateValue",
              "title": "Kiểm chứng định lí Giá trị Trung gian (Bolzano–Cauchy) & dò nghiệm",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Kiểm tra tính liên tục trên đoạn đóng [a, b] và điều kiện đổi dấu (f(a) - c)(f(b) - c) ≤ 0 để khẳng định tồn tại nghiệm f(x) = c hoặc f(x) = g(x), đồng thời chia đôi tìm nghiệm minh chứng (witnesses) chính xác.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "verifyIntermediateValue(target: ScalarTarget, options: VerifyIntermediateValueOptions): IntermediateValueResult",
                "parameters": []
              },
              "exampleCode": "import { verifyIntermediateValue } from 'fastcalc';\n\nconst cubic = verifyIntermediateValue('x^3 - 3*x + 1', { range: [0, 1] });\nconst cosEqX = verifyIntermediateValue('cos(x)', { range: [0, 1], rhs: 'x' });\nconst pole = verifyIntermediateValue('1/(x - 1)', { range: [0, 2] });\nreturn {\n  cubicHolds: cubic.holds,\n  cubicWitness: Number(cubic.witnesses[0]?.toFixed(6)),\n  cosWitness: Number(cosEqX.witnesses[0]?.toFixed(6)),\n  poleContinuous: pole.continuousOnClosedInterval,\n  poleHolds: pole.holds,\n};"
            },
            {
              "id": "fastcalc-verifymeanvaluetheorem",
              "groupId": "fastcalc-compute-algorithms",
              "name": "verifyMeanValueTheorem",
              "title": "Kiểm chứng định lí Rolle, Lagrange (MVT) & Cauchy",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tìm các điểm c ∈ (a, b) thỏa mãn định lí giá trị trung bình Rolle, Lagrange hoặc Cauchy.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "verifyMeanValueTheorem(target, options): MeanValueTheoremResult",
                "parameters": []
              },
              "exampleCode": "import { verifyMeanValueTheorem } from 'fastcalc';\n\nreturn verifyMeanValueTheorem('x^2', { range: [0, 2], type: 'lagrange' });"
            },
            {
              "id": "fastcalc-welfordstats",
              "groupId": "fastcalc-compute-algorithms",
              "name": "welfordStats",
              "title": "Thống kê mẫu trực tuyến ổn định số theo thuật toán Welford",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Tính trung bình, tổng bình phương độ lệch M2, phương sai tổng thể và phương sai mẫu hiệu chỉnh một lượt duyệt (single-pass) tránh sai số triệt tiêu số thực.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "welfordStats(values: readonly number[]): WelfordStatsResult",
                "parameters": []
              },
              "exampleCode": "import { welfordStats } from 'fastcalc';\n\nconst stats = welfordStats([10, 12, 14, 16, 18]);\nreturn {\n  n: stats.n,\n  mean: stats.mean,\n  m2: stats.m2,\n  varPop: stats.varPop,\n  varSample: stats.varSample,\n};"
            }
          ]
        },
        {
          "id": "fastcalc-compute-predicates",
          "name": "3c. Kiểm tra Điều kiện & Vị từ",
          "description": "Các hàm kiểm tra tính chất hình học/đồ thị trả về boolean (is*, check*).",
          "items": [
            {
              "id": "fastcalc-checkprogression",
              "groupId": "fastcalc-compute-predicates",
              "name": "checkProgression",
              "title": "Kiểm tra CSC/CSN & tìm tham số m",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Kiểm chứng mảng số là CSC/CSN hoặc giải tìm m để 3 biểu thức lập thành CSC/CSN.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "checkProgression(items, options?): CheckProgressionResult",
                "parameters": []
              },
              "exampleCode": "import { checkProgression } from 'fastcalc';\n\nreturn checkProgression(['m + 1', '2*m + 3', '5*m - 1']);"
            },
            {
              "id": "fastcalc-isinnumberset",
              "groupId": "fastcalc-compute-predicates",
              "name": "isInNumberSet",
              "title": "Kiểm tra phần tử thuộc tập hợp số",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Kiểm tra nhanh một số, BigInt, phân số hoặc biểu thức số có thuộc tập N, N*, Z, Z+, Z-, Q, Q+, Q-, I, R, R+ hay R* không.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isInNumberSet(value: NumberInput, setId: NumberSetId): boolean",
                "parameters": []
              },
              "exampleCode": "import { isInNumberSet } from 'fastcalc';\n\nreturn {\n  zeroInN: isInNumberSet(0, 'N'),\n  zeroInNStar: isInNumberSet(0, 'N*'),\n  fracInQ: isInNumberSet('-3/4', 'Q'),\n  sqrt2InI: isInNumberSet('sqrt(2)', 'I'),\n};"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-themes",
      "scope": "public",
      "name": "4. Giao diện, Theme & Màu sắc",
      "description": "Bộ theme chuẩn, tùy biến theo scope và kiểm tra tương phản WCAG trước khi render.",
      "groups": [
        {
          "id": "fastcalc-themes-presets",
          "name": "4a. Bộ Theme chuẩn & Tra cứu",
          "description": "Danh sách theme tích hợp, tra cứu thông số mặc định, registry và hợp đồng Theme.",
          "items": [
            {
              "id": "fastcalc-gettheme",
              "groupId": "fastcalc-themes-presets",
              "name": "getTheme",
              "title": "getTheme (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-presets, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { getTheme } from 'fastcalc/themes';\n\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, primary: theme.slots.primary, mode: theme.meta.mode };"
            },
            {
              "id": "fastcalc-theme-ids",
              "groupId": "fastcalc-themes-presets",
              "name": "THEME_IDS",
              "title": "THEME_IDS (fastcalc/themes)",
              "kind": "const",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEME_IDS } from 'fastcalc/themes';\n\nreturn { count: THEME_IDS.length, sample: THEME_IDS.slice(0, 4) };"
            },
            {
              "id": "fastcalc-themeid",
              "groupId": "fastcalc-themes-presets",
              "name": "ThemeId",
              "title": "ThemeId (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm themes-presets, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeId } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeId, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-themes",
              "groupId": "fastcalc-themes-presets",
              "name": "THEMES",
              "title": "THEMES (fastcalc/themes)",
              "kind": "const",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEMES } from 'fastcalc/themes';\n\nreturn {\n  sgkMode: THEMES['sgk-vietnam'].meta.mode,\n  darkMode: THEMES['cinema-dark'].meta.mode,\n};"
            },
            {
              "id": "fastcalc-themespec",
              "groupId": "fastcalc-themes-presets",
              "name": "ThemeSpec",
              "title": "ThemeSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm themes-presets, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSpec } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastcalc/types' };"
            }
          ]
        },
        {
          "id": "fastcalc-themes-scope",
          "name": "4b. Tùy biến, Phạm vi & Trạng thái Theme",
          "description": "Định nghĩa theme mở rộng, resolve override, đổi theme cục bộ (withTheme) và toàn cục.",
          "items": [
            {
              "id": "fastcalc-definetheme",
              "groupId": "fastcalc-themes-scope",
              "name": "defineTheme",
              "title": "defineTheme (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { defineTheme, getTheme } from 'fastcalc/themes';\n\nconst base = getTheme('nordic-textbook');\nconst custom = defineTheme('atlas-custom', {\n  ...base,\n  id: 'atlas-custom',\n  meta: { ...base.meta, name: 'Atlas Custom' },\n  slots: { ...base.slots, primary: '#0f766e' },\n});\nreturn { id: custom.id, primary: custom.slots.primary };"
            },
            {
              "id": "fastcalc-resolvetheme",
              "groupId": "fastcalc-themes-scope",
              "name": "resolveTheme",
              "title": "resolveTheme (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveTheme } from 'fastcalc/themes';\n\nconst resolved = resolveTheme('ams-classic', { slots: { accent: '#b91c1c' } });\nreturn { id: resolved.id, accent: resolved.slots.accent };"
            },
            {
              "id": "fastcalc-withtheme",
              "groupId": "fastcalc-themes-scope",
              "name": "withTheme",
              "title": "withTheme (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { withTheme } from 'fastcalc/themes';\n\nconst out = withTheme('cinema-dark', (active) => ({\n  id: active.id,\n  canvas: active.slots.canvas,\n}));\nreturn out;"
            }
          ]
        },
        {
          "id": "fastcalc-themes-color-wcag",
          "name": "4c. Màu sắc, Tương phản WCAG & Xuất CSS",
          "description": "Phân tích màu, tính độ sáng/tương phản WCAG và xuất biến CSS (--fg-*).",
          "items": [
            {
              "id": "fastcalc-contrastratio",
              "groupId": "fastcalc-themes-color-wcag",
              "name": "contrastRatio",
              "title": "contrastRatio (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { contrastRatio } from 'fastcalc/themes';\n\nconst ratio = contrastRatio('#0f172a', '#ffffff');\nreturn { ratio: Number(ratio.toFixed(2)), aaPass: ratio >= 4.5 };"
            },
            {
              "id": "fastcalc-relativeluminance",
              "groupId": "fastcalc-themes-color-wcag",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { relativeLuminance } from 'fastcalc/themes';\n\nreturn {\n  white: relativeLuminance('#ffffff'),\n  black: relativeLuminance('#000000'),\n};"
            },
            {
              "id": "fastcalc-resolvecontrastsafecolor",
              "groupId": "fastcalc-themes-color-wcag",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveContrastSafeColor } from 'fastcalc/themes';\n\nconst safe = resolveContrastSafeColor('#e2e8f0', '#0f172a', '#ffffff', 4.5);\nreturn { chosenColor: safe };"
            },
            {
              "id": "fastcalc-tothemecssvars",
              "groupId": "fastcalc-themes-color-wcag",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { toThemeCssVars } from 'fastcalc/themes';\n\nconst vars = toThemeCssVars('sgk-vietnam');\nreturn { keys: Object.keys(vars).slice(0, 4), primary: vars['--fc-primary'] };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-graphics-io",
      "scope": "public",
      "name": "5. Đồ họa, Bảng biểu & Tuần tự hóa",
      "description": "Dựng SceneIR/Viewport, render SVG & Canvas, bảng biểu/đề thi và xuất JSON/CSV.",
      "groups": [
        {
          "id": "fastcalc-graphics-scene",
          "name": "5a. SceneIR, Layer & Khung nhìn (Viewport)",
          "description": "Dựng cấu trúc đồ họa trung gian, layer, hệ trục, viewport và tọa độ.",
          "items": [
            {
              "id": "fastcalc-axeslayer",
              "groupId": "fastcalc-graphics-scene",
              "name": "axesLayer",
              "title": "axesLayer (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, axesLayer } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [-5, 5], y: [-5, 5] }, { width: 400, height: 300 });\nconst layer = axesLayer(vp, 'nordic-textbook');\nreturn { id: layer.id, primitiveCount: layer.primitives.length };"
            },
            {
              "id": "fastcalc-buildscene",
              "groupId": "fastcalc-graphics-scene",
              "name": "buildScene",
              "title": "buildScene (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildScene } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { buildScene } from 'fastcalc/ir';\n\nconst f = createFunction('x^2 - 2', { id: 'sceneParabola' });\nconst scene = buildScene([f], { title: 'Parabola', width: 480, height: 320 });\nreturn { kind: scene.kind, layerCount: scene.layers.length, theme: scene.theme };"
            },
            {
              "id": "fastcalc-createscenebuilder",
              "groupId": "fastcalc-graphics-scene",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder } from 'fastcalc/ir';\n\nconst scene = createSceneBuilder({ title: 'Builder Demo', width: 400, height: 300 })\n  .setViewport({ x: [-2, 2], y: [-1, 4] })\n  .addPolyline({ id: 'curve', points: [[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]], stroke: '#2563eb' })\n  .addLegend([{ label: 'y = x^2', color: '#2563eb' }])\n  .build();\nreturn { kind: scene.kind, layers: scene.layers.map((l) => l.id) };"
            },
            {
              "id": "fastcalc-fitviewport",
              "groupId": "fastcalc-graphics-scene",
              "name": "fitViewport",
              "title": "fitViewport (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [-4, 4], y: [-2, 6] }, { width: 480, height: 320, padding: 32 });\nreturn { width: vp.width, height: vp.height, xStep: vp.xTicks.step };"
            },
            {
              "id": "fastcalc-getscenelatexlabels",
              "groupId": "fastcalc-graphics-scene",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'fastcalc/ir';\n\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport({ x: [-2, 2], y: [-1, 3] })\n  .addText({ id: 'lbl', at: [0, 1], text: 'f(0)=1', latex: 'f(0) = 1' })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { count: labels.length, firstLatex: labels[0]?.latex ?? null };"
            },
            {
              "id": "fastcalc-hittestscene",
              "groupId": "fastcalc-graphics-scene",
              "name": "hitTestScene",
              "title": "hitTestScene (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder, hitTestScene, toViewportPoint } from 'fastcalc/ir';\n\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport({ x: [0, 4], y: [0, 4] })\n  .addCircle({ id: 'peakPt', center: [2, 2], radiusPx: 6, fill: '#dc2626' })\n  .build();\nconst targetPx = toViewportPoint(scene.viewport, [2, 2]);\nconst hit = hitTestScene(scene, targetPx, 10);\nreturn { hit: hit.hit, targetId: hit.targetId };"
            },
            {
              "id": "fastcalc-legendlayer",
              "groupId": "fastcalc-graphics-scene",
              "name": "legendLayer",
              "title": "legendLayer (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, legendLayer } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [-3, 3], y: [-2, 2] }, { width: 420, height: 280 });\nconst layer = legendLayer([\n  { label: 'f(x) = sin(x)', color: '#1d4ed8' },\n  { label: 'g(x) = cos(x)', color: '#dc2626', dash: [4, 4] },\n], vp);\nreturn { id: layer.id, primitiveCount: layer.primitives.length };"
            },
            {
              "id": "fastcalc-niceticks",
              "groupId": "fastcalc-graphics-scene",
              "name": "niceTicks",
              "title": "niceTicks (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { niceTicks } from 'fastcalc/ir';\n\nconst ticks = niceTicks([-3.7, 8.2], 6);\nreturn { step: ticks.step, values: ticks.values };"
            },
            {
              "id": "fastcalc-toviewportpoint",
              "groupId": "fastcalc-graphics-scene",
              "name": "toViewportPoint",
              "title": "toViewportPoint (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 400, height: 400, padding: 20 });\nconst px = toViewportPoint(vp, [5, 5]);\nreturn { pixelX: px[0], pixelY: px[1] };"
            }
          ]
        },
        {
          "id": "fastcalc-graphics-render",
          "name": "5b. Render Đồ họa SVG & Canvas",
          "description": "Kết xuất trực tiếp ra DOM SVG hoặc HTML5 Canvas (drivers, draw*, renderSvg*, renderCanvas).",
          "items": [
            {
              "id": "fastcalc-canvasdriver",
              "groupId": "fastcalc-graphics-render",
              "name": "CanvasDriver",
              "title": "CanvasDriver (fastcalc/canvas)",
              "kind": "class",
              "subpath": "fastcalc/canvas",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"fastcalc/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/canvas) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'fastcalc/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { CanvasDriver } from 'fastcalc/canvas';\n\nconst ops = [];\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',\n  save() {}, restore() {}, setTransform() {}, clearRect() {}, beginPath() { ops.push('begin'); },\n  closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {}, fill() {},\n  stroke() { ops.push('stroke'); }, fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst f = createFunction('cos(x)', { id: 'canvasCos' });\nconst summary = new CanvasDriver().render(f, mockCtx);\nreturn { width: summary.width, drawCalls: summary.drawCalls, strokes: ops.length };"
            },
            {
              "id": "fastcalc-rendercanvas",
              "groupId": "fastcalc-graphics-render",
              "name": "renderCanvas",
              "title": "renderCanvas (fastcalc/canvas)",
              "kind": "function",
              "subpath": "fastcalc/canvas",
              "summary": "Biểu tượng function thuộc nhóm graphics-render, export từ \"fastcalc/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/canvas) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'fastcalc/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { renderCanvas } from 'fastcalc/canvas';\n\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',\n  save() {}, restore() {}, setTransform() {}, clearRect() {}, beginPath() {}, closePath() {},\n  moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {}, fill() {}, stroke() {},\n  fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst f = createFunction('x^2 - 1', { id: 'canvasQuad' });\nconst summary = renderCanvas(f, mockCtx, { dpr: 2 });\nreturn { width: summary.width, height: summary.height, drawCalls: summary.drawCalls };"
            },
            {
              "id": "fastcalc-rendersvg",
              "groupId": "fastcalc-graphics-render",
              "name": "renderSvg",
              "title": "Vẽ đồ thị hàm số ra chuỗi SVG",
              "kind": "function",
              "subpath": "fastcalc/svg",
              "summary": "Dựng SceneIR từ buildScene / curveLayer và xuất SVG qua renderSvg.",
              "definition": "Thuộc hợp đồng công khai (fastcalc/svg) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/svg",
                  "purpose": "Subpath export ./svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "renderSvg(sceneOrTarget: SceneIR | BuildSceneInput, options?: SvgRenderOptions): string",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { renderSvg } from 'fastcalc/svg';\n\nconst f = createFunction('x^3 - x', { id: 'svgCubic' });\nconst svg = renderSvg(f, { theme: 'swiss-editorial', includeBackground: true });\nreturn { isSvg: svg.startsWith('<svg'), length: svg.length };"
            },
            {
              "id": "fastcalc-svgdriver",
              "groupId": "fastcalc-graphics-render",
              "name": "SvgDriver",
              "title": "SvgDriver (fastcalc/svg)",
              "kind": "class",
              "subpath": "fastcalc/svg",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"fastcalc/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/svg) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/svg",
                  "purpose": "Subpath export ./svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'fastcalc/svg';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { SvgDriver } from 'fastcalc/svg';\n\nconst f = createFunction('sin(x)', { id: 'svgSin' });\nconst driver = new SvgDriver({ theme: 'ams-classic' });\nconst svg = driver.renderToString(f, { ariaLabel: 'Sine wave' });\nreturn { isSvg: svg.startsWith('<svg'), length: svg.length };"
            }
          ]
        },
        {
          "id": "fastcalc-graphics-tables-exports",
          "name": "5c. Bảng biểu, Đề thi, Tuần tự hóa & Xuất dữ liệu",
          "description": "Bảng biến thiên, bảng ma trận/độ bậc, sinh đề thi, serialize/deserialize JSON và xuất tọa độ/CSV.",
          "items": [
            {
              "id": "fastcalc-buildpiecewisetable",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "buildPiecewiseTable",
              "title": "buildPiecewiseTable (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildPiecewiseTable } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createPiecewise } from 'fastcalc';\nimport { buildPiecewiseTable } from 'fastcalc/serialization';\n\nconst pw = createPiecewise([\n  { range: [-4, 0], expr: '-x' },\n  { range: [0, 4], expr: 'x^2' },\n], { id: 'pwTbl' });\nconst table = buildPiecewiseTable(pw);\nreturn { kind: table.kind, headers: table.headers, rowCount: table.rows.length };"
            },
            {
              "id": "fastcalc-buildsigntable",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "buildSignTable",
              "title": "buildSignTable (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildSignTable } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { buildSignTable } from 'fastcalc/serialization';\n\nconst fn = createFunction('x^2 - 1', { id: 'signQuad' });\nconst table = buildSignTable(fn, [-3, 3]);\nreturn { kind: table.kind, headers: table.headers, rowCount: table.rows.length };"
            },
            {
              "id": "fastcalc-buildvariationmodel",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "buildVariationModel",
              "title": "Dựng mô hình Bảng biến thiên chuẩn SGK (cột ||, ±∞, Markdown & LaTeX)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Chuyển kết quả khảo sát biến thiên hoặc hàm số thành mô hình Bảng biến thiên bất biến hỗ trợ ±∞, cột gián đoạn ||, dòng dấu y', chiều biến thiên và định dạng Markdown/LaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildVariationModel(targetOrTable: VariationTableResult | EvaluableTarget, range?: readonly [number, number]): VariationModel",
                "parameters": []
              },
              "exampleCode": "import { buildVariationModel } from 'fastcalc';\n\nconst model = buildVariationModel('(2*x + 1)/(x - 1)');\nreturn {\n  xValues: model.xValues,\n  derivativeSigns: model.derivativeSigns,\n  yValues: model.yValues,\n  doubleBarIndices: model.doubleBarIndices,\n  markdown: model.markdown,\n};"
            },
            {
              "id": "fastcalc-decodejson",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "decodeJson",
              "title": "decodeJson (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { encodeJson, decodeJson } from 'fastcalc/serialization';\n\nconst encoded = encodeJson({ label: 'exact', count: String(123n), limit: Infinity });\nconst decoded = decodeJson(encoded);\nreturn { label: decoded.label, count: String(decoded.count), isInfinite: decoded.limit === Infinity };"
            },
            {
              "id": "fastcalc-encodejson",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "encodeJson",
              "title": "encodeJson (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSummary } from 'fastcalc';\nimport { encodeJson } from 'fastcalc/serialization';\n\nconst fn = createFunction('x^2 - 9', { id: 'encQuad' });\nconst json = encodeJson(computeSummary(fn, { range: [-4, 4] }));\nreturn { byteLength: json.length, hasSchema: json.includes('schemaVersion') };"
            },
            {
              "id": "fastcalc-exportdelimited",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "exportDelimited",
              "title": "exportDelimited (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportDelimited } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { exportDelimited } from 'fastcalc/serialization';\n\nconst csv = exportDelimited([\n  { x: -1, y: 1 },\n  { x: 0, y: 0 },\n  { x: 2, y: 4 },\n], { delimiter: ',', includeHeader: true });\nreturn { lines: csv.split('\\n').length, preview: csv.split('\\n')[0] };"
            },
            {
              "id": "fastcalc-exporttable",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "exportTable",
              "title": "exportTable (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportTable } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { exportTable } from 'fastcalc/serialization';\n\nconst tbl = exportTable([\n  { x: 0, fx: 1 },\n  { x: 1, fx: 2.718 },\n], { columns: ['x', 'fx'], headers: ['x', 'exp(x)'] });\nreturn { kind: tbl.kind, headers: tbl.headers, rows: tbl.rows.length };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-errors",
      "scope": "public",
      "name": "6. Lỗi, Kiểm định & Chẩn đoán",
      "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
      "groups": [
        {
          "id": "fastcalc-errors-serialization",
          "name": "6. Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
          "items": [
            {
              "id": "fastcalc-errorcode",
              "groupId": "fastcalc-errors-serialization",
              "name": "ErrorCode",
              "title": "ErrorCode (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm errors-serialization, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ErrorCode } from 'fastcalc/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-errordetails",
              "groupId": "fastcalc-errors-serialization",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm errors-serialization, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ErrorDetails } from 'fastcalc/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-fastcalc-error-codes",
              "groupId": "fastcalc-errors-serialization",
              "name": "FASTCALC_ERROR_CODES",
              "title": "FASTCALC_ERROR_CODES (fastcalc/errors)",
              "kind": "const",
              "subpath": "fastcalc/errors",
              "summary": "Biểu tượng const thuộc nhóm errors-serialization, export từ \"fastcalc/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/errors) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTCALC_ERROR_CODES } from 'fastcalc/errors';",
                "parameters": []
              },
              "exampleCode": "import { FASTCALC_ERROR_CODES } from 'fastcalc/errors';\n\nconst codes = Object.keys(FASTCALC_ERROR_CODES);\nreturn { total: codes.length, sample: codes.slice(0, 4) };"
            },
            {
              "id": "fastcalc-fastcalcerror",
              "groupId": "fastcalc-errors-serialization",
              "name": "FastCalcError",
              "title": "FastCalcError (fastcalc/errors)",
              "kind": "class",
              "subpath": "fastcalc/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"fastcalc/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/errors) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastCalcError } from 'fastcalc/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastCalcError, FASTCALC_ERROR_CODES } from 'fastcalc/errors';\n\nconst err = new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeLimit', 'Non-finite target point');\nreturn { name: err.name, code: err.code, operation: err.operation };"
            },
            {
              "id": "fastcalc-formatnumber",
              "groupId": "fastcalc-errors-serialization",
              "name": "formatNumber",
              "title": "formatNumber (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatNumber } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { formatNumber } from 'fastcalc';\n\nreturn {\n  cleanZero: formatNumber(-0),\n  rounded: formatNumber(Math.PI, { decimals: 3, trimTrailingZeros: true }),\n};"
            },
            {
              "id": "fastcalc-isfastcalcerror",
              "groupId": "fastcalc-errors-serialization",
              "name": "isFastCalcError",
              "title": "isFastCalcError (fastcalc/errors)",
              "kind": "function",
              "subpath": "fastcalc/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"fastcalc/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/errors) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastCalcError } from 'fastcalc/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastCalcError, FASTCALC_ERROR_CODES, isFastCalcError } from 'fastcalc/errors';\n\nconst err = new FastCalcError(FASTCALC_ERROR_CODES.NOT_FOUND, 'context.get', 'Missing entity');\nreturn { isFcError: isFastCalcError(err), plainError: isFastCalcError(new Error('x')) };"
            },
            {
              "id": "fastcalc-isfastcalcerrorcode",
              "groupId": "fastcalc-errors-serialization",
              "name": "isFastCalcErrorCode",
              "title": "isFastCalcErrorCode (fastcalc/errors)",
              "kind": "function",
              "subpath": "fastcalc/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"fastcalc/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/errors) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastCalcErrorCode } from 'fastcalc/errors';",
                "parameters": []
              },
              "exampleCode": "import { isFastCalcErrorCode } from 'fastcalc/errors';\n\nreturn {\n  valid: isFastCalcErrorCode('PARSE_ERROR'),\n  invalid: isFastCalcErrorCode('UNKNOWN_CODE'),\n};"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-types",
      "scope": "public",
      "name": "7. Hợp đồng TypeScript",
      "description": "Kiểu Options đầu vào, Models/Results đầu ra và hợp đồng SceneIR/Theme.",
      "groups": [
        {
          "id": "fastcalc-types-options",
          "name": "7a. Tham số đầu vào, Tùy chọn & Cấu hình",
          "description": "Các kiểu Options, Input, Config, Spec, Params, Policy và Rule truyền vào hàm.",
          "items": [
            {
              "id": "fastcalc-abortsignallike",
              "groupId": "fastcalc-types-options",
              "name": "AbortSignalLike",
              "title": "AbortSignalLike (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AbortSignalLike } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { AbortSignalLike } from 'fastcalc/types';\n\nreturn { exported: typeof AbortSignalLike, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-algebraicextremumoptions",
              "groupId": "fastcalc-types-options",
              "name": "AlgebraicExtremumOptions",
              "title": "AlgebraicExtremumOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AlgebraicExtremumOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { AlgebraicExtremumOptions } from 'fastcalc/types';\n\nreturn { exported: typeof AlgebraicExtremumOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-canvasrenderoptions",
              "groupId": "fastcalc-types-options",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastcalc/types';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-complexinput",
              "groupId": "fastcalc-types-options",
              "name": "ComplexInput",
              "title": "ComplexInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComplexInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComplexInput } from 'fastcalc/types';\n\nreturn { exported: typeof ComplexInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-complexlocusextremumspec",
              "groupId": "fastcalc-types-options",
              "name": "ComplexLocusExtremumSpec",
              "title": "ComplexLocusExtremumSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComplexLocusExtremumSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComplexLocusExtremumSpec } from 'fastcalc/types';\n\nreturn { exported: typeof ComplexLocusExtremumSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computeantiderivativeoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeAntiderivativeOptions",
              "title": "ComputeAntiderivativeOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeAntiderivativeOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeAntiderivativeOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeAntiderivativeOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computecomplexlocusoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeComplexLocusOptions",
              "title": "ComputeComplexLocusOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeComplexLocusOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeComplexLocusOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeComplexLocusOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computecomplexoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeComplexOptions",
              "title": "ComputeComplexOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeComplexOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeComplexOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeComplexOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computeconicoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeConicOptions",
              "title": "ComputeConicOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeConicOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeConicOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeConicOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computecontinuousdistributionoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeContinuousDistributionOptions",
              "title": "ComputeContinuousDistributionOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeContinuousDistributionOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeContinuousDistributionOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeContinuousDistributionOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computecoord2doptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeCoord2DOptions",
              "title": "ComputeCoord2DOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeCoord2DOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeCoord2DOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeCoord2DOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computecrosssectionvolumeoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeCrossSectionVolumeOptions",
              "title": "ComputeCrossSectionVolumeOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeCrossSectionVolumeOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeCrossSectionVolumeOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeCrossSectionVolumeOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computederivativeoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeDerivativeOptions",
              "title": "ComputeDerivativeOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeDerivativeOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeDerivativeOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeDerivativeOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computedifferentialoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeDifferentialOptions",
              "title": "ComputeDifferentialOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeDifferentialOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeDifferentialOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeDifferentialOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computeimplicitanalysisoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeImplicitAnalysisOptions",
              "title": "ComputeImplicitAnalysisOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeImplicitAnalysisOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeImplicitAnalysisOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeImplicitAnalysisOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computeintervalcontinuityoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeIntervalContinuityOptions",
              "title": "ComputeIntervalContinuityOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeIntervalContinuityOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeIntervalContinuityOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeIntervalContinuityOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computeperiodoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputePeriodOptions",
              "title": "ComputePeriodOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputePeriodOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputePeriodOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputePeriodOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computepolaranalysisoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputePolarAnalysisOptions",
              "title": "ComputePolarAnalysisOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputePolarAnalysisOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputePolarAnalysisOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputePolarAnalysisOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computepolynomialoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputePolynomialOptions",
              "title": "ComputePolynomialOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputePolynomialOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputePolynomialOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputePolynomialOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computerangeoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeRangeOptions",
              "title": "ComputeRangeOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeRangeOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeRangeOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeRangeOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-computesequencelimitoptions",
              "groupId": "fastcalc-types-options",
              "name": "ComputeSequenceLimitOptions",
              "title": "ComputeSequenceLimitOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeSequenceLimitOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComputeSequenceLimitOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ComputeSequenceLimitOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-contextoptions",
              "groupId": "fastcalc-types-options",
              "name": "ContextOptions",
              "title": "ContextOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ContextOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-contextsettings",
              "groupId": "fastcalc-types-options",
              "name": "ContextSettings",
              "title": "ContextSettings (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextSettings } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextSettings } from 'fastcalc/types';\n\nreturn { exported: typeof ContextSettings, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-continuousdistributionfamilyspec",
              "groupId": "fastcalc-types-options",
              "name": "ContinuousDistributionFamilySpec",
              "title": "ContinuousDistributionFamilySpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContinuousDistributionFamilySpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ContinuousDistributionFamilySpec } from 'fastcalc/types';\n\nreturn { exported: typeof ContinuousDistributionFamilySpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-convertangleoptions",
              "groupId": "fastcalc-types-options",
              "name": "ConvertAngleOptions",
              "title": "ConvertAngleOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConvertAngleOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ConvertAngleOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ConvertAngleOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-coord2dinput",
              "groupId": "fastcalc-types-options",
              "name": "Coord2DInput",
              "title": "Coord2DInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Coord2DInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Coord2DInput } from 'fastcalc/types';\n\nreturn { exported: typeof Coord2DInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-coord2dpointinput",
              "groupId": "fastcalc-types-options",
              "name": "Coord2DPointInput",
              "title": "Coord2DPointInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Coord2DPointInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Coord2DPointInput } from 'fastcalc/types';\n\nreturn { exported: typeof Coord2DPointInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-createintervalsetoptions",
              "groupId": "fastcalc-types-options",
              "name": "CreateIntervalSetOptions",
              "title": "CreateIntervalSetOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateIntervalSetOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CreateIntervalSetOptions } from 'fastcalc/types';\n\nreturn { exported: typeof CreateIntervalSetOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-createpolynomialoptions",
              "groupId": "fastcalc-types-options",
              "name": "CreatePolynomialOptions",
              "title": "CreatePolynomialOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreatePolynomialOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CreatePolynomialOptions } from 'fastcalc/types';\n\nreturn { exported: typeof CreatePolynomialOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-createsequenceoptions",
              "groupId": "fastcalc-types-options",
              "name": "CreateSequenceOptions",
              "title": "CreateSequenceOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateSequenceOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CreateSequenceOptions } from 'fastcalc/types';\n\nreturn { exported: typeof CreateSequenceOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-delimitedoptions",
              "groupId": "fastcalc-types-options",
              "name": "DelimitedOptions",
              "title": "DelimitedOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DelimitedOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { DelimitedOptions } from 'fastcalc/types';\n\nreturn { exported: typeof DelimitedOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-deriveantiderivativeoptions",
              "groupId": "fastcalc-types-options",
              "name": "DeriveAntiderivativeOptions",
              "title": "DeriveAntiderivativeOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DeriveAntiderivativeOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { DeriveAntiderivativeOptions } from 'fastcalc/types';\n\nreturn { exported: typeof DeriveAntiderivativeOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-derivederivativeoptions",
              "groupId": "fastcalc-types-options",
              "name": "DeriveDerivativeOptions",
              "title": "DeriveDerivativeOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DeriveDerivativeOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { DeriveDerivativeOptions } from 'fastcalc/types';\n\nreturn { exported: typeof DeriveDerivativeOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-explogequationoptions",
              "groupId": "fastcalc-types-options",
              "name": "ExpLogEquationOptions",
              "title": "ExpLogEquationOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExpLogEquationOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ExpLogEquationOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ExpLogEquationOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-exploginequalityoptions",
              "groupId": "fastcalc-types-options",
              "name": "ExpLogInequalityOptions",
              "title": "ExpLogInequalityOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExpLogInequalityOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ExpLogInequalityOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ExpLogInequalityOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-globalsetupoptions",
              "groupId": "fastcalc-types-options",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetupOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastcalc/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-graphtransformspec",
              "groupId": "fastcalc-types-options",
              "name": "GraphTransformSpec",
              "title": "GraphTransformSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphTransformSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphTransformSpec } from 'fastcalc/types';\n\nreturn { exported: typeof GraphTransformSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-inequalityproofmethod",
              "groupId": "fastcalc-types-options",
              "name": "InequalityProofMethod",
              "title": "InequalityProofMethod (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { InequalityProofMethod } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { InequalityProofMethod } from 'fastcalc/types';\n\nreturn { exported: typeof InequalityProofMethod, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-inequalitytemplatespec",
              "groupId": "fastcalc-types-options",
              "name": "InequalityTemplateSpec",
              "title": "InequalityTemplateSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { InequalityTemplateSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { InequalityTemplateSpec } from 'fastcalc/types';\n\nreturn { exported: typeof InequalityTemplateSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-integralequationmode",
              "groupId": "fastcalc-types-options",
              "name": "IntegralEquationMode",
              "title": "IntegralEquationMode (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntegralEquationMode } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { IntegralEquationMode } from 'fastcalc/types';\n\nreturn { exported: typeof IntegralEquationMode, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-intervalsetinput",
              "groupId": "fastcalc-types-options",
              "name": "IntervalSetInput",
              "title": "IntervalSetInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntervalSetInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { IntervalSetInput } from 'fastcalc/types';\n\nreturn { exported: typeof IntervalSetInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearconstraintinput",
              "groupId": "fastcalc-types-options",
              "name": "LinearConstraintInput",
              "title": "LinearConstraintInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearConstraintInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearConstraintInput } from 'fastcalc/types';\n\nreturn { exported: typeof LinearConstraintInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearfeasibleregionoptions",
              "groupId": "fastcalc-types-options",
              "name": "LinearFeasibleRegionOptions",
              "title": "LinearFeasibleRegionOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearFeasibleRegionOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearFeasibleRegionOptions } from 'fastcalc/types';\n\nreturn { exported: typeof LinearFeasibleRegionOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearhalfplanespec",
              "groupId": "fastcalc-types-options",
              "name": "LinearHalfPlaneSpec",
              "title": "LinearHalfPlaneSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearHalfPlaneSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearHalfPlaneSpec } from 'fastcalc/types';\n\nreturn { exported: typeof LinearHalfPlaneSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearobjectiveinput",
              "groupId": "fastcalc-types-options",
              "name": "LinearObjectiveInput",
              "title": "LinearObjectiveInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearObjectiveInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearObjectiveInput } from 'fastcalc/types';\n\nreturn { exported: typeof LinearObjectiveInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearprogram2doptions",
              "groupId": "fastcalc-types-options",
              "name": "LinearProgram2DOptions",
              "title": "LinearProgram2DOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearProgram2DOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearProgram2DOptions } from 'fastcalc/types';\n\nreturn { exported: typeof LinearProgram2DOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearprogram2dspec",
              "groupId": "fastcalc-types-options",
              "name": "LinearProgram2DSpec",
              "title": "LinearProgram2DSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearProgram2DSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearProgram2DSpec } from 'fastcalc/types';\n\nreturn { exported: typeof LinearProgram2DSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearsystemmatrixspec",
              "groupId": "fastcalc-types-options",
              "name": "LinearSystemMatrixSpec",
              "title": "LinearSystemMatrixSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearSystemMatrixSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearSystemMatrixSpec } from 'fastcalc/types';\n\nreturn { exported: typeof LinearSystemMatrixSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-lineparabolainput",
              "groupId": "fastcalc-types-options",
              "name": "LineParabolaInput",
              "title": "LineParabolaInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LineParabolaInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LineParabolaInput } from 'fastcalc/types';\n\nreturn { exported: typeof LineParabolaInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-lineparabolaoptions",
              "groupId": "fastcalc-types-options",
              "name": "LineParabolaOptions",
              "title": "LineParabolaOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LineParabolaOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LineParabolaOptions } from 'fastcalc/types';\n\nreturn { exported: typeof LineParabolaOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-numberinput",
              "groupId": "fastcalc-types-options",
              "name": "NumberInput",
              "title": "NumberInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NumberInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { NumberInput } from 'fastcalc/types';\n\nreturn { exported: typeof NumberInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-parametriccalculusmode",
              "groupId": "fastcalc-types-options",
              "name": "ParametricCalculusMode",
              "title": "ParametricCalculusMode (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ParametricCalculusMode } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ParametricCalculusMode } from 'fastcalc/types';\n\nreturn { exported: typeof ParametricCalculusMode, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-parametriccalculusspec",
              "groupId": "fastcalc-types-options",
              "name": "ParametricCalculusSpec",
              "title": "ParametricCalculusSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ParametricCalculusSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ParametricCalculusSpec } from 'fastcalc/types';\n\nreturn { exported: typeof ParametricCalculusSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-polynomialinput",
              "groupId": "fastcalc-types-options",
              "name": "PolynomialInput",
              "title": "PolynomialInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolynomialInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PolynomialInput } from 'fastcalc/types';\n\nreturn { exported: typeof PolynomialInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-progressionoptions",
              "groupId": "fastcalc-types-options",
              "name": "ProgressionOptions",
              "title": "ProgressionOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProgressionOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ProgressionOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ProgressionOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-progressionspec",
              "groupId": "fastcalc-types-options",
              "name": "ProgressionSpec",
              "title": "ProgressionSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProgressionSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ProgressionSpec } from 'fastcalc/types';\n\nreturn { exported: typeof ProgressionSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-quadraticsignconditioninput",
              "groupId": "fastcalc-types-options",
              "name": "QuadraticSignConditionInput",
              "title": "QuadraticSignConditionInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { QuadraticSignConditionInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { QuadraticSignConditionInput } from 'fastcalc/types';\n\nreturn { exported: typeof QuadraticSignConditionInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-quadraticsignconditionoptions",
              "groupId": "fastcalc-types-options",
              "name": "QuadraticSignConditionOptions",
              "title": "QuadraticSignConditionOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { QuadraticSignConditionOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { QuadraticSignConditionOptions } from 'fastcalc/types';\n\nreturn { exported: typeof QuadraticSignConditionOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-quadraticspec",
              "groupId": "fastcalc-types-options",
              "name": "QuadraticSpec",
              "title": "QuadraticSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { QuadraticSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { QuadraticSpec } from 'fastcalc/types';\n\nreturn { exported: typeof QuadraticSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-rangeanalysismethod",
              "groupId": "fastcalc-types-options",
              "name": "RangeAnalysisMethod",
              "title": "RangeAnalysisMethod (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RangeAnalysisMethod } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { RangeAnalysisMethod } from 'fastcalc/types';\n\nreturn { exported: typeof RangeAnalysisMethod, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-realintervalinput",
              "groupId": "fastcalc-types-options",
              "name": "RealIntervalInput",
              "title": "RealIntervalInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RealIntervalInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { RealIntervalInput } from 'fastcalc/types';\n\nreturn { exported: typeof RealIntervalInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sceneoptions",
              "groupId": "fastcalc-types-options",
              "name": "SceneOptions",
              "title": "SceneOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SceneOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SceneOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequenceanalysisoptions",
              "groupId": "fastcalc-types-options",
              "name": "SequenceAnalysisOptions",
              "title": "SequenceAnalysisOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceAnalysisOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceAnalysisOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceAnalysisOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequencemode",
              "groupId": "fastcalc-types-options",
              "name": "SequenceMode",
              "title": "SequenceMode (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceMode } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceMode } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceMode, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequenceprogressionspec",
              "groupId": "fastcalc-types-options",
              "name": "SequenceProgressionSpec",
              "title": "SequenceProgressionSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceProgressionSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceProgressionSpec } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceProgressionSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequencerecurrenceindexconvention",
              "groupId": "fastcalc-types-options",
              "name": "SequenceRecurrenceIndexConvention",
              "title": "SequenceRecurrenceIndexConvention (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceRecurrenceIndexConvention } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceRecurrenceIndexConvention } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceRecurrenceIndexConvention, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequencerecurrencespec",
              "groupId": "fastcalc-types-options",
              "name": "SequenceRecurrenceSpec",
              "title": "SequenceRecurrenceSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceRecurrenceSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceRecurrenceSpec } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceRecurrenceSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequencespec",
              "groupId": "fastcalc-types-options",
              "name": "SequenceSpec",
              "title": "SequenceSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceSpec } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-simplifyradicaloptions",
              "groupId": "fastcalc-types-options",
              "name": "SimplifyRadicalOptions",
              "title": "SimplifyRadicalOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SimplifyRadicalOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SimplifyRadicalOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SimplifyRadicalOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-solveequationoptions",
              "groupId": "fastcalc-types-options",
              "name": "SolveEquationOptions",
              "title": "SolveEquationOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveEquationOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SolveEquationOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SolveEquationOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-solveinequalityoptions",
              "groupId": "fastcalc-types-options",
              "name": "SolveInequalityOptions",
              "title": "SolveInequalityOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveInequalityOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SolveInequalityOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SolveInequalityOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-solveintegralequationoptions",
              "groupId": "fastcalc-types-options",
              "name": "SolveIntegralEquationOptions",
              "title": "SolveIntegralEquationOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveIntegralEquationOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SolveIntegralEquationOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SolveIntegralEquationOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-solveintegralequationspec",
              "groupId": "fastcalc-types-options",
              "name": "SolveIntegralEquationSpec",
              "title": "SolveIntegralEquationSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveIntegralEquationSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SolveIntegralEquationSpec } from 'fastcalc/types';\n\nreturn { exported: typeof SolveIntegralEquationSpec, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-solveparametriccalculusoptions",
              "groupId": "fastcalc-types-options",
              "name": "SolveParametricCalculusOptions",
              "title": "SolveParametricCalculusOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveParametricCalculusOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SolveParametricCalculusOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SolveParametricCalculusOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-solvesystemoptions",
              "groupId": "fastcalc-types-options",
              "name": "SolveSystemOptions",
              "title": "SolveSystemOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveSystemOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SolveSystemOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SolveSystemOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-solvetangentlinesoptions",
              "groupId": "fastcalc-types-options",
              "name": "SolveTangentLinesOptions",
              "title": "SolveTangentLinesOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveTangentLinesOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SolveTangentLinesOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SolveTangentLinesOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-svgrenderoptions",
              "groupId": "fastcalc-types-options",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-tableoptions",
              "groupId": "fastcalc-types-options",
              "name": "TableOptions",
              "title": "TableOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TableOptions } from 'fastcalc/types';\n\nreturn { exported: typeof TableOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-tangentlinemode",
              "groupId": "fastcalc-types-options",
              "name": "TangentLineMode",
              "title": "TangentLineMode (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TangentLineMode } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TangentLineMode } from 'fastcalc/types';\n\nreturn { exported: typeof TangentLineMode, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-transforminput",
              "groupId": "fastcalc-types-options",
              "name": "TransformInput",
              "title": "TransformInput (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TransformInput } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TransformInput } from 'fastcalc/types';\n\nreturn { exported: typeof TransformInput, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-trigequationoptions",
              "groupId": "fastcalc-types-options",
              "name": "TrigEquationOptions",
              "title": "TrigEquationOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrigEquationOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TrigEquationOptions } from 'fastcalc/types';\n\nreturn { exported: typeof TrigEquationOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-trigtransformmode",
              "groupId": "fastcalc-types-options",
              "name": "TrigTransformMode",
              "title": "TrigTransformMode (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrigTransformMode } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TrigTransformMode } from 'fastcalc/types';\n\nreturn { exported: typeof TrigTransformMode, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-trigtransformoptions",
              "groupId": "fastcalc-types-options",
              "name": "TrigTransformOptions",
              "title": "TrigTransformOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrigTransformOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TrigTransformOptions } from 'fastcalc/types';\n\nreturn { exported: typeof TrigTransformOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-verifyinequalityoptions",
              "groupId": "fastcalc-types-options",
              "name": "VerifyInequalityOptions",
              "title": "VerifyInequalityOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VerifyInequalityOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { VerifyInequalityOptions } from 'fastcalc/types';\n\nreturn { exported: typeof VerifyInequalityOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-verifyintermediatevalueoptions",
              "groupId": "fastcalc-types-options",
              "name": "VerifyIntermediateValueOptions",
              "title": "VerifyIntermediateValueOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VerifyIntermediateValueOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { VerifyIntermediateValueOptions } from 'fastcalc/types';\n\nreturn { exported: typeof VerifyIntermediateValueOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-viewportoptions",
              "groupId": "fastcalc-types-options",
              "name": "ViewportOptions",
              "title": "ViewportOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ViewportOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ViewportOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ViewportOptions, from: 'fastcalc/types' };"
            }
          ]
        },
        {
          "id": "fastcalc-types-models-results",
          "name": "7b. Mô hình Lõi, Kết quả & Payload",
          "description": "Thực thể dữ liệu/toán học lõi, kiểu Result, Payload, Summary, Report và Cache.",
          "items": [
            {
              "id": "fastcalc-algebraicextremumresult",
              "groupId": "fastcalc-types-models-results",
              "name": "AlgebraicExtremumResult",
              "title": "AlgebraicExtremumResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AlgebraicExtremumResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { AlgebraicExtremumResult } from 'fastcalc/types';\n\nreturn { exported: typeof AlgebraicExtremumResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-angleconversionunit",
              "groupId": "fastcalc-types-models-results",
              "name": "AngleConversionUnit",
              "title": "AngleConversionUnit (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AngleConversionUnit } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { AngleConversionUnit } from 'fastcalc/types';\n\nreturn { exported: typeof AngleConversionUnit, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-antiderivativeresult",
              "groupId": "fastcalc-types-models-results",
              "name": "AntiderivativeResult",
              "title": "AntiderivativeResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AntiderivativeResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { AntiderivativeResult } from 'fastcalc/types';\n\nreturn { exported: typeof AntiderivativeResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-baseentity",
              "groupId": "fastcalc-types-models-results",
              "name": "BaseEntity",
              "title": "BaseEntity (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BaseEntity } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { BaseEntity } from 'fastcalc/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-bigrat",
              "groupId": "fastcalc-types-models-results",
              "name": "BigRat",
              "title": "BigRat (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRat } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { BigRat } from 'fastcalc/types';\n\nreturn { exported: typeof BigRat, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-bounds",
              "groupId": "fastcalc-types-models-results",
              "name": "Bounds",
              "title": "Bounds (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Bounds } from 'fastcalc/types';\n\nreturn { exported: typeof Bounds, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-circleprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CirclePrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CirclePrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-complexanalysisresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ComplexAnalysisResult",
              "title": "ComplexAnalysisResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComplexAnalysisResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComplexAnalysisResult } from 'fastcalc/types';\n\nreturn { exported: typeof ComplexAnalysisResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-complexlocusextremumitem",
              "groupId": "fastcalc-types-models-results",
              "name": "ComplexLocusExtremumItem",
              "title": "ComplexLocusExtremumItem (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComplexLocusExtremumItem } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComplexLocusExtremumItem } from 'fastcalc/types';\n\nreturn { exported: typeof ComplexLocusExtremumItem, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-complexlocusresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ComplexLocusResult",
              "title": "ComplexLocusResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComplexLocusResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComplexLocusResult } from 'fastcalc/types';\n\nreturn { exported: typeof ComplexLocusResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-complexlocustype",
              "groupId": "fastcalc-types-models-results",
              "name": "ComplexLocusType",
              "title": "ComplexLocusType (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComplexLocusType } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComplexLocusType } from 'fastcalc/types';\n\nreturn { exported: typeof ComplexLocusType, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-complexnumberresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ComplexNumberResult",
              "title": "ComplexNumberResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComplexNumberResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComplexNumberResult } from 'fastcalc/types';\n\nreturn { exported: typeof ComplexNumberResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-complexoperationkind",
              "groupId": "fastcalc-types-models-results",
              "name": "ComplexOperationKind",
              "title": "ComplexOperationKind (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComplexOperationKind } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ComplexOperationKind } from 'fastcalc/types';\n\nreturn { exported: typeof ComplexOperationKind, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-coniclineequation",
              "groupId": "fastcalc-types-models-results",
              "name": "ConicLineEquation",
              "title": "ConicLineEquation (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConicLineEquation } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ConicLineEquation } from 'fastcalc/types';\n\nreturn { exported: typeof ConicLineEquation, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-contextstore",
              "groupId": "fastcalc-types-models-results",
              "name": "ContextStore",
              "title": "ContextStore (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextStore } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextStore } from 'fastcalc/types';\n\nreturn { exported: typeof ContextStore, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-continuousdistributionfamily",
              "groupId": "fastcalc-types-models-results",
              "name": "ContinuousDistributionFamily",
              "title": "ContinuousDistributionFamily (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContinuousDistributionFamily } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ContinuousDistributionFamily } from 'fastcalc/types';\n\nreturn { exported: typeof ContinuousDistributionFamily, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-continuousdistributionresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ContinuousDistributionResult",
              "title": "ContinuousDistributionResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContinuousDistributionResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ContinuousDistributionResult } from 'fastcalc/types';\n\nreturn { exported: typeof ContinuousDistributionResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-convertangledms",
              "groupId": "fastcalc-types-models-results",
              "name": "ConvertAngleDms",
              "title": "ConvertAngleDms (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConvertAngleDms } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ConvertAngleDms } from 'fastcalc/types';\n\nreturn { exported: typeof ConvertAngleDms, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-convertangleresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ConvertAngleResult",
              "title": "ConvertAngleResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConvertAngleResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ConvertAngleResult } from 'fastcalc/types';\n\nreturn { exported: typeof ConvertAngleResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-convertangletrigvalues",
              "groupId": "fastcalc-types-models-results",
              "name": "ConvertAngleTrigValues",
              "title": "ConvertAngleTrigValues (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConvertAngleTrigValues } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ConvertAngleTrigValues } from 'fastcalc/types';\n\nreturn { exported: typeof ConvertAngleTrigValues, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-coord2dresult",
              "groupId": "fastcalc-types-models-results",
              "name": "Coord2DResult",
              "title": "Coord2DResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Coord2DResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Coord2DResult } from 'fastcalc/types';\n\nreturn { exported: typeof Coord2DResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-coreentitykind",
              "groupId": "fastcalc-types-models-results",
              "name": "CoreEntityKind",
              "title": "CoreEntityKind (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CoreEntityKind } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CoreEntityKind } from 'fastcalc/types';\n\nreturn { exported: typeof CoreEntityKind, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-crosssectionshape",
              "groupId": "fastcalc-types-models-results",
              "name": "CrossSectionShape",
              "title": "CrossSectionShape (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CrossSectionShape } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CrossSectionShape } from 'fastcalc/types';\n\nreturn { exported: typeof CrossSectionShape, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-crosssectionvolumeresult",
              "groupId": "fastcalc-types-models-results",
              "name": "CrossSectionVolumeResult",
              "title": "CrossSectionVolumeResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CrossSectionVolumeResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CrossSectionVolumeResult } from 'fastcalc/types';\n\nreturn { exported: typeof CrossSectionVolumeResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-derivativeresult",
              "groupId": "fastcalc-types-models-results",
              "name": "DerivativeResult",
              "title": "DerivativeResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DerivativeResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { DerivativeResult } from 'fastcalc/types';\n\nreturn { exported: typeof DerivativeResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-differentialresult",
              "groupId": "fastcalc-types-models-results",
              "name": "DifferentialResult",
              "title": "DifferentialResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DifferentialResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { DifferentialResult } from 'fastcalc/types';\n\nreturn { exported: typeof DifferentialResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-domaincondition",
              "groupId": "fastcalc-types-models-results",
              "name": "DomainCondition",
              "title": "DomainCondition (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DomainCondition } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { DomainCondition } from 'fastcalc/types';\n\nreturn { exported: typeof DomainCondition, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-domainconditionkind",
              "groupId": "fastcalc-types-models-results",
              "name": "DomainConditionKind",
              "title": "DomainConditionKind (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DomainConditionKind } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { DomainConditionKind } from 'fastcalc/types';\n\nreturn { exported: typeof DomainConditionKind, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-equationsolutionstatus",
              "groupId": "fastcalc-types-models-results",
              "name": "EquationSolutionStatus",
              "title": "EquationSolutionStatus (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EquationSolutionStatus } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { EquationSolutionStatus } from 'fastcalc/types';\n\nreturn { exported: typeof EquationSolutionStatus, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-equationsolveresult",
              "groupId": "fastcalc-types-models-results",
              "name": "EquationSolveResult",
              "title": "EquationSolveResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EquationSolveResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { EquationSolveResult } from 'fastcalc/types';\n\nreturn { exported: typeof EquationSolveResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-equationtype",
              "groupId": "fastcalc-types-models-results",
              "name": "EquationType",
              "title": "EquationType (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EquationType } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { EquationType } from 'fastcalc/types';\n\nreturn { exported: typeof EquationType, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-equationvietaresult",
              "groupId": "fastcalc-types-models-results",
              "name": "EquationVietaResult",
              "title": "EquationVietaResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EquationVietaResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { EquationVietaResult } from 'fastcalc/types';\n\nreturn { exported: typeof EquationVietaResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-exactevalresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ExactEvalResult",
              "title": "ExactEvalResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExactEvalResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ExactEvalResult } from 'fastcalc/types';\n\nreturn { exported: typeof ExactEvalResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-exactscalar",
              "groupId": "fastcalc-types-models-results",
              "name": "ExactScalar",
              "title": "ExactScalar (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExactScalar } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ExactScalar } from 'fastcalc/types';\n\nreturn { exported: typeof ExactScalar, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-explogequationresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ExpLogEquationResult",
              "title": "ExpLogEquationResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExpLogEquationResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ExpLogEquationResult } from 'fastcalc/types';\n\nreturn { exported: typeof ExpLogEquationResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-explogequationtype",
              "groupId": "fastcalc-types-models-results",
              "name": "ExpLogEquationType",
              "title": "ExpLogEquationType (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExpLogEquationType } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ExpLogEquationType } from 'fastcalc/types';\n\nreturn { exported: typeof ExpLogEquationType, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-exploginequalityresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ExpLogInequalityResult",
              "title": "ExpLogInequalityResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExpLogInequalityResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ExpLogInequalityResult } from 'fastcalc/types';\n\nreturn { exported: typeof ExpLogInequalityResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-extremumboundresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ExtremumBoundResult",
              "title": "ExtremumBoundResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExtremumBoundResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ExtremumBoundResult } from 'fastcalc/types';\n\nreturn { exported: typeof ExtremumBoundResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-feasibleregionstatus",
              "groupId": "fastcalc-types-models-results",
              "name": "FeasibleRegionStatus",
              "title": "FeasibleRegionStatus (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FeasibleRegionStatus } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { FeasibleRegionStatus } from 'fastcalc/types';\n\nreturn { exported: typeof FeasibleRegionStatus, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-hittestresult",
              "groupId": "fastcalc-types-models-results",
              "name": "HitTestResult",
              "title": "HitTestResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { HitTestResult } from 'fastcalc/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-identifier",
              "groupId": "fastcalc-types-models-results",
              "name": "Identifier",
              "title": "Identifier (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Identifier } from 'fastcalc/types';\n\nreturn { exported: typeof Identifier, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-implicitanalysisresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ImplicitAnalysisResult",
              "title": "ImplicitAnalysisResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ImplicitAnalysisResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ImplicitAnalysisResult } from 'fastcalc/types';\n\nreturn { exported: typeof ImplicitAnalysisResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-implicittangentinfo",
              "groupId": "fastcalc-types-models-results",
              "name": "ImplicitTangentInfo",
              "title": "ImplicitTangentInfo (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ImplicitTangentInfo } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ImplicitTangentInfo } from 'fastcalc/types';\n\nreturn { exported: typeof ImplicitTangentInfo, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-inequalitysignsegment",
              "groupId": "fastcalc-types-models-results",
              "name": "InequalitySignSegment",
              "title": "InequalitySignSegment (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { InequalitySignSegment } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { InequalitySignSegment } from 'fastcalc/types';\n\nreturn { exported: typeof InequalitySignSegment, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-inequalitysolveresult",
              "groupId": "fastcalc-types-models-results",
              "name": "InequalitySolveResult",
              "title": "InequalitySolveResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { InequalitySolveResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { InequalitySolveResult } from 'fastcalc/types';\n\nreturn { exported: typeof InequalitySolveResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-integralequationresult",
              "groupId": "fastcalc-types-models-results",
              "name": "IntegralEquationResult",
              "title": "IntegralEquationResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntegralEquationResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { IntegralEquationResult } from 'fastcalc/types';\n\nreturn { exported: typeof IntegralEquationResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-intermediatevalueresult",
              "groupId": "fastcalc-types-models-results",
              "name": "IntermediateValueResult",
              "title": "IntermediateValueResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntermediateValueResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { IntermediateValueResult } from 'fastcalc/types';\n\nreturn { exported: typeof IntermediateValueResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-intervalcontinuityresult",
              "groupId": "fastcalc-types-models-results",
              "name": "IntervalContinuityResult",
              "title": "IntervalContinuityResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntervalContinuityResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { IntervalContinuityResult } from 'fastcalc/types';\n\nreturn { exported: typeof IntervalContinuityResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-intervaldiscontinuitypoint",
              "groupId": "fastcalc-types-models-results",
              "name": "IntervalDiscontinuityPoint",
              "title": "IntervalDiscontinuityPoint (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntervalDiscontinuityPoint } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { IntervalDiscontinuityPoint } from 'fastcalc/types';\n\nreturn { exported: typeof IntervalDiscontinuityPoint, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-intervalopkind",
              "groupId": "fastcalc-types-models-results",
              "name": "IntervalOpKind",
              "title": "IntervalOpKind (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntervalOpKind } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { IntervalOpKind } from 'fastcalc/types';\n\nreturn { exported: typeof IntervalOpKind, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-intervalsetentity",
              "groupId": "fastcalc-types-models-results",
              "name": "IntervalSetEntity",
              "title": "IntervalSetEntity (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IntervalSetEntity } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { IntervalSetEntity } from 'fastcalc/types';\n\nreturn { exported: typeof IntervalSetEntity, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-legenditem",
              "groupId": "fastcalc-types-models-results",
              "name": "LegendItem",
              "title": "LegendItem (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LegendItem } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LegendItem } from 'fastcalc/types';\n\nreturn { exported: typeof LegendItem, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearconstraintop",
              "groupId": "fastcalc-types-models-results",
              "name": "LinearConstraintOp",
              "title": "LinearConstraintOp (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearConstraintOp } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearConstraintOp } from 'fastcalc/types';\n\nreturn { exported: typeof LinearConstraintOp, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearfeasibleedge",
              "groupId": "fastcalc-types-models-results",
              "name": "LinearFeasibleEdge",
              "title": "LinearFeasibleEdge (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearFeasibleEdge } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearFeasibleEdge } from 'fastcalc/types';\n\nreturn { exported: typeof LinearFeasibleEdge, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearfeasibleregionresult",
              "groupId": "fastcalc-types-models-results",
              "name": "LinearFeasibleRegionResult",
              "title": "LinearFeasibleRegionResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearFeasibleRegionResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearFeasibleRegionResult } from 'fastcalc/types';\n\nreturn { exported: typeof LinearFeasibleRegionResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearprogram2dresult",
              "groupId": "fastcalc-types-models-results",
              "name": "LinearProgram2DResult",
              "title": "LinearProgram2DResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearProgram2DResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearProgram2DResult } from 'fastcalc/types';\n\nreturn { exported: typeof LinearProgram2DResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearprogramgoal",
              "groupId": "fastcalc-types-models-results",
              "name": "LinearProgramGoal",
              "title": "LinearProgramGoal (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearProgramGoal } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearProgramGoal } from 'fastcalc/types';\n\nreturn { exported: typeof LinearProgramGoal, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearprogramoptimum",
              "groupId": "fastcalc-types-models-results",
              "name": "LinearProgramOptimum",
              "title": "LinearProgramOptimum (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearProgramOptimum } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearProgramOptimum } from 'fastcalc/types';\n\nreturn { exported: typeof LinearProgramOptimum, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearprogramstatus",
              "groupId": "fastcalc-types-models-results",
              "name": "LinearProgramStatus",
              "title": "LinearProgramStatus (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearProgramStatus } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearProgramStatus } from 'fastcalc/types';\n\nreturn { exported: typeof LinearProgramStatus, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearrecessionray",
              "groupId": "fastcalc-types-models-results",
              "name": "LinearRecessionRay",
              "title": "LinearRecessionRay (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearRecessionRay } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearRecessionRay } from 'fastcalc/types';\n\nreturn { exported: typeof LinearRecessionRay, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-linearvertexevaluation",
              "groupId": "fastcalc-types-models-results",
              "name": "LinearVertexEvaluation",
              "title": "LinearVertexEvaluation (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearVertexEvaluation } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinearVertexEvaluation } from 'fastcalc/types';\n\nreturn { exported: typeof LinearVertexEvaluation, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-lineparabolaparamanalysis",
              "groupId": "fastcalc-types-models-results",
              "name": "LineParabolaParamAnalysis",
              "title": "LineParabolaParamAnalysis (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LineParabolaParamAnalysis } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LineParabolaParamAnalysis } from 'fastcalc/types';\n\nreturn { exported: typeof LineParabolaParamAnalysis, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-lineparabolaparamtangentcase",
              "groupId": "fastcalc-types-models-results",
              "name": "LineParabolaParamTangentCase",
              "title": "LineParabolaParamTangentCase (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LineParabolaParamTangentCase } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LineParabolaParamTangentCase } from 'fastcalc/types';\n\nreturn { exported: typeof LineParabolaParamTangentCase, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-lineparabolarelation",
              "groupId": "fastcalc-types-models-results",
              "name": "LineParabolaRelation",
              "title": "LineParabolaRelation (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LineParabolaRelation } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LineParabolaRelation } from 'fastcalc/types';\n\nreturn { exported: typeof LineParabolaRelation, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-lineparabolaresult",
              "groupId": "fastcalc-types-models-results",
              "name": "LineParabolaResult",
              "title": "LineParabolaResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LineParabolaResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LineParabolaResult } from 'fastcalc/types';\n\nreturn { exported: typeof LineParabolaResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-lineprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "LinePrimitive",
              "title": "LinePrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinePrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinePrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof LinePrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-mathvalue",
              "groupId": "fastcalc-types-models-results",
              "name": "MathValue",
              "title": "MathValue (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MathValue } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { MathValue } from 'fastcalc/types';\n\nreturn { exported: typeof MathValue, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-numberclassificationresult",
              "groupId": "fastcalc-types-models-results",
              "name": "NumberClassificationResult",
              "title": "NumberClassificationResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NumberClassificationResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { NumberClassificationResult } from 'fastcalc/types';\n\nreturn { exported: typeof NumberClassificationResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-numbersetid",
              "groupId": "fastcalc-types-models-results",
              "name": "NumberSetId",
              "title": "NumberSetId (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NumberSetId } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { NumberSetId } from 'fastcalc/types';\n\nreturn { exported: typeof NumberSetId, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-parametriccalculuscase",
              "groupId": "fastcalc-types-models-results",
              "name": "ParametricCalculusCase",
              "title": "ParametricCalculusCase (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ParametricCalculusCase } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ParametricCalculusCase } from 'fastcalc/types';\n\nreturn { exported: typeof ParametricCalculusCase, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-parametriccalculusresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ParametricCalculusResult",
              "title": "ParametricCalculusResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ParametricCalculusResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ParametricCalculusResult } from 'fastcalc/types';\n\nreturn { exported: typeof ParametricCalculusResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-payload",
              "groupId": "fastcalc-types-models-results",
              "name": "Payload",
              "title": "Payload (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Payload } from 'fastcalc/types';\n\nreturn { exported: typeof Payload, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-periodcomponentsummary",
              "groupId": "fastcalc-types-models-results",
              "name": "PeriodComponentSummary",
              "title": "PeriodComponentSummary (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PeriodComponentSummary } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PeriodComponentSummary } from 'fastcalc/types';\n\nreturn { exported: typeof PeriodComponentSummary, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-periodresult",
              "groupId": "fastcalc-types-models-results",
              "name": "PeriodResult",
              "title": "PeriodResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PeriodResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PeriodResult } from 'fastcalc/types';\n\nreturn { exported: typeof PeriodResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-point2d",
              "groupId": "fastcalc-types-models-results",
              "name": "Point2D",
              "title": "Point2D (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Point2D } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Point2D } from 'fastcalc/types';\n\nreturn { exported: typeof Point2D, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-polaranalysisresult",
              "groupId": "fastcalc-types-models-results",
              "name": "PolarAnalysisResult",
              "title": "PolarAnalysisResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolarAnalysisResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PolarAnalysisResult } from 'fastcalc/types';\n\nreturn { exported: typeof PolarAnalysisResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-polartangentinfo",
              "groupId": "fastcalc-types-models-results",
              "name": "PolarTangentInfo",
              "title": "PolarTangentInfo (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolarTangentInfo } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PolarTangentInfo } from 'fastcalc/types';\n\nreturn { exported: typeof PolarTangentInfo, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-polylineprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolylinePrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PolylinePrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-polynomialanalysisresult",
              "groupId": "fastcalc-types-models-results",
              "name": "PolynomialAnalysisResult",
              "title": "PolynomialAnalysisResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolynomialAnalysisResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PolynomialAnalysisResult } from 'fastcalc/types';\n\nreturn { exported: typeof PolynomialAnalysisResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-polynomialentity",
              "groupId": "fastcalc-types-models-results",
              "name": "PolynomialEntity",
              "title": "PolynomialEntity (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolynomialEntity } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PolynomialEntity } from 'fastcalc/types';\n\nreturn { exported: typeof PolynomialEntity, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-polynomialopkind",
              "groupId": "fastcalc-types-models-results",
              "name": "PolynomialOpKind",
              "title": "PolynomialOpKind (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolynomialOpKind } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PolynomialOpKind } from 'fastcalc/types';\n\nreturn { exported: typeof PolynomialOpKind, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-polynomialopresult",
              "groupId": "fastcalc-types-models-results",
              "name": "PolynomialOpResult",
              "title": "PolynomialOpResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolynomialOpResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PolynomialOpResult } from 'fastcalc/types';\n\nreturn { exported: typeof PolynomialOpResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-progressionbranch",
              "groupId": "fastcalc-types-models-results",
              "name": "ProgressionBranch",
              "title": "ProgressionBranch (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProgressionBranch } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ProgressionBranch } from 'fastcalc/types';\n\nreturn { exported: typeof ProgressionBranch, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-progressionresult",
              "groupId": "fastcalc-types-models-results",
              "name": "ProgressionResult",
              "title": "ProgressionResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProgressionResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ProgressionResult } from 'fastcalc/types';\n\nreturn { exported: typeof ProgressionResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-progressiontype",
              "groupId": "fastcalc-types-models-results",
              "name": "ProgressionType",
              "title": "ProgressionType (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProgressionType } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ProgressionType } from 'fastcalc/types';\n\nreturn { exported: typeof ProgressionType, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-quadraticdegeneratecase",
              "groupId": "fastcalc-types-models-results",
              "name": "QuadraticDegenerateCase",
              "title": "QuadraticDegenerateCase (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { QuadraticDegenerateCase } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { QuadraticDegenerateCase } from 'fastcalc/types';\n\nreturn { exported: typeof QuadraticDegenerateCase, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-quadraticsignconditionresult",
              "groupId": "fastcalc-types-models-results",
              "name": "QuadraticSignConditionResult",
              "title": "QuadraticSignConditionResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { QuadraticSignConditionResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { QuadraticSignConditionResult } from 'fastcalc/types';\n\nreturn { exported: typeof QuadraticSignConditionResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-quadraticsignrelation",
              "groupId": "fastcalc-types-models-results",
              "name": "QuadraticSignRelation",
              "title": "QuadraticSignRelation (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { QuadraticSignRelation } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { QuadraticSignRelation } from 'fastcalc/types';\n\nreturn { exported: typeof QuadraticSignRelation, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-quadraticsigntarget",
              "groupId": "fastcalc-types-models-results",
              "name": "QuadraticSignTarget",
              "title": "QuadraticSignTarget (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { QuadraticSignTarget } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { QuadraticSignTarget } from 'fastcalc/types';\n\nreturn { exported: typeof QuadraticSignTarget, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-radicalresult",
              "groupId": "fastcalc-types-models-results",
              "name": "RadicalResult",
              "title": "RadicalResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RadicalResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { RadicalResult } from 'fastcalc/types';\n\nreturn { exported: typeof RadicalResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-rangeresult",
              "groupId": "fastcalc-types-models-results",
              "name": "RangeResult",
              "title": "RangeResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RangeResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { RangeResult } from 'fastcalc/types';\n\nreturn { exported: typeof RangeResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-rationalfactor",
              "groupId": "fastcalc-types-models-results",
              "name": "RationalFactor",
              "title": "RationalFactor (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RationalFactor } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { RationalFactor } from 'fastcalc/types';\n\nreturn { exported: typeof RationalFactor, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-realinterval",
              "groupId": "fastcalc-types-models-results",
              "name": "RealInterval",
              "title": "RealInterval (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RealInterval } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { RealInterval } from 'fastcalc/types';\n\nreturn { exported: typeof RealInterval, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-rectprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "RectPrimitive",
              "title": "RectPrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RectPrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { RectPrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof RectPrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequenceanalysisresult",
              "groupId": "fastcalc-types-models-results",
              "name": "SequenceAnalysisResult",
              "title": "SequenceAnalysisResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceAnalysisResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceAnalysisResult } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceAnalysisResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequenceentity",
              "groupId": "fastcalc-types-models-results",
              "name": "SequenceEntity",
              "title": "SequenceEntity (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceEntity } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceEntity } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceEntity, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequencelimitresult",
              "groupId": "fastcalc-types-models-results",
              "name": "SequenceLimitResult",
              "title": "SequenceLimitResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceLimitResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceLimitResult } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceLimitResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequencelimitstatus",
              "groupId": "fastcalc-types-models-results",
              "name": "SequenceLimitStatus",
              "title": "SequenceLimitStatus (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceLimitStatus } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceLimitStatus } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceLimitStatus, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequencemonotonicity",
              "groupId": "fastcalc-types-models-results",
              "name": "SequenceMonotonicity",
              "title": "SequenceMonotonicity (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceMonotonicity } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceMonotonicity } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceMonotonicity, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sequencetarget",
              "groupId": "fastcalc-types-models-results",
              "name": "SequenceTarget",
              "title": "SequenceTarget (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SequenceTarget } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SequenceTarget } from 'fastcalc/types';\n\nreturn { exported: typeof SequenceTarget, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-simplifiedexpressionresult",
              "groupId": "fastcalc-types-models-results",
              "name": "SimplifiedExpressionResult",
              "title": "SimplifiedExpressionResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SimplifiedExpressionResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SimplifiedExpressionResult } from 'fastcalc/types';\n\nreturn { exported: typeof SimplifiedExpressionResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-symmetryaxisinfo",
              "groupId": "fastcalc-types-models-results",
              "name": "SymmetryAxisInfo",
              "title": "SymmetryAxisInfo (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SymmetryAxisInfo } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SymmetryAxisInfo } from 'fastcalc/types';\n\nreturn { exported: typeof SymmetryAxisInfo, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-symmetrycenterinfo",
              "groupId": "fastcalc-types-models-results",
              "name": "SymmetryCenterInfo",
              "title": "SymmetryCenterInfo (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SymmetryCenterInfo } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SymmetryCenterInfo } from 'fastcalc/types';\n\nreturn { exported: typeof SymmetryCenterInfo, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-systemsolveresult",
              "groupId": "fastcalc-types-models-results",
              "name": "SystemSolveResult",
              "title": "SystemSolveResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SystemSolveResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SystemSolveResult } from 'fastcalc/types';\n\nreturn { exported: typeof SystemSolveResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-systemtype",
              "groupId": "fastcalc-types-models-results",
              "name": "SystemType",
              "title": "SystemType (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SystemType } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SystemType } from 'fastcalc/types';\n\nreturn { exported: typeof SystemType, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-table",
              "groupId": "fastcalc-types-models-results",
              "name": "Table",
              "title": "Table (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Table } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Table } from 'fastcalc/types';\n\nreturn { exported: typeof Table, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-tangentlineitem",
              "groupId": "fastcalc-types-models-results",
              "name": "TangentLineItem",
              "title": "TangentLineItem (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TangentLineItem } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TangentLineItem } from 'fastcalc/types';\n\nreturn { exported: typeof TangentLineItem, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-tangentlinesresult",
              "groupId": "fastcalc-types-models-results",
              "name": "TangentLinesResult",
              "title": "TangentLinesResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TangentLinesResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TangentLinesResult } from 'fastcalc/types';\n\nreturn { exported: typeof TangentLinesResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-textprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "TextPrimitive",
              "title": "TextPrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TextPrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TextPrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof TextPrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-tickset",
              "groupId": "fastcalc-types-models-results",
              "name": "TickSet",
              "title": "TickSet (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TickSet } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TickSet } from 'fastcalc/types';\n\nreturn { exported: typeof TickSet, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-trigequationresult",
              "groupId": "fastcalc-types-models-results",
              "name": "TrigEquationResult",
              "title": "TrigEquationResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrigEquationResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TrigEquationResult } from 'fastcalc/types';\n\nreturn { exported: typeof TrigEquationResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-trigequationstatus",
              "groupId": "fastcalc-types-models-results",
              "name": "TrigEquationStatus",
              "title": "TrigEquationStatus (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrigEquationStatus } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TrigEquationStatus } from 'fastcalc/types';\n\nreturn { exported: typeof TrigEquationStatus, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-trigequationtype",
              "groupId": "fastcalc-types-models-results",
              "name": "TrigEquationType",
              "title": "TrigEquationType (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrigEquationType } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TrigEquationType } from 'fastcalc/types';\n\nreturn { exported: typeof TrigEquationType, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-trigsolutionfamily",
              "groupId": "fastcalc-types-models-results",
              "name": "TrigSolutionFamily",
              "title": "TrigSolutionFamily (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrigSolutionFamily } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TrigSolutionFamily } from 'fastcalc/types';\n\nreturn { exported: typeof TrigSolutionFamily, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-trigtransformresult",
              "groupId": "fastcalc-types-models-results",
              "name": "TrigTransformResult",
              "title": "TrigTransformResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrigTransformResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TrigTransformResult } from 'fastcalc/types';\n\nreturn { exported: typeof TrigTransformResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-variationmodelcolumn",
              "groupId": "fastcalc-types-models-results",
              "name": "VariationModelColumn",
              "title": "VariationModelColumn (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VariationModelColumn } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { VariationModelColumn } from 'fastcalc/types';\n\nreturn { exported: typeof VariationModelColumn, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-verifyinequalityresult",
              "groupId": "fastcalc-types-models-results",
              "name": "VerifyInequalityResult",
              "title": "VerifyInequalityResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VerifyInequalityResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { VerifyInequalityResult } from 'fastcalc/types';\n\nreturn { exported: typeof VerifyInequalityResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-vietasummary",
              "groupId": "fastcalc-types-models-results",
              "name": "VietaSummary",
              "title": "VietaSummary (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VietaSummary } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { VietaSummary } from 'fastcalc/types';\n\nreturn { exported: typeof VietaSummary, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-welfordstatsresult",
              "groupId": "fastcalc-types-models-results",
              "name": "WelfordStatsResult",
              "title": "WelfordStatsResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { WelfordStatsResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { WelfordStatsResult } from 'fastcalc/types';\n\nreturn { exported: typeof WelfordStatsResult, from: 'fastcalc/types' };"
            }
          ]
        },
        {
          "id": "fastcalc-types-graphics-theme",
          "name": "7c. Hợp đồng Đồ họa, SceneIR & Theme",
          "description": "Kiểu node SceneIR, driver/handle SVG & Canvas, tọa độ khung nhìn và cấu trúc Theme.",
          "items": [
            {
              "id": "fastcalc-angleunit",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "AngleUnit",
              "title": "AngleUnit (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AngleUnit } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { AngleUnit } from 'fastcalc/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-canvas2dcontextlike",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastcalc/types';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-canvaslike",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "CanvasLike",
              "title": "CanvasLike (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasLike } from 'fastcalc/types';\n\nreturn { exported: typeof CanvasLike, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-canvasrendersummary",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastcalc/types';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-coord2dexactpoint",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Coord2DExactPoint",
              "title": "Coord2DExactPoint (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Coord2DExactPoint } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Coord2DExactPoint } from 'fastcalc/types';\n\nreturn { exported: typeof Coord2DExactPoint, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-coord2dlinesummary",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Coord2DLineSummary",
              "title": "Coord2DLineSummary (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Coord2DLineSummary } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Coord2DLineSummary } from 'fastcalc/types';\n\nreturn { exported: typeof Coord2DLineSummary, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-latexlabel",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "LatexLabel",
              "title": "LatexLabel (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabel } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LatexLabel } from 'fastcalc/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-layer",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Layer",
              "title": "Layer (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Layer } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Layer } from 'fastcalc/types';\n\nreturn { exported: typeof Layer, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sceneir",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "SceneIR",
              "title": "SceneIR (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneIR } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SceneIR } from 'fastcalc/types';\n\nreturn { exported: typeof SceneIR, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sceneprimitive",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ScenePrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ScenePrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-stroke",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Stroke",
              "title": "Stroke (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Stroke } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Stroke } from 'fastcalc/types';\n\nreturn { exported: typeof Stroke, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-thememeta",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeMeta } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-themeslot",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "ThemeSlot",
              "title": "ThemeSlot (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlot } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSlot } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeSlot, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-themeslots",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSlots } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-viewport",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Viewport",
              "title": "Viewport (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Viewport } from 'fastcalc/types';\n\nreturn { exported: typeof Viewport, from: 'fastcalc/types' };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-internal",
      "scope": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastcalc-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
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
        }
      ]
    }
  ]
};
