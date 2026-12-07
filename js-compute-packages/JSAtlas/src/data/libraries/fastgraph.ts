import type { JsLibrary } from '../../types/atlas';

export const fastgraphLibrary: JsLibrary = {
  "id": "fastgraph",
  "name": "FastGraph",
  "packageName": "fastgraph",
  "version": "2.0.0",
  "description": "Lý thuyết đồ thị số học chính xác, hình học rời rạc, sinh đề thi THPT 2025+ và driver SVG/Canvas.",
  "majorGroups": [
    {
      "id": "fastgraph-pillar-config",
      "scope": "public",
      "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
      "description": "Khởi tạo workspace/context/registry, phiên bản và cấu hình toàn cục.",
      "groups": [
        {
          "id": "fastgraph-config-context",
          "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
          "description": "Khởi tạo workspace/context/registry, phiên bản, cấu hình và metadata.",
          "items": [
            {
              "id": "fastgraph-configureglobal",
              "groupId": "fastgraph-config-context",
              "name": "configureGlobal",
              "title": "configureGlobal (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastgraph';\n\nconst updated = configureGlobal({ locale: 'vi', tolerance: 1e-6, theme: 'nordic-textbook' });\nreturn { locale: updated.locale, tolerance: getGlobalSetup().tolerance, theme: updated.theme };"
            },
            {
              "id": "fastgraph-createcontext",
              "groupId": "fastgraph-config-context",
              "name": "createContext",
              "title": "createContext (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createContext, createGraph } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst ws = createContext({ locale: 'vi' });\nconst g = createGraph('WeightedDiamond', {\n  vertices: ['N1', 'N2', 'N3', 'N4'],\n  edges: ['N1--N2/2', 'N2--N3/3', 'N3--N4/1', 'N1--N4/4', 'N1--N3/5'],\n}, ws);\nreturn { registered: ws.list(), edges: g.edgeCount, svgLength: renderSvg(g).length };"
            },
            {
              "id": "fastgraph-defaultcontext",
              "groupId": "fastgraph-config-context",
              "name": "defaultContext",
              "title": "defaultContext (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { defaultContext, createGraph } from 'fastgraph';\n\nconst g = createGraph('DefaultCtxStar', {\n  vertices: ['Hub', 'Leaf1', 'Leaf2', 'Leaf3'],\n  edges: ['Hub--Leaf1', 'Hub--Leaf2', 'Hub--Leaf3'],\n}, defaultContext);\nreturn { inDefault: defaultContext.has(g.id), vertexCount: g.vertexCount, edgeCount: g.edgeCount };"
            },
            {
              "id": "fastgraph-disjointset",
              "groupId": "fastgraph-config-context",
              "name": "DisjointSet",
              "title": "DisjointSet (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "summary": "Biểu tượng class thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DisjointSet } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { DisjointSet } from 'fastgraph';\n\nconst dsu = new DisjointSet(['A', 'B', 'C', 'D', 'E']);\ndsu.union('A', 'B');\ndsu.union('B', 'C');\ndsu.union('D', 'E');\nreturn { acConnected: dsu.connected('A', 'C'), adConnected: dsu.connected('A', 'D'), groupCount: dsu.groups().length, sizeOfA: dsu.size('A') };"
            },
            {
              "id": "fastgraph-fastgraphcontext",
              "groupId": "fastgraph-config-context",
              "name": "FastGraphContext",
              "title": "FastGraphContext (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "summary": "Biểu tượng class thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastGraphContext } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { FastGraphContext, createGraph } from 'fastgraph';\n\nconst ctx = new FastGraphContext({ locale: 'en' });\nconst g = createGraph('CycleFive', { vertices: ['C1', 'C2', 'C3', 'C4', 'C5'], edges: ['C1--C2', 'C2--C3', 'C3--C4', 'C4--C5', 'C5--C1'] }, ctx);\nreturn { storedIds: ctx.list(), hasCycleFive: ctx.has('CycleFive'), vertices: g.vertexCount };"
            },
            {
              "id": "fastgraph-getglobalsetup",
              "groupId": "fastgraph-config-context",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { getGlobalSetup } from 'fastgraph';\n\nconst setup = getGlobalSetup();\nreturn { locale: setup.locale, theme: setup.theme, tolerance: setup.tolerance };"
            },
            {
              "id": "fastgraph-minheap",
              "groupId": "fastgraph-config-context",
              "name": "MinHeap",
              "title": "MinHeap (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "summary": "Biểu tượng class thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MinHeap } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { MinHeap } from 'fastgraph';\n\nconst heap = new MinHeap((a, b) => a.weight - b.weight);\nheap.push({ edge: 'X-Y', weight: 7 });\nheap.push({ edge: 'P-Q', weight: 2 });\nheap.push({ edge: 'M-N', weight: 5 });\nconst first = heap.pop();\nreturn { minEdge: first.edge, minWeight: first.weight, nextWeight: heap.peek().weight };"
            },
            {
              "id": "fastgraph-minstdprng",
              "groupId": "fastgraph-config-context",
              "name": "MinstdPrng",
              "title": "MinstdPrng (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "summary": "Biểu tượng class thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MinstdPrng } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { MinstdPrng } from 'fastgraph';\n\nconst rng = new MinstdPrng(42);\nconst ints = [rng.nextIntRange(1, 10), rng.nextIntRange(1, 10), rng.nextIntRange(1, 10)];\nconst unit = Number(rng.next().toFixed(4));\nreturn { seed: 42, ints, unit };"
            },
            {
              "id": "fastgraph-requireversion",
              "groupId": "fastgraph-config-context",
              "name": "requireVersion",
              "title": "requireVersion (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { requireVersion, VERSION } from 'fastgraph';\n\nrequireVersion('2.0.0');\nreturn { requiredMin: '2.0.0', activeVersion: VERSION, compatible: true };"
            },
            {
              "id": "fastgraph-reserved-keywords",
              "groupId": "fastgraph-config-context",
              "name": "RESERVED_KEYWORDS",
              "title": "RESERVED_KEYWORDS (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RESERVED_KEYWORDS } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { RESERVED_KEYWORDS } from 'fastgraph';\n\nreturn { count: RESERVED_KEYWORDS.length, hasComplete: RESERVED_KEYWORDS.includes('complete'), sample: RESERVED_KEYWORDS.slice(0, 5) };"
            },
            {
              "id": "fastgraph-version",
              "groupId": "fastgraph-config-context",
              "name": "VERSION",
              "title": "VERSION (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { VERSION } from 'fastgraph';\n\nreturn { package: 'fastgraph', version: VERSION, major: Number(VERSION.split('.')[0]) };"
            },
            {
              "id": "fastgraph-version-date",
              "groupId": "fastgraph-config-context",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { VERSION_DATE } from 'fastgraph';\n\nreturn { releaseDate: VERSION_DATE, year: Number(VERSION_DATE.slice(0, 4)) };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-pillar-data",
      "scope": "public",
      "name": "2. Khởi tạo & Biến đổi Dữ liệu",
      "description": "Tạo thực thể, phân phối đặc biệt, biến đổi, lọc và quản lý trạng thái.",
      "groups": [
        {
          "id": "fastgraph-data-create",
          "name": "2a. Khởi tạo Đối tượng & Dữ liệu",
          "description": "Tạo thực thể hình học, hàm số, đồ thị và tập dữ liệu gốc.",
          "items": [
            {
              "id": "fastgraph-creategraph",
              "groupId": "fastgraph-data-create",
              "name": "createGraph",
              "title": "createGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGraph } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst g = createGraph('BridgeNet', {\n  directed: false,\n  vertices: ['S', 'A', 'B', 'T'],\n  edges: ['S--A/3', 'A--B/2', 'B--T/4', 'S--B/6'],\n});\nreturn { id: g.id, vertexCount: g.vertexCount, edgeCount: g.edgeCount, svgLen: renderSvg(g).length };"
            }
          ]
        },
        {
          "id": "fastgraph-data-special",
          "name": "2b. Dựng Hình Đặc biệt & Phân phối",
          "description": "Đối tượng dẫn xuất chuyên sâu: điểm đặc biệt tam giác, phép biến hình, phân phối xác suất.",
          "items": [
            {
              "id": "fastgraph-creategraphfrompoints",
              "groupId": "fastgraph-data-special",
              "name": "createGraphFromPoints",
              "title": "createGraphFromPoints (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGraphFromPoints } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraphFromPoints } from 'fastgraph';\n\nconst pts = [\n  { id: 'P1', x: 0, y: 0 },\n  { id: 'P2', x: 3, y: 0 },\n  { id: 'P3', x: 3, y: 4 },\n  { id: 'P4', x: 0, y: 4 },\n];\nconst g = createGraphFromPoints('RectKnn', pts, { connect: 'knn', k: 2, metric: 'euclidean' });\nreturn { id: g.id, vertexCount: g.vertexCount, edgeCount: g.edgeCount };"
            },
            {
              "id": "fastgraph-creategraphfromprufer",
              "groupId": "fastgraph-data-special",
              "name": "createGraphFromPrufer",
              "title": "createGraphFromPrufer (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGraphFromPrufer } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraphFromPrufer } from 'fastgraph';\n\nconst tree = createGraphFromPrufer('PruferTree6', [1, 1, 2, 4]);\nreturn { id: tree.id, vertexCount: tree.vertexCount, edgeCount: tree.edgeCount, vertices: tree.vertices.map((v) => v.id) };"
            }
          ]
        },
        {
          "id": "fastgraph-data-transform",
          "name": "2c. Biến đổi, Lọc & Trạng thái",
          "description": "Biến đổi, lọc, chuẩn hóa dữ liệu, quản lý metadata và trạng thái Context.",
          "items": [
            {
              "id": "fastgraph-toprufercode",
              "groupId": "fastgraph-data-transform",
              "name": "toPruferCode",
              "title": "toPruferCode (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toPruferCode } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, toPruferCode } from 'fastgraph';\n\nconst tree = createGraph('TreeToPrufer', {\n  vertices: ['1', '2', '3', '4', '5', '6'],\n  edges: ['1--2', '1--3', '2--4', '2--5', '4--6'],\n});\nconst res = toPruferCode(tree);\nreturn { code: res.code, length: res.code.length };"
            },
            {
              "id": "fastgraph-transformgraph",
              "groupId": "fastgraph-data-transform",
              "name": "transformGraph",
              "title": "transformGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { transformGraph } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, transformGraph } from 'fastgraph';\n\nconst c4 = createGraph('Cycle4', {\n  vertices: ['U1', 'U2', 'U3', 'U4'],\n  edges: ['U1--U2', 'U2--U3', 'U3--U4', 'U4--U1'],\n});\nconst comp = transformGraph('Cycle4Comp', c4, 'complement');\nreturn { originalEdges: c4.edgeCount, complementEdges: comp.edgeCount, id: comp.id };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-pillar-compute",
      "scope": "public",
      "name": "3. Tính toán, Giải thuật & Kiểm tra",
      "description": "Chỉ số cơ bản, giải thuật lõi, giải tích, suy diễn và vị từ kiểm tra.",
      "groups": [
        {
          "id": "fastgraph-compute-metrics",
          "name": "3a. Chỉ số, Thuộc tính & Khảo sát Cơ bản",
          "description": "Tính đại lượng cơ bản, thống kê mô tả, khảo sát hàm sơ cấp và truy xuất thuộc tính.",
          "items": [
            {
              "id": "fastgraph-bigratmath",
              "groupId": "fastgraph-compute-metrics",
              "name": "BigRatMath",
              "title": "BigRatMath (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "summary": "Biểu tượng const thuộc nhóm compute-metrics, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRatMath } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { BigRatMath } from 'fastgraph';\n\nconst a = BigRatMath.parse('3/4');\nconst b = BigRatMath.parse('2/5');\nconst sum = BigRatMath.add(a, b);\nconst prod = BigRatMath.mul(a, b);\nreturn { sum: BigRatMath.toString(sum), product: BigRatMath.toString(prod), decimal: BigRatMath.toNumber(sum) };"
            },
            {
              "id": "fastgraph-computecyclotomic",
              "groupId": "fastgraph-compute-metrics",
              "name": "computeCyclotomic",
              "title": "computeCyclotomic (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeCyclotomic } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { computeCyclotomic } from 'fastgraph';\n\nconst phi6 = computeCyclotomic(6);\nreturn { n: phi6.n, degree: phi6.degree, polynomial: phi6.polynomial, coefficients: phi6.coefficients.map(Number) };"
            },
            {
              "id": "fastgraph-computedeterminant",
              "groupId": "fastgraph-compute-metrics",
              "name": "computeDeterminant",
              "title": "computeDeterminant (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeDeterminant } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { computeDeterminant, BigRatMath } from 'fastgraph';\n\nconst res = computeDeterminant([\n  [2, 1, 0],\n  [1, 3, 1],\n  [0, 1, 2],\n]);\nreturn { determinant: BigRatMath.toString(res.exact), value: res.value, size: res.size };"
            },
            {
              "id": "fastgraph-getvalue",
              "groupId": "fastgraph-compute-metrics",
              "name": "getValue",
              "title": "getValue (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getValue } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { getValue } from 'fastgraph';\n\nconst payload = { graph: { metrics: { diameter: 3, girth: 4 } } };\nconst diameter = getValue(payload, 'graph.metrics.diameter', 0);\nconst missing = getValue(payload, 'graph.metrics.radius', -1);\nreturn { diameter, missing };"
            },
            {
              "id": "fastgraph-readprop",
              "groupId": "fastgraph-compute-metrics",
              "name": "readProp",
              "title": "readProp (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { readProp } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, readProp } from 'fastgraph';\n\nconst k3 = createGraph('TriangleK3', {\n  vertices: ['X', 'Y', 'Z'],\n  edges: ['X--Y', 'Y--Z', 'Z--X'],\n});\nconst id = readProp(k3, 'id');\nconst weighted = readProp(k3, 'weighted');\nreturn { id, weighted, vertices: readProp(k3, 'vertices').length };"
            }
          ]
        },
        {
          "id": "fastgraph-compute-algorithms",
          "name": "3b. Giải thuật, Giải tích & Suy diễn Nâng cao",
          "description": "Thuật toán đồ thị, tích phân/ODE, giải hình học/tối ưu, hồi quy và xác suất.",
          "items": [
            {
              "id": "fastgraph-analyzeconnectivity",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeConnectivity",
              "title": "analyzeConnectivity (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeConnectivity } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, analyzeConnectivity } from 'fastgraph';\n\nconst g = createGraph('ConnNet', {\n  vertices: ['A', 'B', 'C', 'D', 'E'],\n  edges: ['A--B', 'B--C', 'C--A', 'C--D', 'D--E'],\n});\nconst res = analyzeConnectivity(g);\nreturn {\n  articulationPoints: res.articulationPoints,\n  bridgeCount: res.bridges.length,\n  biconnectedCount: res.biconnectedComponents.length,\n};"
            },
            {
              "id": "fastgraph-analyzedag",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeDag",
              "title": "analyzeDag (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeDag } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, analyzeDag } from 'fastgraph';\n\nconst g = createGraph('CourseDag', {\n  directed: true,\n  vertices: ['T1', 'T2', 'T3', 'T4'],\n  edges: ['T1->T2/3', 'T1->T3/2', 'T2->T4/4', 'T3->T4/1'],\n});\nconst res = analyzeDag(g);\nreturn {\n  isDag: res.isDag,\n  topologicalOrder: res.topologicalOrder,\n  longestPathLength: res.longestPathLength,\n};"
            },
            {
              "id": "fastgraph-analyzeextremal",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeExtremal",
              "title": "analyzeExtremal (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeExtremal } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { analyzeExtremal } from 'fastgraph';\n\nconst res = analyzeExtremal(7, { forbiddenClique: 3 });\nreturn { n: res.n, forbiddenClique: res.forbiddenClique, turanEdges: res.turanEdges };"
            },
            {
              "id": "fastgraph-analyzegraph",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeGraph",
              "title": "analyzeGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeGraph } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, analyzeGraph } from 'fastgraph';\n\nconst g = createGraph('PetersenSample', {\n  vertices: ['V1', 'V2', 'V3', 'V4', 'V5', 'V6'],\n  edges: ['V1--V2', 'V2--V3', 'V3--V1', 'V4--V5', 'V5--V6', 'V6--V4', 'V1--V4'],\n});\nconst res = analyzeGraph(g);\nreturn { connected: res.connected, components: res.components.length, isBipartite: res.bipartite, isTree: res.tree, isEulerian: res.eulerian };"
            },
            {
              "id": "fastgraph-analyzegraphclass",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeGraphClass",
              "title": "analyzeGraphClass (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeGraphClass } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, analyzeGraphClass } from 'fastgraph';\n\nconst g = createGraph('ChordalNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--A', 'A--C'],\n});\nconst res = analyzeGraphClass(g);\nreturn {\n  isChordal: res.isChordal,\n  isIntervalGraph: res.isIntervalGraph,\n  isPerfect: res.isPerfect,\n  peo: res.perfectEliminationOrder,\n};"
            },
            {
              "id": "fastgraph-analyzegraphdecomposition",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeGraphDecomposition",
              "title": "analyzeGraphDecomposition (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeGraphDecomposition } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, analyzeGraphDecomposition } from 'fastgraph';\n\nconst g = createGraph('DecompNet', {\n  vertices: ['S', 'U', 'V', 'T'],\n  edges: ['S--U/4', 'S--V/2', 'U--V/1', 'U--T/3', 'V--T/5'],\n});\nconst res = analyzeGraphDecomposition(g, { root: 'S', includeGomoryHu: true, includeTreewidth: true });\nreturn {\n  hasBlockCutTree: Boolean(res.blockCutTree),\n  hasDominatorTree: Boolean(res.dominatorTree),\n  hasGomoryHu: Boolean(res.gomoryHuTree),\n  hasTreewidth: Boolean(res.treewidthDecomposition),\n};"
            },
            {
              "id": "fastgraph-analyzegraphicmatroid",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeGraphicMatroid",
              "title": "analyzeGraphicMatroid (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeGraphicMatroid } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, analyzeGraphicMatroid } from 'fastgraph';\n\nconst g = createGraph('MatroidNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--A', 'C--D'],\n});\nconst res = analyzeGraphicMatroid(g);\nreturn {\n  rank: res.rank,\n  nullity: res.nullity,\n  basisSize: res.basisEdgeIds.length,\n  cycleCount: res.fundamentalCycles.length,\n};"
            },
            {
              "id": "fastgraph-analyzelatticepolygon",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeLatticePolygon",
              "title": "analyzeLatticePolygon (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeLatticePolygon } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { analyzeLatticePolygon } from 'fastgraph';\n\nconst poly = analyzeLatticePolygon([\n  { x: 0, y: 0 },\n  { x: 4, y: 0 },\n  { x: 4, y: 3 },\n  { x: 0, y: 3 },\n]);\nreturn { area: poly.area, boundaryPoints: poly.boundaryPoints, interiorPoints: poly.interiorPoints };"
            },
            {
              "id": "fastgraph-analyzetournament",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeTournament",
              "title": "analyzeTournament (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeTournament } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, analyzeTournament } from 'fastgraph';\n\nconst t4 = createGraph('Tourney4', {\n  directed: true,\n  vertices: ['T1', 'T2', 'T3', 'T4'],\n  edges: ['T1->T2', 'T1->T3', 'T2->T3', 'T2->T4', 'T3->T4', 'T4->T1'],\n});\nconst res = analyzeTournament(t4);\nreturn { isTournament: res.isTournament, scores: res.scores, transitive: res.transitive, hamiltonianPath: res.hamiltonianPath };"
            },
            {
              "id": "fastgraph-analyzetree",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeTree",
              "title": "analyzeTree (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeTree } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, analyzeTree } from 'fastgraph';\n\nconst g = createGraph('TreeStats', {\n  vertices: ['R', 'L1', 'L2', 'C1', 'C2'],\n  edges: ['R--L1', 'R--L2', 'L1--C1', 'L1--C2'],\n});\nconst res = analyzeTree(g, { root: 'R', arity: 2, lcaQueries: [['C1', 'C2'], ['C1', 'L2']] });\nreturn {\n  isTree: res.isTree,\n  height: res.height,\n  diameter: res.diameter,\n  centers: res.centers,\n  lcaResults: res.lcaResults,\n};"
            },
            {
              "id": "fastgraph-analyzetreedecomposition",
              "groupId": "fastgraph-compute-algorithms",
              "name": "analyzeTreeDecomposition",
              "title": "analyzeTreeDecomposition (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeTreeDecomposition } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, analyzeTreeDecomposition } from 'fastgraph';\n\nconst g = createGraph('TreeDecomp', {\n  vertices: ['R', 'A', 'B', 'C', 'D'],\n  edges: ['R--A', 'R--B', 'A--C', 'A--D'],\n});\nconst res = analyzeTreeDecomposition(g, { root: 'R', virtualVertices: ['C', 'D', 'B'] });\nreturn {\n  isTree: res.isTree,\n  root: res.root,\n  hldIntervals: res.hld.pathIntervals.length,\n  hasCentroidTree: Boolean(res.centroidTree),\n  hasVirtualTree: Boolean(res.virtualTree),\n};"
            },
            {
              "id": "fastgraph-bellmanford",
              "groupId": "fastgraph-compute-algorithms",
              "name": "bellmanFord",
              "title": "bellmanFord (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { bellmanFord } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, bellmanFord } from 'fastgraph';\n\nconst g = createGraph('NegWeightNet', {\n  directed: true,\n  vertices: ['S', 'A', 'B', 'T'],\n  edges: ['S->A/5', 'S->B/2', 'A->T/1', 'B->A/-4', 'B->T/6'],\n});\nconst res = bellmanFord(g, 'S', { target: 'T' });\nreturn {\n  distance: res.distance,\n  path: res.path,\n  hasNegativeCycle: res.hasNegativeCycle,\n};"
            },
            {
              "id": "fastgraph-colorgraph",
              "groupId": "fastgraph-compute-algorithms",
              "name": "colorGraph",
              "title": "Tô màu đồ thị (Graph Coloring)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Tìm phép tô màu đỉnh hợp lệ với số màu tối thiểu.",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "colorGraph(graph: Graph, options?: ColoringOptions): ColoringResult",
                "parameters": []
              },
              "exampleCode": "import { createGraph, colorGraph } from 'fastgraph';\n\nconst g = createGraph('Wheel4', {\n  vertices: ['H', 'R1', 'R2', 'R3', 'R4'],\n  edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'],\n});\nconst res = colorGraph(g, { algorithm: 'dsatur' });\nreturn { chromaticNumber: res.chromaticNumber, colors: res.colors };"
            },
            {
              "id": "fastgraph-computeconvexhull",
              "groupId": "fastgraph-compute-algorithms",
              "name": "computeConvexHull",
              "title": "computeConvexHull (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeConvexHull } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { computeConvexHull } from 'fastgraph';\n\nconst pts = [\n  { x: 0, y: 0 },\n  { x: 4, y: 0 },\n  { x: 2, y: 1 },\n  { x: 4, y: 4 },\n  { x: 0, y: 4 },\n  { x: 1, y: 2 },\n];\nconst hull = computeConvexHull(pts);\nreturn { hullCount: hull.hull.length, area: hull.area, perimeter: Number(hull.perimeter.toFixed(4)) };"
            },
            {
              "id": "fastgraph-computefarey",
              "groupId": "fastgraph-compute-algorithms",
              "name": "computeFarey",
              "title": "computeFarey (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeFarey } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { computeFarey } from 'fastgraph';\n\nconst f5 = computeFarey(5);\nreturn { order: f5.order, count: f5.terms.length, labels: f5.terms.map((t) => t.label) };"
            },
            {
              "id": "fastgraph-computegraphalgebra",
              "groupId": "fastgraph-compute-algorithms",
              "name": "computeGraphAlgebra",
              "title": "computeGraphAlgebra (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeGraphAlgebra } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, computeGraphAlgebra } from 'fastgraph';\n\nconst g = createGraph('AlgebraTree', {\n  vertices: ['A1', 'A2', 'A3', 'A4'],\n  edges: ['A1--A2', 'A2--A3', 'A3--A4', 'A1--A3'],\n});\nconst alg = computeGraphAlgebra(g);\nreturn { spanningTreeCount: Number(alg.spanningTreeCount), triangleCount: alg.triangleCount, laplacianRows: alg.laplacianMatrix.length };"
            },
            {
              "id": "fastgraph-computemaxflow",
              "groupId": "fastgraph-compute-algorithms",
              "name": "computeMaxFlow",
              "title": "computeMaxFlow (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeMaxFlow } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, computeMaxFlow } from 'fastgraph';\n\nconst net = createGraph('FlowNet', {\n  directed: true,\n  vertices: ['Src', 'U', 'V', 'Snk'],\n  edges: ['Src->U/10', 'Src->V/5', 'U->V/4', 'U->Snk/8', 'V->Snk/10'],\n});\nconst flow = computeMaxFlow(net, 'Src', 'Snk');\nreturn { maxFlow: flow.maxFlow, minCutEdges: flow.minCut.cutEdges.length };"
            },
            {
              "id": "fastgraph-dijkstra",
              "groupId": "fastgraph-compute-algorithms",
              "name": "dijkstra",
              "title": "Tìm đường đi ngắn nhất Dijkstra",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Tính đường đi ngắn nhất trên đồ thị có trọng số hữu tỷ chính xác.",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "dijkstra(graph: Graph, options: DijkstraOptions): DijkstraResult",
                "parameters": []
              },
              "exampleCode": "import { createGraph, dijkstra } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst road = createGraph('CityRoutes', {\n  vertices: ['Start', 'Mid1', 'Mid2', 'Goal'],\n  edges: ['Start--Mid1/2', 'Mid1--Goal/5', 'Start--Mid2/4', 'Mid2--Goal/1', 'Mid1--Mid2/1'],\n});\nconst res = dijkstra(road, 'Start', 'Goal');\nreturn {\n  distance: res.distance,\n  path: res.path,\n  svg: renderSvg(road),\n};"
            },
            {
              "id": "fastgraph-floydwarshall",
              "groupId": "fastgraph-compute-algorithms",
              "name": "floydWarshall",
              "title": "floydWarshall (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { floydWarshall } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, floydWarshall } from 'fastgraph';\n\nconst net = createGraph('AllPairsNet', {\n  directed: true,\n  vertices: ['P', 'Q', 'R'],\n  edges: ['P->Q/3', 'Q->R/2', 'P->R/7', 'R->P/1'],\n});\nconst fw = floydWarshall(net);\nreturn { vertices: fw.vertices, hasNegativeCycle: fw.hasNegativeCycle, distPR: fw.matrix[0][2] };"
            },
            {
              "id": "fastgraph-linkcuttree",
              "groupId": "fastgraph-compute-algorithms",
              "name": "LinkCutTree",
              "title": "LinkCutTree (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "summary": "Biểu tượng class thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinkCutTree } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { LinkCutTree } from 'fastgraph';\n\nconst lct = new LinkCutTree(['v1', 'v2', 'v3', 'v4'], { v1: 10, v2: 20, v3: 30, v4: 40 });\nlct.link('v1', 'v2');\nlct.link('v2', 'v3');\nlct.link('v3', 'v4');\nconst sumBefore = lct.pathSum('v1', 'v4');\nlct.cut('v2', 'v3');\nreturn { sumBefore, connectedAfterCut: lct.connected('v1', 'v4') };"
            },
            {
              "id": "fastgraph-solvearborescence",
              "groupId": "fastgraph-compute-algorithms",
              "name": "solveArborescence",
              "title": "solveArborescence (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveArborescence } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, solveArborescence } from 'fastgraph';\n\nconst g = createGraph('ArbNet', {\n  directed: true,\n  vertices: ['R', 'A', 'B', 'C'],\n  edges: ['R->A/4', 'R->B/7', 'A->B/2', 'B->C/3', 'A->C/8'],\n});\nconst res = solveArborescence(g, 'R');\nreturn {\n  exists: res.exists,\n  totalWeight: res.totalWeight,\n  edgeCount: res.edges.length,\n};"
            },
            {
              "id": "fastgraph-solvebipartitematching",
              "groupId": "fastgraph-compute-algorithms",
              "name": "solveBipartiteMatching",
              "title": "solveBipartiteMatching (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveBipartiteMatching } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, solveBipartiteMatching } from 'fastgraph';\n\nconst bg = createGraph('JobMatch', {\n  vertices: ['L1', 'L2', 'L3', 'R1', 'R2', 'R3'],\n  edges: ['L1--R1', 'L1--R2', 'L2--R2', 'L3--R1', 'L3--R3'],\n});\nconst res = solveBipartiteMatching(bg, { left: ['L1', 'L2', 'L3'], right: ['R1', 'R2', 'R3'] });\nreturn { size: res.size, perfect: res.perfect, matching: res.matching };"
            },
            {
              "id": "fastgraph-solveeuler",
              "groupId": "fastgraph-compute-algorithms",
              "name": "solveEuler",
              "title": "solveEuler (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveEuler } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, solveEuler } from 'fastgraph';\n\nconst house = createGraph('EulerTriangleChain', {\n  vertices: ['E1', 'E2', 'E3', 'E4'],\n  edges: ['E1--E2', 'E2--E3', 'E3--E1', 'E3--E4'],\n});\nconst res = solveEuler(house, { start: 'E3' });\nreturn { hasCircuit: res.hasCircuit, hasTrail: res.hasTrail, trailLength: res.trail.length };"
            },
            {
              "id": "fastgraph-solvegeneralmatching",
              "groupId": "fastgraph-compute-algorithms",
              "name": "solveGeneralMatching",
              "title": "solveGeneralMatching (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveGeneralMatching } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, solveGeneralMatching } from 'fastgraph';\n\nconst g = createGraph('BlossomNet', {\n  vertices: ['A', 'B', 'C', 'D', 'E', 'F'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--E', 'E--A', 'C--F'],\n});\nconst res = solveGeneralMatching(g);\nreturn {\n  size: res.size,\n  isPerfect: res.isPerfect,\n  pairs: res.pairs,\n};"
            },
            {
              "id": "fastgraph-solvegraphcover",
              "groupId": "fastgraph-compute-algorithms",
              "name": "solveGraphCover",
              "title": "solveGraphCover (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveGraphCover } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, solveGraphCover } from 'fastgraph';\n\nconst g = createGraph('CoverNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--D', 'A--C'],\n});\nconst res = solveGraphCover(g);\nreturn {\n  vertexCoverSize: res.minimumVertexCover.length,\n  maxIndepSetSize: res.maximumIndependentSet.length,\n  cliqueNumber: res.cliqueNumber,\n};"
            },
            {
              "id": "fastgraph-solvegridtiling",
              "groupId": "fastgraph-compute-algorithms",
              "name": "solveGridTiling",
              "title": "solveGridTiling (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveGridTiling } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { solveGridTiling } from 'fastgraph';\n\nconst res = solveGridTiling(2, 4, { maxSolutions: 5 });\nreturn { rows: res.rows, cols: res.cols, solvable: res.solvable, solutionCount: res.count, tilings: res.tilings.length };"
            },
            {
              "id": "fastgraph-solvehamilton",
              "groupId": "fastgraph-compute-algorithms",
              "name": "solveHamilton",
              "title": "solveHamilton (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveHamilton } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, solveHamilton } from 'fastgraph';\n\nconst k4 = createGraph('HamK4', {\n  vertices: ['H1', 'H2', 'H3', 'H4'],\n  edges: ['H1--H2', 'H2--H3', 'H3--H4', 'H4--H1', 'H1--H3', 'H2--H4'],\n});\nconst res = solveHamilton(k4, { cycle: true, start: 'H1' });\nreturn { found: res.found, isCycle: res.isCycle, path: res.path };"
            },
            {
              "id": "fastgraph-solvemst",
              "groupId": "fastgraph-compute-algorithms",
              "name": "solveMST",
              "title": "solveMST (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveMST } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, solveMST } from 'fastgraph';\n\nconst net = createGraph('FiberGrid', {\n  vertices: ['S1', 'S2', 'S3', 'S4'],\n  edges: ['S1--S2/4', 'S1--S3/1', 'S2--S3/2', 'S2--S4/5', 'S3--S4/3'],\n});\nconst mst = solveMST(net, { algorithm: 'kruskal' });\nreturn { totalWeight: mst.totalWeight, edgeCount: mst.edges.length, connected: mst.connected };"
            },
            {
              "id": "fastgraph-solvetwosat",
              "groupId": "fastgraph-compute-algorithms",
              "name": "solveTwoSat",
              "title": "solveTwoSat (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveTwoSat } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { solveTwoSat } from 'fastgraph';\n\nconst res = solveTwoSat([['x', 'y'], ['!x', 'z'], ['!y', '!z'], ['x', '!z']]);\nreturn {\n  satisfiable: res.satisfiable,\n  assignment: res.assignment,\n};"
            },
            {
              "id": "fastgraph-traversegraph",
              "groupId": "fastgraph-compute-algorithms",
              "name": "traverseGraph",
              "title": "traverseGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { traverseGraph } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, traverseGraph } from 'fastgraph';\n\nconst g = createGraph('BfsTree', {\n  vertices: ['R', 'A', 'B', 'C', 'D'],\n  edges: ['R--A', 'R--B', 'A--C', 'B--D'],\n});\nconst res = traverseGraph(g, 'R', { order: 'bfs' });\nreturn { order: res.order, visited: res.visited, depthD: res.depth.D };"
            }
          ]
        },
        {
          "id": "fastgraph-compute-predicates",
          "name": "3c. Kiểm tra Điều kiện & Vị từ",
          "description": "Các hàm kiểm tra tính chất hình học/đồ thị trả về boolean (is*, check*).",
          "items": [
            {
              "id": "fastgraph-checkdegreesequence",
              "groupId": "fastgraph-compute-predicates",
              "name": "checkDegreeSequence",
              "title": "checkDegreeSequence (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-predicates, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { checkDegreeSequence } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { checkDegreeSequence } from 'fastgraph';\n\nconst res = checkDegreeSequence([3, 2, 2, 1]);\nreturn { graphical: res.graphical, sum: res.sum, steps: res.steps.length };"
            },
            {
              "id": "fastgraph-checkgraphisomorphism",
              "groupId": "fastgraph-compute-predicates",
              "name": "checkGraphIsomorphism",
              "title": "checkGraphIsomorphism (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-predicates, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { checkGraphIsomorphism } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, checkGraphIsomorphism } from 'fastgraph';\n\nconst g1 = createGraph('Iso1', { vertices: ['1', '2', '3', '4'], edges: ['1--2', '2--3', '3--4', '4--1'] });\nconst g2 = createGraph('Iso2', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--C', 'C--B', 'B--D', 'D--A'] });\nconst res = checkGraphIsomorphism(g1, g2, { countAutomorphisms: true });\nreturn {\n  isomorphic: res.isomorphic,\n  automorphismCount: res.automorphismCount,\n  isVertexTransitive: res.isVertexTransitive,\n};"
            },
            {
              "id": "fastgraph-checklandausequence",
              "groupId": "fastgraph-compute-predicates",
              "name": "checkLandauSequence",
              "title": "checkLandauSequence (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-predicates, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { checkLandauSequence } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { checkLandauSequence } from 'fastgraph';\n\nconst res = checkLandauSequence([2, 2, 1, 1]);\nreturn { valid: res.valid, sum: res.sum, expectedSum: res.expectedSum };"
            },
            {
              "id": "fastgraph-verifyresultgraph",
              "groupId": "fastgraph-compute-predicates",
              "name": "verifyResultGraph",
              "title": "verifyResultGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm compute-predicates, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { verifyResultGraph } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { createGraph, verifyResultGraph } from 'fastgraph';\n\nconst tree = createGraph('VerifyTree', {\n  vertices: ['N1', 'N2', 'N3', 'N4'],\n  edges: ['N1--N2', 'N2--N3', 'N3--N4'],\n});\nconst check = verifyResultGraph(tree, { directed: false, connected: true, tree: true, vertexCount: 4, edgeCount: 3 });\nreturn { passed: check.passed, mismatches: check.mismatches };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-pillar-themes",
      "scope": "public",
      "name": "4. Giao diện, Theme & Màu sắc",
      "description": "Bộ theme chuẩn, tùy biến theo scope và kiểm tra tương phản WCAG trước khi render.",
      "groups": [
        {
          "id": "fastgraph-themes-presets",
          "name": "4a. Bộ Theme chuẩn & Tra cứu",
          "description": "Danh sách theme tích hợp, tra cứu thông số mặc định, registry và hợp đồng Theme.",
          "items": [
            {
              "id": "fastgraph-gettheme",
              "groupId": "fastgraph-themes-presets",
              "name": "getTheme",
              "title": "getTheme (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-presets, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { getTheme } from 'fastgraph/themes';\n\nconst theme = getTheme('nordic-textbook');\nreturn { id: theme.id, canvas: theme.slots.canvas, ink: theme.slots.ink, accent: theme.slots.accent };"
            },
            {
              "id": "fastgraph-theme-ids",
              "groupId": "fastgraph-themes-presets",
              "name": "THEME_IDS",
              "title": "THEME_IDS (fastgraph/themes)",
              "kind": "const",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEME_IDS } from 'fastgraph/themes';\n\nreturn { count: THEME_IDS.length, ids: [...THEME_IDS] };"
            },
            {
              "id": "fastgraph-themeid",
              "groupId": "fastgraph-themes-presets",
              "name": "ThemeId",
              "title": "ThemeId (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm themes-presets, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeId } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeId, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-themes",
              "groupId": "fastgraph-themes-presets",
              "name": "THEMES",
              "title": "THEMES (fastgraph/themes)",
              "kind": "const",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEMES } from 'fastgraph/themes';\n\nconst ids = Object.keys(THEMES);\nreturn { count: ids.length, firstTheme: ids[0], sgkCanvas: THEMES['sgk-vietnam'].slots.canvas };"
            },
            {
              "id": "fastgraph-themespec",
              "groupId": "fastgraph-themes-presets",
              "name": "ThemeSpec",
              "title": "ThemeSpec (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm themes-presets, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSpec } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSpec } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastgraph/types' };"
            }
          ]
        },
        {
          "id": "fastgraph-themes-scope",
          "name": "4b. Tùy biến, Phạm vi & Trạng thái Theme",
          "description": "Định nghĩa theme mở rộng, resolve override, đổi theme cục bộ (withTheme) và toàn cục.",
          "items": [
            {
              "id": "fastgraph-definetheme",
              "groupId": "fastgraph-themes-scope",
              "name": "defineTheme",
              "title": "defineTheme (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { defineTheme, getTheme } from 'fastgraph/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('custom-emerald', {\n  ...base,\n  id: 'custom-emerald',\n  slots: { ...base.slots, accent: '#047857' },\n});\nreturn { id: custom.id, accent: custom.slots.accent, stored: getTheme('custom-emerald').id === 'custom-emerald' };"
            },
            {
              "id": "fastgraph-resolvetheme",
              "groupId": "fastgraph-themes-scope",
              "name": "resolveTheme",
              "title": "resolveTheme (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveTheme } from 'fastgraph/themes';\n\nconst resolved = resolveTheme('ams-classic', { slots: { accent: '#b91c1c' } });\nreturn { id: resolved.id, accent: resolved.slots.accent, canvas: resolved.slots.canvas };"
            },
            {
              "id": "fastgraph-withtheme",
              "groupId": "fastgraph-themes-scope",
              "name": "withTheme",
              "title": "withTheme (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { withTheme } from 'fastgraph/themes';\n\nconst result = withTheme('cinema-dark', (active) => ({\n  id: active.id,\n  canvas: active.slots.canvas,\n  ink: active.slots.ink,\n}));\nreturn result;"
            }
          ]
        },
        {
          "id": "fastgraph-themes-color-wcag",
          "name": "4c. Màu sắc, Tương phản WCAG & Xuất CSS",
          "description": "Phân tích màu, tính độ sáng/tương phản WCAG và xuất biến CSS (--fg-*).",
          "items": [
            {
              "id": "fastgraph-contrastratio",
              "groupId": "fastgraph-themes-color-wcag",
              "name": "contrastRatio",
              "title": "contrastRatio (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { contrastRatio } from 'fastgraph/themes';\n\nconst ratio = contrastRatio('#0f172a', '#ffffff');\nreturn { ratio: Number(ratio.toFixed(2)), meetsAA: ratio >= 4.5, meetsAAA: ratio >= 7 };"
            },
            {
              "id": "fastgraph-relativeluminance",
              "groupId": "fastgraph-themes-color-wcag",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { relativeLuminance } from 'fastgraph/themes';\n\nreturn {\n  white: Number(relativeLuminance('#ffffff').toFixed(4)),\n  black: Number(relativeLuminance('#000000').toFixed(4)),\n  navy: Number(relativeLuminance('#1e3a8a').toFixed(4)),\n};"
            },
            {
              "id": "fastgraph-resolvecontrastsafecolor",
              "groupId": "fastgraph-themes-color-wcag",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveContrastSafeColor } from 'fastgraph/themes';\n\nconst safe = resolveContrastSafeColor('#94a3b8', '#0f172a', '#ffffff', 4.5);\nreturn { chosenColor: safe, fellBackToDark: safe === '#0f172a' };"
            },
            {
              "id": "fastgraph-tothemecssvars",
              "groupId": "fastgraph-themes-color-wcag",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'fastgraph/themes';",
                "parameters": []
              },
              "exampleCode": "import { toThemeCssVars } from 'fastgraph/themes';\n\nconst vars = toThemeCssVars('blueprint-cad');\nreturn { keys: Object.keys(vars).slice(0, 5), canvasVar: vars['--fg-canvas'] };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-pillar-graphics-io",
      "scope": "public",
      "name": "5. Đồ họa, Bảng biểu & Tuần tự hóa",
      "description": "Dựng SceneIR/Viewport, render SVG & Canvas, bảng biểu/đề thi và xuất JSON/CSV.",
      "groups": [
        {
          "id": "fastgraph-graphics-scene",
          "name": "5a. SceneIR, Layer & Khung nhìn (Viewport)",
          "description": "Dựng cấu trúc đồ họa trung gian, layer, hệ trục, viewport và tọa độ.",
          "items": [
            {
              "id": "fastgraph-axeslayer",
              "groupId": "fastgraph-graphics-scene",
              "name": "axesLayer",
              "title": "axesLayer (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'fastgraph/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, axesLayer, buildScene } from 'fastgraph/ir';\n\nconst vp = fitViewport({ x: [-4, 4], y: [-3, 3] }, { width: 520, height: 360 });\nconst layer = axesLayer(vp, 'nordic-textbook');\nconst scene = buildScene([layer], { width: 520, height: 360 });\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length, totalLayers: scene.layers.length };"
            },
            {
              "id": "fastgraph-buildscene",
              "groupId": "fastgraph-graphics-scene",
              "name": "buildScene",
              "title": "buildScene (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildScene } from 'fastgraph/ir';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { buildScene } from 'fastgraph/ir';\n\nconst g = createGraph('SceneC5', {\n  vertices: ['A', 'B', 'C', 'D', 'E'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--E', 'E--A'],\n});\nconst scene = buildScene(g, { theme: 'ams-classic', title: 'Pentagon C5', width: 600, height: 400 });\nreturn { kind: scene.kind, title: scene.title, layerCount: scene.layers.length };"
            },
            {
              "id": "fastgraph-createscenebuilder",
              "groupId": "fastgraph-graphics-scene",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'fastgraph/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder } from 'fastgraph/ir';\n\nconst scene = createSceneBuilder({ title: 'Custom Triangle', width: 480, height: 320 })\n  .setViewport({ x: [-2, 6], y: [-1, 5] })\n  .addPolyline([\n    [0, 0],\n    [4, 0],\n    [2, 3.5],\n    [0, 0],\n  ], { stroke: '#1d4ed8', fill: '#dbeafe' })\n  .addText([2, 3.9], 'Apex')\n  .build();\nreturn { kind: scene.kind, title: scene.title, layers: scene.layers.length };"
            },
            {
              "id": "fastgraph-fitviewport",
              "groupId": "fastgraph-graphics-scene",
              "name": "fitViewport",
              "title": "fitViewport (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'fastgraph/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport } from 'fastgraph/ir';\n\nconst vp = fitViewport(\n  [\n    [-2, -1],\n    [6, 5],\n  ],\n  { width: 640, height: 400, padding: 24 },\n);\nreturn { width: vp.width, height: vp.height, bounds: vp.bounds };"
            },
            {
              "id": "fastgraph-getscenelatexlabels",
              "groupId": "fastgraph-graphics-scene",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'fastgraph/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'fastgraph/ir';\n\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .addText([0, 0], '$v_0$', { latex: true })\n  .addText([2, 2], '$e_1$', { latex: true })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { count: labels.length, texts: labels.map((l) => l.text) };"
            },
            {
              "id": "fastgraph-hittestscene",
              "groupId": "fastgraph-graphics-scene",
              "name": "hitTestScene",
              "title": "hitTestScene (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'fastgraph/ir';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { buildScene, hitTestScene } from 'fastgraph/ir';\n\nconst g = createGraph('HitTestK3', {\n  vertices: ['P', 'Q', 'R'],\n  edges: ['P--Q', 'Q--R', 'R--P'],\n});\nconst scene = buildScene(g, { width: 400, height: 300 });\nconst hit = hitTestScene(scene, { x: 200, y: 150 }, 200);\nreturn { hit: hit.hit, layerId: hit.layerId ?? null, distance: hit.distance ?? null };"
            },
            {
              "id": "fastgraph-legendlayer",
              "groupId": "fastgraph-graphics-scene",
              "name": "legendLayer",
              "title": "legendLayer (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'fastgraph/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, legendLayer } from 'fastgraph/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 500, height: 350 });\nconst layer = legendLayer(\n  [\n    { label: 'Tree Edge', color: '#2563eb' },\n    { label: 'Cut Edge', color: '#dc2626', dash: [4, 3] },\n  ],\n  vp,\n  'sgk-vietnam',\n);\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length };"
            },
            {
              "id": "fastgraph-niceticks",
              "groupId": "fastgraph-graphics-scene",
              "name": "niceTicks",
              "title": "niceTicks (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'fastgraph/ir';",
                "parameters": []
              },
              "exampleCode": "import { niceTicks } from 'fastgraph/ir';\n\nconst ticks = niceTicks([-3.2, 7.8], 5);\nreturn { min: ticks.min, max: ticks.max, step: ticks.step, values: ticks.values };"
            },
            {
              "id": "fastgraph-toviewportpoint",
              "groupId": "fastgraph-graphics-scene",
              "name": "toViewportPoint",
              "title": "toViewportPoint (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'fastgraph/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastgraph/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 500, height: 500, padding: 50 });\nconst [px, py] = toViewportPoint(vp, [5, 5]);\nreturn { pixelX: Number(px.toFixed(1)), pixelY: Number(py.toFixed(1)) };"
            }
          ]
        },
        {
          "id": "fastgraph-graphics-render",
          "name": "5b. Render Đồ họa SVG & Canvas",
          "description": "Kết xuất trực tiếp ra DOM SVG hoặc HTML5 Canvas (drivers, draw*, renderSvg*, renderCanvas).",
          "items": [
            {
              "id": "fastgraph-canvasdriver",
              "groupId": "fastgraph-graphics-render",
              "name": "CanvasDriver",
              "title": "CanvasDriver (fastgraph/canvas)",
              "kind": "class",
              "subpath": "fastgraph/canvas",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"fastgraph/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/canvas) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'fastgraph/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { CanvasDriver } from 'fastgraph/canvas';\n\nconst ops = [];\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',\n  save() {}, restore() {}, setTransform() {}, clearRect() { ops.push('clear'); },\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {},\n  fill() { ops.push('fill'); }, stroke() { ops.push('stroke'); }, fillRect() { ops.push('fillRect'); },\n  fillText() { ops.push('fillText'); }, setLineDash() {},\n};\nconst g = createGraph('CanvasDriverTri', { vertices: ['A', 'B', 'C'], edges: ['A--B', 'B--C', 'C--A'] });\nconst driver = new CanvasDriver({ theme: 'sgk-vietnam' });\nconst summary = driver.render(g, mockCtx);\nreturn { width: summary.width, height: summary.height, drawOps: ops.length };"
            },
            {
              "id": "fastgraph-rendercanvas",
              "groupId": "fastgraph-graphics-render",
              "name": "renderCanvas",
              "title": "renderCanvas (fastgraph/canvas)",
              "kind": "function",
              "subpath": "fastgraph/canvas",
              "summary": "Biểu tượng function thuộc nhóm graphics-render, export từ \"fastgraph/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/canvas) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'fastgraph/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { renderCanvas } from 'fastgraph/canvas';\n\nlet textCount = 0;\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',\n  save() {}, restore() {}, setTransform() {}, clearRect() {},\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {},\n  fill() {}, stroke() {}, fillRect() {}, fillText() { textCount++; }, setLineDash() {},\n};\nconst g = createGraph('CanvasGraph', { vertices: ['U', 'V', 'W'], edges: ['U--V', 'V--W'] });\nconst summary = renderCanvas(g, mockCtx, { theme: 'nordic-textbook', dpr: 1 });\nreturn { width: summary.width, height: summary.height, textCount };"
            },
            {
              "id": "fastgraph-rendersvg",
              "groupId": "fastgraph-graphics-render",
              "name": "renderSvg",
              "title": "renderSvg (fastgraph/svg)",
              "kind": "function",
              "subpath": "fastgraph/svg",
              "summary": "Biểu tượng function thuộc nhóm graphics-render, export từ \"fastgraph/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/svg) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/svg",
                  "purpose": "Subpath export ./svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'fastgraph/svg';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst g = createGraph('RenderSvgPath', {\n  directed: true,\n  vertices: ['X1', 'X2', 'X3'],\n  edges: ['X1->X2/5', 'X2->X3/8'],\n});\nconst svg = renderSvg(g, { theme: 'blueprint-cad', className: 'fg-diagram' });\nreturn { hasSvg: svg.includes('</svg>'), length: svg.length };"
            },
            {
              "id": "fastgraph-svgdriver",
              "groupId": "fastgraph-graphics-render",
              "name": "SvgDriver",
              "title": "SvgDriver (fastgraph/svg)",
              "kind": "class",
              "subpath": "fastgraph/svg",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"fastgraph/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/svg) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/svg",
                  "purpose": "Subpath export ./svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'fastgraph/svg';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { SvgDriver } from 'fastgraph/svg';\n\nconst g = createGraph('SvgDriverK4', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--A', 'A--C'],\n});\nconst driver = new SvgDriver({ theme: 'swiss-editorial', includeBackground: true });\nconst svg = driver.renderToString(g, { ariaLabel: 'K4 minus edge' });\nreturn { hasSvgTag: svg.startsWith('<svg'), length: svg.length };"
            }
          ]
        },
        {
          "id": "fastgraph-graphics-tables-exports",
          "name": "5c. Bảng biểu, Đề thi, Tuần tự hóa & Xuất dữ liệu",
          "description": "Bảng biến thiên, bảng ma trận/độ bậc, sinh đề thi, serialize/deserialize JSON và xuất tọa độ/CSV.",
          "items": [
            {
              "id": "fastgraph-buildtruefalseitems",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "buildTrueFalseItems",
              "title": "buildTrueFalseItems (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildTrueFalseItems } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { buildTrueFalseItems } from 'fastgraph/serialization';\n\nconst items = buildTrueFalseItems([\n  { id: 'tf1', statement: 'Every tree with n vertices has n - 1 edges.', answer: true, explanation: 'By induction on n >= 1.' },\n  { id: 'tf2', statement: 'Every connected graph has an Euler circuit.', answer: false, explanation: 'Requires all vertices to have even degree.' },\n]);\nreturn { count: items.length, firstId: items[0].id, firstAnswer: items[0].answer };"
            },
            {
              "id": "fastgraph-decodejson",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "decodeJson",
              "title": "decodeJson (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { decodeJson } from 'fastgraph/serialization';\n\nconst parsed = decodeJson('{\"schemaVersion\":\"2.0\",\"package\":\"fastgraph\",\"data\":{\"graph\":\"K3\",\"vertices\":3,\"eulerian\":true}}');\nreturn { graph: parsed.graph, vertices: parsed.vertices, eulerian: parsed.eulerian };"
            },
            {
              "id": "fastgraph-encodejson",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "encodeJson",
              "title": "encodeJson (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { encodeJson } from 'fastgraph/serialization';\n\nconst g = createGraph('JsonGraph', { vertices: ['A', 'B', 'C'], edges: ['A--B/2', 'B--C/3'] });\nconst json = encodeJson({ id: g.id, vertices: g.vertexCount, edges: g.edgeCount });\nreturn { jsonLength: json.length, containsId: json.includes('JsonGraph') };"
            },
            {
              "id": "fastgraph-explaineuler",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "explainEuler",
              "title": "explainEuler (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { explainEuler } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { explainEuler } from 'fastgraph/serialization';\n\nconst g = createGraph('EulerCheck', {\n  vertices: ['V1', 'V2', 'V3', 'V4'],\n  edges: ['V1--V2', 'V2--V3', 'V3--V4', 'V4--V1'],\n});\nconst explanation = explainEuler(g);\nreturn { length: explanation.length, explanation };"
            },
            {
              "id": "fastgraph-exportdelimited",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "exportDelimited",
              "title": "exportDelimited (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportDelimited } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { exportDelimited } from 'fastgraph/serialization';\n\nconst csv = exportDelimited(\n  [\n    { edge: 'A-B', weight: 4 },\n    { edge: 'B-C', weight: 7 },\n  ],\n  { delimiter: ',', includeHeader: true },\n);\nreturn { lines: csv.split('\\n').length, csv };"
            },
            {
              "id": "fastgraph-exporttable",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "exportTable",
              "title": "exportTable (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportTable } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { exportTable } from 'fastgraph/serialization';\n\nconst table = exportTable(\n  [\n    { vertex: 'A', degree: 2 },\n    { vertex: 'B', degree: 3 },\n    { vertex: 'C', degree: 1 },\n  ],\n  { columns: ['vertex', 'degree'], headers: ['Vertex', 'Degree'] },\n);\nreturn { columns: table.columns, rowCount: table.rows.length };"
            },
            {
              "id": "fastgraph-renderdegreetable",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "renderDegreeTable",
              "title": "renderDegreeTable (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderDegreeTable } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { renderDegreeTable } from 'fastgraph/serialization';\n\nconst g = createGraph('DegNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'A--C', 'B--C', 'C--D'],\n});\nconst md = renderDegreeTable(g, { format: 'markdown' });\nreturn { lineCount: md.split('\\n').length, markdown: md };"
            },
            {
              "id": "fastgraph-rendermatrix",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "renderMatrix",
              "title": "renderMatrix (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderMatrix } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { renderMatrix } from 'fastgraph/serialization';\n\nconst txt = renderMatrix(\n  [\n    [0, 1, 1],\n    [1, 0, 0],\n    [1, 0, 0],\n  ],\n  { rowLabels: ['u', 'v', 'w'], colLabels: ['u', 'v', 'w'], brackets: true },\n);\nreturn { lineCount: txt.split('\\n').length, matrixText: txt };"
            },
            {
              "id": "fastgraph-renderproofbox",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "renderProofBox",
              "title": "renderProofBox (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderProofBox } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { renderProofBox } from 'fastgraph/serialization';\n\nconst box = renderProofBox(\n  'Handshaking Lemma',\n  ['Sum of vertex degrees equals 2|E|.', 'In K4, 4 * 3 = 12 = 2 * 6.'],\n  { width: 48, style: 'ascii' },\n);\nreturn { lineCount: box.split('\\n').length, box };"
            },
            {
              "id": "fastgraph-rendertracetable",
              "groupId": "fastgraph-graphics-tables-exports",
              "name": "renderTraceTable",
              "title": "renderTraceTable (fastgraph/serialization)",
              "kind": "function",
              "subpath": "fastgraph/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastgraph/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/serialization) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderTraceTable } from 'fastgraph/serialization';",
                "parameters": []
              },
              "exampleCode": "import { renderTraceTable } from 'fastgraph/serialization';\n\nconst trace = renderTraceTable(\n  [\n    { step: 1, node: 'A', dist: 0 },\n    { step: 2, node: 'B', dist: 3 },\n    { step: 3, node: 'C', dist: 5 },\n  ],\n  { columns: ['step', 'node', 'dist'], format: 'markdown' },\n);\nreturn { lineCount: trace.split('\\n').length, trace };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-pillar-errors",
      "scope": "public",
      "name": "6. Lỗi, Kiểm định & Chẩn đoán",
      "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
      "groups": [
        {
          "id": "fastgraph-errors-serialization",
          "name": "6. Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
          "items": [
            {
              "id": "fastgraph-errorcode",
              "groupId": "fastgraph-errors-serialization",
              "name": "ErrorCode",
              "title": "ErrorCode (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm errors-serialization, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ErrorCode } from 'fastgraph/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-errordetails",
              "groupId": "fastgraph-errors-serialization",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm errors-serialization, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ErrorDetails } from 'fastgraph/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-fastgraph-error-codes",
              "groupId": "fastgraph-errors-serialization",
              "name": "FASTGRAPH_ERROR_CODES",
              "title": "FASTGRAPH_ERROR_CODES (fastgraph/errors)",
              "kind": "const",
              "subpath": "fastgraph/errors",
              "summary": "Biểu tượng const thuộc nhóm errors-serialization, export từ \"fastgraph/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/errors) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTGRAPH_ERROR_CODES } from 'fastgraph/errors';",
                "parameters": []
              },
              "exampleCode": "import { FASTGRAPH_ERROR_CODES } from 'fastgraph/errors';\n\nconst codes = Object.keys(FASTGRAPH_ERROR_CODES);\nreturn { count: codes.length, hasInvalidInput: codes.includes('INVALID_INPUT'), sample: codes.slice(0, 6) };"
            },
            {
              "id": "fastgraph-fastgrapherror",
              "groupId": "fastgraph-errors-serialization",
              "name": "FastGraphError",
              "title": "FastGraphError (fastgraph/errors)",
              "kind": "class",
              "subpath": "fastgraph/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"fastgraph/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/errors) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastGraphError } from 'fastgraph/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastGraphError, FASTGRAPH_ERROR_CODES } from 'fastgraph/errors';\n\nconst err = new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'demoOp', 'Sample validation failure', { field: 'order' });\nreturn { name: err.name, code: err.code, operation: err.operation, message: err.message };"
            },
            {
              "id": "fastgraph-formatprop",
              "groupId": "fastgraph-errors-serialization",
              "name": "formatProp",
              "title": "formatProp (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatProp } from 'fastgraph';",
                "parameters": []
              },
              "exampleCode": "import { formatProp } from 'fastgraph';\n\nconst numFormatted = formatProp(Math.PI, { precision: 4 });\nconst fallbackFormatted = formatProp(undefined, { fallback: 'N/A' });\nreturn { numFormatted, fallbackFormatted };"
            },
            {
              "id": "fastgraph-formatpropoptions",
              "groupId": "fastgraph-errors-serialization",
              "name": "FormatPropOptions",
              "title": "FormatPropOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm errors-serialization, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FormatPropOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { FormatPropOptions } from 'fastgraph/types';\n\nreturn { exported: typeof FormatPropOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-isfastgrapherror",
              "groupId": "fastgraph-errors-serialization",
              "name": "isFastGraphError",
              "title": "isFastGraphError (fastgraph/errors)",
              "kind": "function",
              "subpath": "fastgraph/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"fastgraph/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/errors) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastGraphError } from 'fastgraph/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastGraphError, FASTGRAPH_ERROR_CODES, isFastGraphError } from 'fastgraph/errors';\n\nconst fgErr = new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'lookup', 'Missing node');\nconst stdErr = new Error('plain');\nreturn { isFg: isFastGraphError(fgErr), isStd: isFastGraphError(stdErr) };"
            },
            {
              "id": "fastgraph-isfastgrapherrorcode",
              "groupId": "fastgraph-errors-serialization",
              "name": "isFastGraphErrorCode",
              "title": "isFastGraphErrorCode (fastgraph/errors)",
              "kind": "function",
              "subpath": "fastgraph/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"fastgraph/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/errors) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastGraphErrorCode } from 'fastgraph/errors';",
                "parameters": []
              },
              "exampleCode": "import { isFastGraphErrorCode } from 'fastgraph/errors';\n\nreturn {\n  validCode: isFastGraphErrorCode('PARSE_ERROR'),\n  invalidCode: isFastGraphErrorCode('UNKNOWN_XYZ'),\n};"
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-pillar-types",
      "scope": "public",
      "name": "7. Hợp đồng TypeScript",
      "description": "Kiểu Options đầu vào, Models/Results đầu ra và hợp đồng SceneIR/Theme.",
      "groups": [
        {
          "id": "fastgraph-types-options",
          "name": "7a. Tham số đầu vào, Tùy chọn & Cấu hình",
          "description": "Các kiểu Options, Input, Config, Spec, Params, Policy và Rule truyền vào hàm.",
          "items": [
            {
              "id": "fastgraph-abortsignallike",
              "groupId": "fastgraph-types-options",
              "name": "AbortSignalLike",
              "title": "AbortSignalLike (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AbortSignalLike } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { AbortSignalLike } from 'fastgraph/types';\n\nreturn { exported: typeof AbortSignalLike, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-bellmanfordoptions",
              "groupId": "fastgraph-types-options",
              "name": "BellmanFordOptions",
              "title": "BellmanFordOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BellmanFordOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { BellmanFordOptions } from 'fastgraph/types';\n\nreturn { exported: typeof BellmanFordOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-bipartitematchingoptions",
              "groupId": "fastgraph-types-options",
              "name": "BipartiteMatchingOptions",
              "title": "BipartiteMatchingOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BipartiteMatchingOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { BipartiteMatchingOptions } from 'fastgraph/types';\n\nreturn { exported: typeof BipartiteMatchingOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-canvasrenderoptions",
              "groupId": "fastgraph-types-options",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastgraph/types';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-connectivityanalysisoptions",
              "groupId": "fastgraph-types-options",
              "name": "ConnectivityAnalysisOptions",
              "title": "ConnectivityAnalysisOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConnectivityAnalysisOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ConnectivityAnalysisOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ConnectivityAnalysisOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-contextoptions",
              "groupId": "fastgraph-types-options",
              "name": "ContextOptions",
              "title": "ContextOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ContextOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-contextsettings",
              "groupId": "fastgraph-types-options",
              "name": "ContextSettings",
              "title": "ContextSettings (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextSettings } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextSettings } from 'fastgraph/types';\n\nreturn { exported: typeof ContextSettings, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-convexhulloptions",
              "groupId": "fastgraph-types-options",
              "name": "ConvexHullOptions",
              "title": "ConvexHullOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConvexHullOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ConvexHullOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ConvexHullOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-delimitedoptions",
              "groupId": "fastgraph-types-options",
              "name": "DelimitedOptions",
              "title": "DelimitedOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DelimitedOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { DelimitedOptions } from 'fastgraph/types';\n\nreturn { exported: typeof DelimitedOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-dijkstraoptions",
              "groupId": "fastgraph-types-options",
              "name": "DijkstraOptions",
              "title": "DijkstraOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DijkstraOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { DijkstraOptions } from 'fastgraph/types';\n\nreturn { exported: typeof DijkstraOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-euleroptions",
              "groupId": "fastgraph-types-options",
              "name": "EulerOptions",
              "title": "EulerOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EulerOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { EulerOptions } from 'fastgraph/types';\n\nreturn { exported: typeof EulerOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-extremaloptions",
              "groupId": "fastgraph-types-options",
              "name": "ExtremalOptions",
              "title": "ExtremalOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExtremalOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ExtremalOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ExtremalOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-globalsetupoptions",
              "groupId": "fastgraph-types-options",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetupOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphcoloringoptions",
              "groupId": "fastgraph-types-options",
              "name": "GraphColoringOptions",
              "title": "GraphColoringOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphColoringOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphColoringOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphColoringOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphdecompositionoptions",
              "groupId": "fastgraph-types-options",
              "name": "GraphDecompositionOptions",
              "title": "GraphDecompositionOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphDecompositionOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphDecompositionOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphDecompositionOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphedgeinput",
              "groupId": "fastgraph-types-options",
              "name": "GraphEdgeInput",
              "title": "GraphEdgeInput (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphEdgeInput } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphEdgeInput } from 'fastgraph/types';\n\nreturn { exported: typeof GraphEdgeInput, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphicmatroidoptions",
              "groupId": "fastgraph-types-options",
              "name": "GraphicMatroidOptions",
              "title": "GraphicMatroidOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphicMatroidOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphicMatroidOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphicMatroidOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphisomorphismoptions",
              "groupId": "fastgraph-types-options",
              "name": "GraphIsomorphismOptions",
              "title": "GraphIsomorphismOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphIsomorphismOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphIsomorphismOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphIsomorphismOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphspec",
              "groupId": "fastgraph-types-options",
              "name": "GraphSpec",
              "title": "GraphSpec (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphSpec } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphSpec } from 'fastgraph/types';\n\nreturn { exported: typeof GraphSpec, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphtransformoptions",
              "groupId": "fastgraph-types-options",
              "name": "GraphTransformOptions",
              "title": "GraphTransformOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphTransformOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphTransformOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphTransformOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-gridtilingoptions",
              "groupId": "fastgraph-types-options",
              "name": "GridTilingOptions",
              "title": "GridTilingOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GridTilingOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GridTilingOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GridTilingOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-hamiltonoptions",
              "groupId": "fastgraph-types-options",
              "name": "HamiltonOptions",
              "title": "HamiltonOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HamiltonOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { HamiltonOptions } from 'fastgraph/types';\n\nreturn { exported: typeof HamiltonOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-latticepolygonoptions",
              "groupId": "fastgraph-types-options",
              "name": "LatticePolygonOptions",
              "title": "LatticePolygonOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatticePolygonOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { LatticePolygonOptions } from 'fastgraph/types';\n\nreturn { exported: typeof LatticePolygonOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-maxflowoptions",
              "groupId": "fastgraph-types-options",
              "name": "MaxFlowOptions",
              "title": "MaxFlowOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MaxFlowOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { MaxFlowOptions } from 'fastgraph/types';\n\nreturn { exported: typeof MaxFlowOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-mstoptions",
              "groupId": "fastgraph-types-options",
              "name": "MstOptions",
              "title": "MstOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MstOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { MstOptions } from 'fastgraph/types';\n\nreturn { exported: typeof MstOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-pointinput",
              "groupId": "fastgraph-types-options",
              "name": "PointInput",
              "title": "PointInput (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PointInput } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { PointInput } from 'fastgraph/types';\n\nreturn { exported: typeof PointInput, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-pointsgraphoptions",
              "groupId": "fastgraph-types-options",
              "name": "PointsGraphOptions",
              "title": "PointsGraphOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PointsGraphOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { PointsGraphOptions } from 'fastgraph/types';\n\nreturn { exported: typeof PointsGraphOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-pruferoptions",
              "groupId": "fastgraph-types-options",
              "name": "PruferOptions",
              "title": "PruferOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PruferOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { PruferOptions } from 'fastgraph/types';\n\nreturn { exported: typeof PruferOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-rendermatrixoptions",
              "groupId": "fastgraph-types-options",
              "name": "RenderMatrixOptions",
              "title": "RenderMatrixOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderMatrixOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { RenderMatrixOptions } from 'fastgraph/types';\n\nreturn { exported: typeof RenderMatrixOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-renderproofboxoptions",
              "groupId": "fastgraph-types-options",
              "name": "RenderProofBoxOptions",
              "title": "RenderProofBoxOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderProofBoxOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { RenderProofBoxOptions } from 'fastgraph/types';\n\nreturn { exported: typeof RenderProofBoxOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-rendertableoptions",
              "groupId": "fastgraph-types-options",
              "name": "RenderTableOptions",
              "title": "RenderTableOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderTableOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { RenderTableOptions } from 'fastgraph/types';\n\nreturn { exported: typeof RenderTableOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-rendertraceoptions",
              "groupId": "fastgraph-types-options",
              "name": "RenderTraceOptions",
              "title": "RenderTraceOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderTraceOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { RenderTraceOptions } from 'fastgraph/types';\n\nreturn { exported: typeof RenderTraceOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-sceneoptions",
              "groupId": "fastgraph-types-options",
              "name": "SceneOptions",
              "title": "SceneOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { SceneOptions } from 'fastgraph/types';\n\nreturn { exported: typeof SceneOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-svgrenderoptions",
              "groupId": "fastgraph-types-options",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastgraph/types';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-tableoptions",
              "groupId": "fastgraph-types-options",
              "name": "TableOptions",
              "title": "TableOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TableOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TableOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-traversaloptions",
              "groupId": "fastgraph-types-options",
              "name": "TraversalOptions",
              "title": "TraversalOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TraversalOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TraversalOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TraversalOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-treeanalysisoptions",
              "groupId": "fastgraph-types-options",
              "name": "TreeAnalysisOptions",
              "title": "TreeAnalysisOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TreeAnalysisOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TreeAnalysisOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TreeAnalysisOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-treedecompositionoptions",
              "groupId": "fastgraph-types-options",
              "name": "TreeDecompositionOptions",
              "title": "TreeDecompositionOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TreeDecompositionOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TreeDecompositionOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TreeDecompositionOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-truefalseiteminput",
              "groupId": "fastgraph-types-options",
              "name": "TrueFalseItemInput",
              "title": "TrueFalseItemInput (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrueFalseItemInput } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TrueFalseItemInput } from 'fastgraph/types';\n\nreturn { exported: typeof TrueFalseItemInput, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-twosatoptions",
              "groupId": "fastgraph-types-options",
              "name": "TwoSatOptions",
              "title": "TwoSatOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TwoSatOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TwoSatOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TwoSatOptions, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-viewportoptions",
              "groupId": "fastgraph-types-options",
              "name": "ViewportOptions",
              "title": "ViewportOptions (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ViewportOptions } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ViewportOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ViewportOptions, from: 'fastgraph/types' };"
            }
          ]
        },
        {
          "id": "fastgraph-types-models-results",
          "name": "7b. Mô hình Lõi, Kết quả & Payload",
          "description": "Thực thể dữ liệu/toán học lõi, kiểu Result, Payload, Summary, Report và Cache.",
          "items": [
            {
              "id": "fastgraph-arborescenceresult",
              "groupId": "fastgraph-types-models-results",
              "name": "ArborescenceResult",
              "title": "ArborescenceResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ArborescenceResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ArborescenceResult } from 'fastgraph/types';\n\nreturn { exported: typeof ArborescenceResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-baseentity",
              "groupId": "fastgraph-types-models-results",
              "name": "BaseEntity",
              "title": "BaseEntity (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BaseEntity } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { BaseEntity } from 'fastgraph/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-bellmanfordresult",
              "groupId": "fastgraph-types-models-results",
              "name": "BellmanFordResult",
              "title": "BellmanFordResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BellmanFordResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { BellmanFordResult } from 'fastgraph/types';\n\nreturn { exported: typeof BellmanFordResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-bigrat",
              "groupId": "fastgraph-types-models-results",
              "name": "BigRat",
              "title": "BigRat (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRat } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { BigRat } from 'fastgraph/types';\n\nreturn { exported: typeof BigRat, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-bipartitematchingresult",
              "groupId": "fastgraph-types-models-results",
              "name": "BipartiteMatchingResult",
              "title": "BipartiteMatchingResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BipartiteMatchingResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { BipartiteMatchingResult } from 'fastgraph/types';\n\nreturn { exported: typeof BipartiteMatchingResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-bounds",
              "groupId": "fastgraph-types-models-results",
              "name": "Bounds",
              "title": "Bounds (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { Bounds } from 'fastgraph/types';\n\nreturn { exported: typeof Bounds, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-circleprimitive",
              "groupId": "fastgraph-types-models-results",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CirclePrimitive } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { CirclePrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-connectivityanalysisresult",
              "groupId": "fastgraph-types-models-results",
              "name": "ConnectivityAnalysisResult",
              "title": "ConnectivityAnalysisResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConnectivityAnalysisResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ConnectivityAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof ConnectivityAnalysisResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-contextstore",
              "groupId": "fastgraph-types-models-results",
              "name": "ContextStore",
              "title": "ContextStore (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextStore } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextStore } from 'fastgraph/types';\n\nreturn { exported: typeof ContextStore, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-convexhullresult",
              "groupId": "fastgraph-types-models-results",
              "name": "ConvexHullResult",
              "title": "ConvexHullResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConvexHullResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ConvexHullResult } from 'fastgraph/types';\n\nreturn { exported: typeof ConvexHullResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-coreentitykind",
              "groupId": "fastgraph-types-models-results",
              "name": "CoreEntityKind",
              "title": "CoreEntityKind (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CoreEntityKind } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { CoreEntityKind } from 'fastgraph/types';\n\nreturn { exported: typeof CoreEntityKind, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-cyclotomicresult",
              "groupId": "fastgraph-types-models-results",
              "name": "CyclotomicResult",
              "title": "CyclotomicResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CyclotomicResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { CyclotomicResult } from 'fastgraph/types';\n\nreturn { exported: typeof CyclotomicResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-daganalysisresult",
              "groupId": "fastgraph-types-models-results",
              "name": "DagAnalysisResult",
              "title": "DagAnalysisResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DagAnalysisResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { DagAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof DagAnalysisResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-degreesequencecheckresult",
              "groupId": "fastgraph-types-models-results",
              "name": "DegreeSequenceCheckResult",
              "title": "DegreeSequenceCheckResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DegreeSequenceCheckResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { DegreeSequenceCheckResult } from 'fastgraph/types';\n\nreturn { exported: typeof DegreeSequenceCheckResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-determinantresult",
              "groupId": "fastgraph-types-models-results",
              "name": "DeterminantResult",
              "title": "DeterminantResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DeterminantResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { DeterminantResult } from 'fastgraph/types';\n\nreturn { exported: typeof DeterminantResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-dijkstraresult",
              "groupId": "fastgraph-types-models-results",
              "name": "DijkstraResult",
              "title": "DijkstraResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DijkstraResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { DijkstraResult } from 'fastgraph/types';\n\nreturn { exported: typeof DijkstraResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-dominoplacement",
              "groupId": "fastgraph-types-models-results",
              "name": "DominoPlacement",
              "title": "DominoPlacement (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DominoPlacement } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { DominoPlacement } from 'fastgraph/types';\n\nreturn { exported: typeof DominoPlacement, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-eulerresult",
              "groupId": "fastgraph-types-models-results",
              "name": "EulerResult",
              "title": "EulerResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EulerResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { EulerResult } from 'fastgraph/types';\n\nreturn { exported: typeof EulerResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-extremalanalysisresult",
              "groupId": "fastgraph-types-models-results",
              "name": "ExtremalAnalysisResult",
              "title": "ExtremalAnalysisResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExtremalAnalysisResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ExtremalAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof ExtremalAnalysisResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-fareysequenceresult",
              "groupId": "fastgraph-types-models-results",
              "name": "FareySequenceResult",
              "title": "FareySequenceResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FareySequenceResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { FareySequenceResult } from 'fastgraph/types';\n\nreturn { exported: typeof FareySequenceResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-floydwarshallresult",
              "groupId": "fastgraph-types-models-results",
              "name": "FloydWarshallResult",
              "title": "FloydWarshallResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FloydWarshallResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { FloydWarshallResult } from 'fastgraph/types';\n\nreturn { exported: typeof FloydWarshallResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-generalmatchingresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GeneralMatchingResult",
              "title": "GeneralMatchingResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GeneralMatchingResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GeneralMatchingResult } from 'fastgraph/types';\n\nreturn { exported: typeof GeneralMatchingResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphalgebraresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphAlgebraResult",
              "title": "GraphAlgebraResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphAlgebraResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphAlgebraResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphAlgebraResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphanalysisresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphAnalysisResult",
              "title": "GraphAnalysisResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphAnalysisResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphAnalysisResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphclassanalysisresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphClassAnalysisResult",
              "title": "GraphClassAnalysisResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphClassAnalysisResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphClassAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphClassAnalysisResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphcoloringresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphColoringResult",
              "title": "GraphColoringResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphColoringResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphColoringResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphColoringResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphcoverresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphCoverResult",
              "title": "GraphCoverResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphCoverResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphCoverResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphCoverResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphdecompositionresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphDecompositionResult",
              "title": "GraphDecompositionResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphDecompositionResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphDecompositionResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphDecompositionResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphedge",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphEdge",
              "title": "GraphEdge (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphEdge } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphEdge } from 'fastgraph/types';\n\nreturn { exported: typeof GraphEdge, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphentity",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphEntity",
              "title": "GraphEntity (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphEntity } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphEntity } from 'fastgraph/types';\n\nreturn { exported: typeof GraphEntity, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphicmatroidresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphicMatroidResult",
              "title": "GraphicMatroidResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphicMatroidResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphicMatroidResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphicMatroidResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphisomorphismresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphIsomorphismResult",
              "title": "GraphIsomorphismResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphIsomorphismResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphIsomorphismResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphIsomorphismResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphspecobject",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphSpecObject",
              "title": "GraphSpecObject (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphSpecObject } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphSpecObject } from 'fastgraph/types';\n\nreturn { exported: typeof GraphSpecObject, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphtransformop",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphTransformOp",
              "title": "GraphTransformOp (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphTransformOp } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphTransformOp } from 'fastgraph/types';\n\nreturn { exported: typeof GraphTransformOp, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphverificationexpected",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphVerificationExpected",
              "title": "GraphVerificationExpected (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphVerificationExpected } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphVerificationExpected } from 'fastgraph/types';\n\nreturn { exported: typeof GraphVerificationExpected, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-graphverificationresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GraphVerificationResult",
              "title": "GraphVerificationResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphVerificationResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GraphVerificationResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphVerificationResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-gridtilingresult",
              "groupId": "fastgraph-types-models-results",
              "name": "GridTilingResult",
              "title": "GridTilingResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GridTilingResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { GridTilingResult } from 'fastgraph/types';\n\nreturn { exported: typeof GridTilingResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-hamiltonresult",
              "groupId": "fastgraph-types-models-results",
              "name": "HamiltonResult",
              "title": "HamiltonResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HamiltonResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { HamiltonResult } from 'fastgraph/types';\n\nreturn { exported: typeof HamiltonResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-hittestresult",
              "groupId": "fastgraph-types-models-results",
              "name": "HitTestResult",
              "title": "HitTestResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { HitTestResult } from 'fastgraph/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-identifier",
              "groupId": "fastgraph-types-models-results",
              "name": "Identifier",
              "title": "Identifier (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { Identifier } from 'fastgraph/types';\n\nreturn { exported: typeof Identifier, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-landausequencecheckresult",
              "groupId": "fastgraph-types-models-results",
              "name": "LandauSequenceCheckResult",
              "title": "LandauSequenceCheckResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LandauSequenceCheckResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { LandauSequenceCheckResult } from 'fastgraph/types';\n\nreturn { exported: typeof LandauSequenceCheckResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-latticepolygonanalysisresult",
              "groupId": "fastgraph-types-models-results",
              "name": "LatticePolygonAnalysisResult",
              "title": "LatticePolygonAnalysisResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatticePolygonAnalysisResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { LatticePolygonAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof LatticePolygonAnalysisResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-legenditem",
              "groupId": "fastgraph-types-models-results",
              "name": "LegendItem",
              "title": "LegendItem (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LegendItem } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { LegendItem } from 'fastgraph/types';\n\nreturn { exported: typeof LegendItem, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-lineprimitive",
              "groupId": "fastgraph-types-models-results",
              "name": "LinePrimitive",
              "title": "LinePrimitive (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinePrimitive } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { LinePrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof LinePrimitive, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-mathvalue",
              "groupId": "fastgraph-types-models-results",
              "name": "MathValue",
              "title": "MathValue (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MathValue } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { MathValue } from 'fastgraph/types';\n\nreturn { exported: typeof MathValue, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-maxflowedgeresult",
              "groupId": "fastgraph-types-models-results",
              "name": "MaxFlowEdgeResult",
              "title": "MaxFlowEdgeResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MaxFlowEdgeResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { MaxFlowEdgeResult } from 'fastgraph/types';\n\nreturn { exported: typeof MaxFlowEdgeResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-maxflowresult",
              "groupId": "fastgraph-types-models-results",
              "name": "MaxFlowResult",
              "title": "MaxFlowResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MaxFlowResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { MaxFlowResult } from 'fastgraph/types';\n\nreturn { exported: typeof MaxFlowResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-mstresult",
              "groupId": "fastgraph-types-models-results",
              "name": "MstResult",
              "title": "MstResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MstResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { MstResult } from 'fastgraph/types';\n\nreturn { exported: typeof MstResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-payload",
              "groupId": "fastgraph-types-models-results",
              "name": "Payload",
              "title": "Payload (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { Payload } from 'fastgraph/types';\n\nreturn { exported: typeof Payload, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-point2d",
              "groupId": "fastgraph-types-models-results",
              "name": "Point2D",
              "title": "Point2D (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Point2D } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { Point2D } from 'fastgraph/types';\n\nreturn { exported: typeof Point2D, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-polylineprimitive",
              "groupId": "fastgraph-types-models-results",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolylinePrimitive } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { PolylinePrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-prufercoderesult",
              "groupId": "fastgraph-types-models-results",
              "name": "PruferCodeResult",
              "title": "PruferCodeResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PruferCodeResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { PruferCodeResult } from 'fastgraph/types';\n\nreturn { exported: typeof PruferCodeResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-rectprimitive",
              "groupId": "fastgraph-types-models-results",
              "name": "RectPrimitive",
              "title": "RectPrimitive (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RectPrimitive } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { RectPrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof RectPrimitive, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-table",
              "groupId": "fastgraph-types-models-results",
              "name": "Table",
              "title": "Table (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Table } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { Table } from 'fastgraph/types';\n\nreturn { exported: typeof Table, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-textprimitive",
              "groupId": "fastgraph-types-models-results",
              "name": "TextPrimitive",
              "title": "TextPrimitive (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TextPrimitive } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TextPrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof TextPrimitive, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-tickset",
              "groupId": "fastgraph-types-models-results",
              "name": "TickSet",
              "title": "TickSet (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TickSet } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TickSet } from 'fastgraph/types';\n\nreturn { exported: typeof TickSet, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-tournamentanalysisresult",
              "groupId": "fastgraph-types-models-results",
              "name": "TournamentAnalysisResult",
              "title": "TournamentAnalysisResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TournamentAnalysisResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TournamentAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof TournamentAnalysisResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-traversalresult",
              "groupId": "fastgraph-types-models-results",
              "name": "TraversalResult",
              "title": "TraversalResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TraversalResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TraversalResult } from 'fastgraph/types';\n\nreturn { exported: typeof TraversalResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-treeanalysisresult",
              "groupId": "fastgraph-types-models-results",
              "name": "TreeAnalysisResult",
              "title": "TreeAnalysisResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TreeAnalysisResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TreeAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof TreeAnalysisResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-treedecompositionresult",
              "groupId": "fastgraph-types-models-results",
              "name": "TreeDecompositionResult",
              "title": "TreeDecompositionResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TreeDecompositionResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TreeDecompositionResult } from 'fastgraph/types';\n\nreturn { exported: typeof TreeDecompositionResult, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-truefalseitem",
              "groupId": "fastgraph-types-models-results",
              "name": "TrueFalseItem",
              "title": "TrueFalseItem (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrueFalseItem } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TrueFalseItem } from 'fastgraph/types';\n\nreturn { exported: typeof TrueFalseItem, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-twosatclause",
              "groupId": "fastgraph-types-models-results",
              "name": "TwoSatClause",
              "title": "TwoSatClause (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TwoSatClause } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TwoSatClause } from 'fastgraph/types';\n\nreturn { exported: typeof TwoSatClause, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-twosatliteral",
              "groupId": "fastgraph-types-models-results",
              "name": "TwoSatLiteral",
              "title": "TwoSatLiteral (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TwoSatLiteral } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TwoSatLiteral } from 'fastgraph/types';\n\nreturn { exported: typeof TwoSatLiteral, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-twosatresult",
              "groupId": "fastgraph-types-models-results",
              "name": "TwoSatResult",
              "title": "TwoSatResult (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TwoSatResult } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { TwoSatResult } from 'fastgraph/types';\n\nreturn { exported: typeof TwoSatResult, from: 'fastgraph/types' };"
            }
          ]
        },
        {
          "id": "fastgraph-types-graphics-theme",
          "name": "7c. Hợp đồng Đồ họa, SceneIR & Theme",
          "description": "Kiểu node SceneIR, driver/handle SVG & Canvas, tọa độ khung nhìn và cấu trúc Theme.",
          "items": [
            {
              "id": "fastgraph-canvas2dcontextlike",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastgraph/types';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-canvaslike",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "CanvasLike",
              "title": "CanvasLike (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasLike } from 'fastgraph/types';\n\nreturn { exported: typeof CanvasLike, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-canvasrendersummary",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastgraph/types';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-latexlabel",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "LatexLabel",
              "title": "LatexLabel (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabel } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { LatexLabel } from 'fastgraph/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-layer",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "Layer",
              "title": "Layer (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Layer } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { Layer } from 'fastgraph/types';\n\nreturn { exported: typeof Layer, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-sceneir",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "SceneIR",
              "title": "SceneIR (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneIR } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { SceneIR } from 'fastgraph/types';\n\nreturn { exported: typeof SceneIR, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-sceneprimitive",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ScenePrimitive } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ScenePrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-stroke",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "Stroke",
              "title": "Stroke (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Stroke } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { Stroke } from 'fastgraph/types';\n\nreturn { exported: typeof Stroke, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-thememeta",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeMeta } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-themeslot",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "ThemeSlot",
              "title": "ThemeSlot (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlot } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSlot } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeSlot, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-themeslots",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSlots } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastgraph/types' };"
            },
            {
              "id": "fastgraph-viewport",
              "groupId": "fastgraph-types-graphics-theme",
              "name": "Viewport",
              "title": "Viewport (fastgraph/types)",
              "kind": "type",
              "subpath": "fastgraph/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastgraph/types\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/types) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'fastgraph/types';",
                "parameters": []
              },
              "exampleCode": "import { Viewport } from 'fastgraph/types';\n\nreturn { exported: typeof Viewport, from: 'fastgraph/types' };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-internal",
      "scope": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastgraph-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastgraph-internal-math-advanced-flow-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/math/advanced-flow.ts",
              "title": "Module nội bộ math/advanced-flow.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/advanced-flow.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
              "modules": [
                {
                  "name": "src/internal/math/advanced-flow.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/advanced-flow.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/advanced-flow.ts"
            },
            {
              "id": "fastgraph-internal-math-connectivity-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/math/connectivity.ts",
              "title": "Module nội bộ math/connectivity.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/connectivity.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
              "modules": [
                {
                  "name": "src/internal/math/connectivity.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/connectivity.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/connectivity.ts"
            },
            {
              "id": "fastgraph-internal-math-covering-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/math/covering.ts",
              "title": "Module nội bộ math/covering.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/covering.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
              "modules": [
                {
                  "name": "src/internal/math/covering.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/covering.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/covering.ts"
            },
            {
              "id": "fastgraph-internal-math-decompositions-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/math/decompositions.ts",
              "title": "Module nội bộ math/decompositions.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/decompositions.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
              "modules": [
                {
                  "name": "src/internal/math/decompositions.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/decompositions.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/decompositions.ts"
            },
            {
              "id": "fastgraph-internal-math-graph-classes-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/math/graph-classes.ts",
              "title": "Module nội bộ math/graph-classes.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/graph-classes.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
              "modules": [
                {
                  "name": "src/internal/math/graph-classes.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/graph-classes.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/graph-classes.ts"
            },
            {
              "id": "fastgraph-internal-math-index-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/math/index.ts",
              "title": "Module nội bộ math/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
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
              "id": "fastgraph-internal-math-planarity-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/math/planarity.ts",
              "title": "Module nội bộ math/planarity.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/planarity.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
              "modules": [
                {
                  "name": "src/internal/math/planarity.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/planarity.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/planarity.ts"
            },
            {
              "id": "fastgraph-internal-math-spectral-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/math/spectral.ts",
              "title": "Module nội bộ math/spectral.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/spectral.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
              "modules": [
                {
                  "name": "src/internal/math/spectral.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/spectral.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/spectral.ts"
            },
            {
              "id": "fastgraph-internal-utils-freeze-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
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
              "id": "fastgraph-internal-validation-index-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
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
