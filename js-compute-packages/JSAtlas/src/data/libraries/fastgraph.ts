import type { JsLibrary } from '../../types/atlas';

export const fastgraphLibrary: JsLibrary = {
  "id": "fastgraph",
  "name": "FastGraph",
  "packageName": "fastgraph",
  "version": "2.0.0",
  "description": "Lý thuyết đồ thị số học chính xác, hình học rời rạc, sinh đề thi THPT 2025+ và driver SVG/Canvas.",
  "stats": {
    "computeCount": 45,
    "sceneBuilderCount": 15,
    "typeCount": 131,
    "internalCount": 11,
    "visualExampleCount": 5,
    "handwrittenMweCount": 2,
    "exampleCount": 0
  },
  "capabilities": {
    "supported": [
      {
        "id": "graph-paths",
        "title": "Đồ thị & Thuật toán Đường đi / Cây khung",
        "summary": "BFS, DFS, Dijkstra, Floyd-Warshall, Kruskal/Prim MST, luồng cực đại & cặp ghép.",
        "apiIds": [
          "fastgraph-creategraph",
          "fastgraph-dijkstra",
          "fastgraph-floydwarshall",
          "fastgraph-buildscene"
        ],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "graph-discrete",
        "title": "Chu trình Euler/Hamilton, Tô màu & Đồ thị phẳng",
        "summary": "Kiểm tra tính liên thông, bậc đỉnh, tô màu đồ thị, đồ thị phân đôi và sinh đề thi.",
        "apiIds": [
          "fastgraph-colorgraph",
          "fastgraph-solveeuler",
          "fastgraph-solvehamilton",
          "fastgraph-renderdegreetable"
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
      "Tối ưu cho đồ thị học thuật quy mô vừa (<= 500 đỉnh) với bố cục lực/vòng tròn xác định."
    ],
    "gaps": [
      "Chưa hỗ trợ đồ thị lớn (large-scale network > 10.000 nút) hoặc bố cục Force-directed bất đồng bộ."
    ],
    "roadmap": [
      "Tăng cường ví dụ minh họa từng bước thuật toán (trace table + highlight cạnh đường đi ngắn nhất trên SceneIR)."
    ]
  },
  "examples": [],
  "majorGroups": [
    {
      "id": "fastgraph-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastgraph-graph-core",
          "name": "Khởi tạo, Biểu diễn & Cây",
          "description": "Khởi tạo đồ thị, mã Prüfer, Link-Cut Tree, biến đổi và kiểm chứng đồ thị.",
          "items": [
            {
              "id": "fastgraph-creategraph",
              "groupId": "fastgraph-graph-core",
              "name": "createGraph",
              "title": "createGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "create",
                "targetObject": "Graph"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo, Biểu diễn & Cây, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGraph } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "GraphEntity",
                "fields": [
                  {
                    "name": "directed",
                    "type": "boolean"
                  },
                  {
                    "name": "weighted",
                    "type": "boolean"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "adjacency",
                    "type": "Readonly<Record<string, readonly GraphEdge[]>>"
                  },
                  {
                    "name": "positions",
                    "type": "Readonly<Record<string, Point2D>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst g = createGraph('BridgeNet', {\n  directed: false,\n  vertices: ['S', 'A', 'B', 'T'],\n  edges: ['S--A/3', 'A--B/2', 'B--T/4', 'S--B/6'],\n});\nreturn { id: g.id, vertexCount: g.vertexCount, edgeCount: g.edgeCount, svgLen: renderSvg(g).length };",
              "exampleCaption": "Đầu vào: tham số mẫu của createGraph → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgraph-creategraphfrompoints",
              "groupId": "fastgraph-graph-core",
              "name": "createGraphFromPoints",
              "title": "createGraphFromPoints (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "create",
                "targetObject": "GraphFromPoints"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo, Biểu diễn & Cây, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGraphFromPoints } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphEntity",
                "fields": [
                  {
                    "name": "directed",
                    "type": "boolean"
                  },
                  {
                    "name": "weighted",
                    "type": "boolean"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "adjacency",
                    "type": "Readonly<Record<string, readonly GraphEdge[]>>"
                  },
                  {
                    "name": "positions",
                    "type": "Readonly<Record<string, Point2D>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createGraphFromPoints } from 'fastgraph';\n\nconst pts = [\n  { id: 'P1', x: 0, y: 0 },\n  { id: 'P2', x: 3, y: 0 },\n  { id: 'P3', x: 3, y: 4 },\n  { id: 'P4', x: 0, y: 4 },\n];\nconst g = createGraphFromPoints('RectKnn', pts, { connect: 'knn', k: 2, metric: 'euclidean' });\nreturn { id: g.id, vertexCount: g.vertexCount, edgeCount: g.edgeCount };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphEntity (json) bất biến."
            },
            {
              "id": "fastgraph-creategraphfromprufer",
              "groupId": "fastgraph-graph-core",
              "name": "createGraphFromPrufer",
              "title": "createGraphFromPrufer (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "create",
                "targetObject": "GraphFromPrufer"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo, Biểu diễn & Cây, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGraphFromPrufer } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphEntity",
                "fields": [
                  {
                    "name": "directed",
                    "type": "boolean"
                  },
                  {
                    "name": "weighted",
                    "type": "boolean"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "adjacency",
                    "type": "Readonly<Record<string, readonly GraphEdge[]>>"
                  },
                  {
                    "name": "positions",
                    "type": "Readonly<Record<string, Point2D>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createGraphFromPrufer } from 'fastgraph';\n\nconst tree = createGraphFromPrufer('PruferTree6', [1, 1, 2, 4]);\nreturn { id: tree.id, vertexCount: tree.vertexCount, edgeCount: tree.edgeCount, vertices: tree.vertices.map((v) => v.id) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphEntity (json) bất biến."
            },
            {
              "id": "fastgraph-toprufercode",
              "groupId": "fastgraph-graph-core",
              "name": "toPruferCode",
              "title": "toPruferCode (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "toPruferCode"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo, Biểu diễn & Cây, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toPruferCode } from 'fastgraph';",
                "parameters": [],
                "returnType": "PruferCodeResult"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "PruferCodeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'prufer-code'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "code",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "labels",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, toPruferCode } from 'fastgraph';\n\nconst tree = createGraph('TreeToPrufer', {\n  vertices: ['1', '2', '3', '4', '5', '6'],\n  edges: ['1--2', '1--3', '2--4', '2--5', '4--6'],\n});\nconst res = toPruferCode(tree);\nreturn { code: res.code, length: res.code.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PruferCodeResult (entity) bất biến."
            },
            {
              "id": "fastgraph-transformgraph",
              "groupId": "fastgraph-graph-core",
              "name": "transformGraph",
              "title": "transformGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "transformGraph"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo, Biểu diễn & Cây, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { transformGraph } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "GraphEntity",
                "fields": [
                  {
                    "name": "directed",
                    "type": "boolean"
                  },
                  {
                    "name": "weighted",
                    "type": "boolean"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "adjacency",
                    "type": "Readonly<Record<string, readonly GraphEdge[]>>"
                  },
                  {
                    "name": "positions",
                    "type": "Readonly<Record<string, Point2D>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, transformGraph } from 'fastgraph';\n\nconst c4 = createGraph('Cycle4', {\n  vertices: ['U1', 'U2', 'U3', 'U4'],\n  edges: ['U1--U2', 'U2--U3', 'U3--U4', 'U4--U1'],\n});\nconst comp = transformGraph('Cycle4Comp', c4, 'complement');\nreturn { originalEdges: c4.edgeCount, complementEdges: comp.edgeCount, id: comp.id };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphEntity (entity) bất biến."
            },
            {
              "id": "fastgraph-linkcuttree",
              "groupId": "fastgraph-graph-core",
              "name": "LinkCutTree",
              "title": "LinkCutTree (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "LinkCutTree"
              },
              "summary": "Biểu tượng class thuộc nhóm Khởi tạo, Biểu diễn & Cây, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinkCutTree } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { LinkCutTree } from 'fastgraph';\n\nconst lct = new LinkCutTree(['v1', 'v2', 'v3', 'v4'], { v1: 10, v2: 20, v3: 30, v4: 40 });\nlct.link('v1', 'v2');\nlct.link('v2', 'v3');\nlct.link('v3', 'v4');\nconst sumBefore = lct.pathSum('v1', 'v4');\nlct.cut('v2', 'v3');\nreturn { sumBefore, connectedAfterCut: lct.connected('v1', 'v4') };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastgraph-readprop",
              "groupId": "fastgraph-graph-core",
              "name": "readProp",
              "title": "readProp (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "readProp"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo, Biểu diễn & Cây, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { readProp } from 'fastgraph';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, readProp } from 'fastgraph';\n\nconst k3 = createGraph('TriangleK3', {\n  vertices: ['X', 'Y', 'Z'],\n  edges: ['X--Y', 'Y--Z', 'Z--X'],\n});\nconst id = readProp(k3, 'id');\nconst weighted = readProp(k3, 'weighted');\nreturn { id, weighted, vertices: readProp(k3, 'vertices').length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T (metrics) bất biến."
            },
            {
              "id": "fastgraph-getvalue",
              "groupId": "fastgraph-graph-core",
              "name": "getValue",
              "title": "getValue (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "Value"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo, Biểu diễn & Cây, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getValue } from 'fastgraph';",
                "parameters": [],
                "returnType": "T | undefined"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "T | undefined",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { getValue } from 'fastgraph';\n\nconst payload = { graph: { metrics: { diameter: 3, girth: 4 } } };\nconst diameter = getValue(payload, 'graph.metrics.diameter', 0);\nconst missing = getValue(payload, 'graph.metrics.radius', -1);\nreturn { diameter, missing };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T | undefined (metrics) bất biến."
            },
            {
              "id": "fastgraph-verifyresultgraph",
              "groupId": "fastgraph-graph-core",
              "name": "verifyResultGraph",
              "title": "verifyResultGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "check",
                "targetObject": "ResultGraph"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo, Biểu diễn & Cây, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { verifyResultGraph } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphVerificationResult"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "GraphVerificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-verification'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "valid",
                    "type": "boolean"
                  },
                  {
                    "name": "errors",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "summary",
                    "type": "{"
                  },
                  {
                    "name": "vertices",
                    "type": "number"
                  },
                  {
                    "name": "edges",
                    "type": "number"
                  },
                  {
                    "name": "directed",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createGraph, verifyResultGraph } from 'fastgraph';\n\nconst tree = createGraph('VerifyTree', {\n  vertices: ['N1', 'N2', 'N3', 'N4'],\n  edges: ['N1--N2', 'N2--N3', 'N3--N4'],\n});\nconst check = verifyResultGraph(tree, { directed: false, connected: true, tree: true, vertexCount: 4, edgeCount: 3 });\nreturn { passed: check.passed, mismatches: check.mismatches };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            }
          ]
        },
        {
          "id": "fastgraph-graph-paths",
          "name": "Duyệt đồ thị, Đường đi, Cây khung & Luồng",
          "description": "Duyệt BFS/DFS, đường đi ngắn nhất, cây khung, luồng cực đại và Euler/Hamilton.",
          "items": [
            {
              "id": "fastgraph-traversegraph",
              "groupId": "fastgraph-graph-paths",
              "name": "traverseGraph",
              "title": "traverseGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "traverseGraph"
              },
              "summary": "Biểu tượng function thuộc nhóm Duyệt đồ thị, Đường đi, Cây khung & Luồng, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { traverseGraph } from 'fastgraph';",
                "parameters": [],
                "returnType": "TraversalResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TraversalResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'traversal'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "order",
                    "type": "'bfs' | 'dfs'"
                  },
                  {
                    "name": "start",
                    "type": "string"
                  },
                  {
                    "name": "visited",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "parent",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "depth",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, traverseGraph } from 'fastgraph';\n\nconst g = createGraph('BfsTree', {\n  vertices: ['R', 'A', 'B', 'C', 'D'],\n  edges: ['R--A', 'R--B', 'A--C', 'B--D'],\n});\nconst res = traverseGraph(g, 'R', { order: 'bfs' });\nreturn { order: res.order, visited: res.visited, depthD: res.depth.D };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TraversalResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-dijkstra",
              "groupId": "fastgraph-graph-paths",
              "name": "dijkstra",
              "title": "Tìm đường đi ngắn nhất Dijkstra",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "dijkstra"
              },
              "summary": "Tính đường đi ngắn nhất trên đồ thị có trọng số hữu tỷ chính xác.",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "dijkstra(graph: Graph, options: DijkstraOptions): DijkstraResult",
                "parameters": [],
                "returnType": "DijkstraResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DijkstraResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'shortest-path'"
                  },
                  {
                    "name": "algorithm",
                    "type": "'dijkstra'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "source",
                    "type": "string"
                  },
                  {
                    "name": "target",
                    "type": "string | null"
                  },
                  {
                    "name": "distances",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "predecessors",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "path",
                    "type": "readonly string[] | null"
                  },
                  {
                    "name": "distance",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, dijkstra } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst road = createGraph('CityRoutes', {\n  vertices: ['Start', 'Mid1', 'Mid2', 'Goal'],\n  edges: ['Start--Mid1/2', 'Mid1--Goal/5', 'Start--Mid2/4', 'Mid2--Goal/1', 'Mid1--Mid2/1'],\n});\nconst res = dijkstra(road, 'Start', 'Goal');\nreturn {\n  distance: res.distance,\n  path: res.path,\n  svg: renderSvg(road),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của dijkstra → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR).",
              "scenarios": [
                {
                  "id": "compute",
                  "label": "Đường đi ngắn nhất 4 đỉnh",
                  "kind": "compute",
                  "code": "import { createGraph, dijkstra } from 'fastgraph';\n\nconst road = createGraph('CityRoutes', {\n  vertices: ['Start', 'Mid1', 'Mid2', 'Goal'],\n  edges: ['Start--Mid1/2', 'Mid1--Goal/5', 'Start--Mid2/4', 'Mid2--Goal/1', 'Mid1--Mid2/1'],\n});\nconst res = dijkstra(road, 'Start', 'Goal');\nreturn { distance: res.distance, path: res.path };",
                  "expectedOutput": "distance: 4, path: [\"Start\", \"Mid1\", \"Mid2\", \"Goal\"]"
                },
                {
                  "id": "visual",
                  "label": "Xuất sơ đồ đồ thị SVG",
                  "kind": "visual",
                  "code": "import { createGraph } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst road = createGraph('CityRoutes', {\n  vertices: ['Start', 'Mid1', 'Mid2', 'Goal'],\n  edges: ['Start--Mid1/2', 'Mid1--Goal/5', 'Start--Mid2/4', 'Mid2--Goal/1', 'Mid1--Mid2/1'],\n});\nconst svg = renderSvg(road);\nreturn { svg };",
                  "expectedOutput": "Chuỗi SVG đồ thị 4 đỉnh 5 cạnh có trọng số"
                },
                {
                  "id": "edge",
                  "label": "Đỉnh nguồn trùng đỉnh đích",
                  "kind": "edge",
                  "code": "import { createGraph, dijkstra } from 'fastgraph';\n\nconst g = createGraph('SelfLoopCheck', { vertices: ['A', 'B'], edges: ['A--B/3'] });\nconst res = dijkstra(g, 'A', 'A');\nreturn { distance: res.distance, path: res.path };",
                  "expectedOutput": "distance: 0, path: [\"A\"]"
                }
              ]
            },
            {
              "id": "fastgraph-bellmanford",
              "groupId": "fastgraph-graph-paths",
              "name": "bellmanFord",
              "title": "bellmanFord (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "bellmanFord"
              },
              "summary": "Biểu tượng function thuộc nhóm Duyệt đồ thị, Đường đi, Cây khung & Luồng, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { bellmanFord } from 'fastgraph';",
                "parameters": [],
                "returnType": "BellmanFordResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BellmanFordResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'shortest-path'"
                  },
                  {
                    "name": "algorithm",
                    "type": "'bellman-ford'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "source",
                    "type": "string"
                  },
                  {
                    "name": "target",
                    "type": "string | null"
                  },
                  {
                    "name": "distances",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "predecessors",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "path",
                    "type": "readonly string[] | null"
                  },
                  {
                    "name": "distance",
                    "type": "number | null"
                  },
                  {
                    "name": "hasNegativeCycle",
                    "type": "boolean"
                  },
                  {
                    "name": "negativeCycle",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, bellmanFord } from 'fastgraph';\n\nconst g = createGraph('NegWeightNet', {\n  directed: true,\n  vertices: ['S', 'A', 'B', 'T'],\n  edges: ['S->A/5', 'S->B/2', 'A->T/1', 'B->A/-4', 'B->T/6'],\n});\nconst res = bellmanFord(g, 'S', { target: 'T' });\nreturn {\n  distance: res.distance,\n  path: res.path,\n  hasNegativeCycle: res.hasNegativeCycle,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BellmanFordResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-floydwarshall",
              "groupId": "fastgraph-graph-paths",
              "name": "floydWarshall",
              "title": "floydWarshall (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "floydWarshall"
              },
              "summary": "Biểu tượng function thuộc nhóm Duyệt đồ thị, Đường đi, Cây khung & Luồng, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { floydWarshall } from 'fastgraph';",
                "parameters": [],
                "returnType": "FloydWarshallResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FloydWarshallResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'all-pairs-shortest-path'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "matrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "next",
                    "type": "readonly (readonly (string | null)[])[]"
                  },
                  {
                    "name": "hasNegativeCycle",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, floydWarshall } from 'fastgraph';\n\nconst net = createGraph('AllPairsNet', {\n  directed: true,\n  vertices: ['P', 'Q', 'R'],\n  edges: ['P->Q/3', 'Q->R/2', 'P->R/7', 'R->P/1'],\n});\nconst fw = floydWarshall(net);\nreturn { vertices: fw.vertices, hasNegativeCycle: fw.hasNegativeCycle, distPR: fw.matrix[0][2] };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FloydWarshallResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-solvemst",
              "groupId": "fastgraph-graph-paths",
              "name": "solveMST",
              "title": "solveMST (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "solve",
                "targetObject": "MST"
              },
              "summary": "Biểu tượng function thuộc nhóm Duyệt đồ thị, Đường đi, Cây khung & Luồng, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveMST } from 'fastgraph';",
                "parameters": [],
                "returnType": "MstResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MstResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'mst-solution'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "algorithm",
                    "type": "'kruskal' | 'prim'"
                  },
                  {
                    "name": "totalWeight",
                    "type": "number"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "isSpanningTree",
                    "type": "boolean"
                  },
                  {
                    "name": "componentCount",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, solveMST } from 'fastgraph';\n\nconst net = createGraph('FiberGrid', {\n  vertices: ['S1', 'S2', 'S3', 'S4'],\n  edges: ['S1--S2/4', 'S1--S3/1', 'S2--S3/2', 'S2--S4/5', 'S3--S4/3'],\n});\nconst mst = solveMST(net, { algorithm: 'kruskal' });\nreturn { totalWeight: mst.totalWeight, edgeCount: mst.edges.length, connected: mst.connected };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MstResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-solvearborescence",
              "groupId": "fastgraph-graph-paths",
              "name": "solveArborescence",
              "title": "solveArborescence (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "solve",
                "targetObject": "Arborescence"
              },
              "summary": "Biểu tượng function thuộc nhóm Duyệt đồ thị, Đường đi, Cây khung & Luồng, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveArborescence } from 'fastgraph';",
                "parameters": [],
                "returnType": "ArborescenceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ArborescenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'arborescence-solution'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "root",
                    "type": "string"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "totalWeight",
                    "type": "number"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, solveArborescence } from 'fastgraph';\n\nconst g = createGraph('ArbNet', {\n  directed: true,\n  vertices: ['R', 'A', 'B', 'C'],\n  edges: ['R->A/4', 'R->B/7', 'A->B/2', 'B->C/3', 'A->C/8'],\n});\nconst res = solveArborescence(g, 'R');\nreturn {\n  exists: res.exists,\n  totalWeight: res.totalWeight,\n  edgeCount: res.edges.length,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArborescenceResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-computemaxflow",
              "groupId": "fastgraph-graph-paths",
              "name": "computeMaxFlow",
              "title": "computeMaxFlow (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "MaxFlow"
              },
              "summary": "Biểu tượng function thuộc nhóm Duyệt đồ thị, Đường đi, Cây khung & Luồng, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeMaxFlow } from 'fastgraph';",
                "parameters": [],
                "returnType": "MaxFlowResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MaxFlowResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'max-flow'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "source",
                    "type": "string"
                  },
                  {
                    "name": "sink",
                    "type": "string"
                  },
                  {
                    "name": "maxFlow",
                    "type": "number"
                  },
                  {
                    "name": "feasible",
                    "type": "boolean"
                  },
                  {
                    "name": "totalCost",
                    "type": "number"
                  },
                  {
                    "name": "flows",
                    "type": "readonly MaxFlowEdgeResult[]"
                  },
                  {
                    "name": "residualGraph",
                    "type": "GraphEntity"
                  },
                  {
                    "name": "minCut",
                    "type": "{"
                  },
                  {
                    "name": "sourceSide",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "sinkSide",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "cutEdges",
                    "type": "readonly {"
                  },
                  {
                    "name": "from",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, computeMaxFlow } from 'fastgraph';\n\nconst net = createGraph('FlowNet', {\n  directed: true,\n  vertices: ['Src', 'U', 'V', 'Snk'],\n  edges: ['Src->U/10', 'Src->V/5', 'U->V/4', 'U->Snk/8', 'V->Snk/10'],\n});\nconst flow = computeMaxFlow(net, 'Src', 'Snk');\nreturn { maxFlow: flow.maxFlow, minCutEdges: flow.minCut.cutEdges.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MaxFlowResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-solveeuler",
              "groupId": "fastgraph-graph-paths",
              "name": "solveEuler",
              "title": "solveEuler (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "solve",
                "targetObject": "Euler"
              },
              "summary": "Biểu tượng function thuộc nhóm Duyệt đồ thị, Đường đi, Cây khung & Luồng, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveEuler } from 'fastgraph';",
                "parameters": [],
                "returnType": "EulerResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EulerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'euler-solution'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "type",
                    "type": "'circuit' | 'trail' | 'none'"
                  },
                  {
                    "name": "trail",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edgeIds",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, solveEuler } from 'fastgraph';\n\nconst house = createGraph('EulerTriangleChain', {\n  vertices: ['E1', 'E2', 'E3', 'E4'],\n  edges: ['E1--E2', 'E2--E3', 'E3--E1', 'E3--E4'],\n});\nconst res = solveEuler(house, { start: 'E3' });\nreturn { hasCircuit: res.hasCircuit, hasTrail: res.hasTrail, trailLength: res.trail.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EulerResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-explaineuler",
              "groupId": "fastgraph-graph-paths",
              "name": "explainEuler",
              "title": "explainEuler (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "explainEuler"
              },
              "summary": "Biểu tượng function thuộc nhóm Duyệt đồ thị, Đường đi, Cây khung & Luồng, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { explainEuler } from 'fastgraph';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { explainEuler } from 'fastgraph/serialization';\n\nconst g = createGraph('EulerCheck', {\n  vertices: ['V1', 'V2', 'V3', 'V4'],\n  edges: ['V1--V2', 'V2--V3', 'V3--V4', 'V4--V1'],\n});\nconst explanation = explainEuler(g);\nreturn { length: explanation.length, explanation };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastgraph-solvehamilton",
              "groupId": "fastgraph-graph-paths",
              "name": "solveHamilton",
              "title": "solveHamilton (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "solve",
                "targetObject": "Hamilton"
              },
              "summary": "Biểu tượng function thuộc nhóm Duyệt đồ thị, Đường đi, Cây khung & Luồng, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveHamilton } from 'fastgraph';",
                "parameters": [],
                "returnType": "HamiltonResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HamiltonResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'hamilton-solution'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "type",
                    "type": "'cycle' | 'path' | 'none'"
                  },
                  {
                    "name": "path",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "closed",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, solveHamilton } from 'fastgraph';\n\nconst k4 = createGraph('HamK4', {\n  vertices: ['H1', 'H2', 'H3', 'H4'],\n  edges: ['H1--H2', 'H2--H3', 'H3--H4', 'H4--H1', 'H1--H3', 'H2--H4'],\n});\nconst res = solveHamilton(k4, { cycle: true, start: 'H1' });\nreturn { found: res.found, isCycle: res.isCycle, path: res.path };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HamiltonResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastgraph-graph-structure",
          "name": "Tô màu, Cặp ghép & Kiểm định Đồ thị",
          "description": "Tô màu đồ thị, cặp ghép, phủ đỉnh, đẳng cấu và kiểm tra bậc đỉnh.",
          "items": [
            {
              "id": "fastgraph-colorgraph",
              "groupId": "fastgraph-graph-structure",
              "name": "colorGraph",
              "title": "Tô màu đồ thị (Graph Coloring)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "colorGraph"
              },
              "summary": "Tìm phép tô màu đỉnh hợp lệ với số màu tối thiểu.",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "colorGraph(graph: Graph, options?: ColoringOptions): ColoringResult",
                "parameters": [],
                "returnType": "GraphColoringResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphColoringResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-coloring'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "algorithm",
                    "type": "'dsatur' | 'welsh-powell' | 'greedy' | 'exact'"
                  },
                  {
                    "name": "target",
                    "type": "'vertices' | 'edges'"
                  },
                  {
                    "name": "chromaticNumber",
                    "type": "number"
                  },
                  {
                    "name": "chromaticIndex",
                    "type": "number | null"
                  },
                  {
                    "name": "colors",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "colorClasses",
                    "type": "readonly (readonly string[])[]"
                  },
                  {
                    "name": "valid",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, colorGraph } from 'fastgraph';\n\nconst g = createGraph('Wheel4', {\n  vertices: ['H', 'R1', 'R2', 'R3', 'R4'],\n  edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'],\n});\nconst res = colorGraph(g, { algorithm: 'dsatur' });\nreturn { chromaticNumber: res.chromaticNumber, colors: res.colors };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphColoringResult (metrics) bất biến.",
              "scenarios": [
                {
                  "id": "compute",
                  "label": "Tô màu bánh xe Wheel4 (DSATUR)",
                  "kind": "compute",
                  "code": "import { createGraph, colorGraph } from 'fastgraph';\n\nconst g = createGraph('Wheel4', {\n  vertices: ['H', 'R1', 'R2', 'R3', 'R4'],\n  edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'],\n});\nconst res = colorGraph(g, { algorithm: 'dsatur' });\nreturn { chromaticNumber: res.chromaticNumber, colors: res.colors };",
                  "expectedOutput": "chromaticNumber: 3 (1 màu tâm H + 2 màu xen kẽ vành R1..R4)"
                },
                {
                  "id": "visual",
                  "label": "Vẽ đồ thị Wheel4 ra SVG",
                  "kind": "visual",
                  "code": "import { createGraph } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst g = createGraph('Wheel4', {\n  vertices: ['H', 'R1', 'R2', 'R3', 'R4'],\n  edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'],\n});\nconst svg = renderSvg(g);\nreturn { svg };",
                  "expectedOutput": "Chuỗi SVG đồ thị bánh xe Wheel4"
                }
              ]
            },
            {
              "id": "fastgraph-solvebipartitematching",
              "groupId": "fastgraph-graph-structure",
              "name": "solveBipartiteMatching",
              "title": "solveBipartiteMatching (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "solve",
                "targetObject": "BipartiteMatching"
              },
              "summary": "Biểu tượng function thuộc nhóm Tô màu, Cặp ghép & Kiểm định Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveBipartiteMatching } from 'fastgraph';",
                "parameters": [],
                "returnType": "BipartiteMatchingResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BipartiteMatchingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'bipartite-matching'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "size",
                    "type": "number"
                  },
                  {
                    "name": "pairs",
                    "type": "readonly (readonly [string, string])[]"
                  },
                  {
                    "name": "left",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "right",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "isPerfect",
                    "type": "boolean"
                  },
                  {
                    "name": "totalWeight",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, solveBipartiteMatching } from 'fastgraph';\n\nconst bg = createGraph('JobMatch', {\n  vertices: ['L1', 'L2', 'L3', 'R1', 'R2', 'R3'],\n  edges: ['L1--R1', 'L1--R2', 'L2--R2', 'L3--R1', 'L3--R3'],\n});\nconst res = solveBipartiteMatching(bg, { left: ['L1', 'L2', 'L3'], right: ['R1', 'R2', 'R3'] });\nreturn { size: res.size, perfect: res.perfect, matching: res.matching };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BipartiteMatchingResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-solvegeneralmatching",
              "groupId": "fastgraph-graph-structure",
              "name": "solveGeneralMatching",
              "title": "solveGeneralMatching (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "solve",
                "targetObject": "GeneralMatching"
              },
              "summary": "Biểu tượng function thuộc nhóm Tô màu, Cặp ghép & Kiểm định Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveGeneralMatching } from 'fastgraph';",
                "parameters": [],
                "returnType": "GeneralMatchingResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GeneralMatchingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'general-matching'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "size",
                    "type": "number"
                  },
                  {
                    "name": "pairs",
                    "type": "readonly (readonly [string, string])[]"
                  },
                  {
                    "name": "isPerfect",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, solveGeneralMatching } from 'fastgraph';\n\nconst g = createGraph('BlossomNet', {\n  vertices: ['A', 'B', 'C', 'D', 'E', 'F'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--E', 'E--A', 'C--F'],\n});\nconst res = solveGeneralMatching(g);\nreturn {\n  size: res.size,\n  isPerfect: res.isPerfect,\n  pairs: res.pairs,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GeneralMatchingResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-solvegraphcover",
              "groupId": "fastgraph-graph-structure",
              "name": "solveGraphCover",
              "title": "solveGraphCover (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "solve",
                "targetObject": "GraphCover"
              },
              "summary": "Biểu tượng function thuộc nhóm Tô màu, Cặp ghép & Kiểm định Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveGraphCover } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphCoverResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphCoverResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-cover'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isBipartite",
                    "type": "boolean"
                  },
                  {
                    "name": "isDag",
                    "type": "boolean"
                  },
                  {
                    "name": "minimumVertexCover",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "maximumIndependentSet",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "maximumClique",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "cliqueNumber",
                    "type": "number"
                  },
                  {
                    "name": "hasEdgeCover",
                    "type": "boolean"
                  },
                  {
                    "name": "minimumEdgeCover",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "dagPathCover",
                    "type": "readonly (readonly string[])[] | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, solveGraphCover } from 'fastgraph';\n\nconst g = createGraph('CoverNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--D', 'A--C'],\n});\nconst res = solveGraphCover(g);\nreturn {\n  vertexCoverSize: res.minimumVertexCover.length,\n  maxIndepSetSize: res.maximumIndependentSet.length,\n  cliqueNumber: res.cliqueNumber,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphCoverResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-checkgraphisomorphism",
              "groupId": "fastgraph-graph-structure",
              "name": "checkGraphIsomorphism",
              "title": "checkGraphIsomorphism (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "check",
                "targetObject": "GraphIsomorphism"
              },
              "summary": "Biểu tượng function thuộc nhóm Tô màu, Cặp ghép & Kiểm định Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { checkGraphIsomorphism } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphIsomorphismResult"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "GraphIsomorphismResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-isomorphism'"
                  },
                  {
                    "name": "graphAId",
                    "type": "Identifier"
                  },
                  {
                    "name": "graphBId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isomorphic",
                    "type": "boolean"
                  },
                  {
                    "name": "mapping",
                    "type": "Readonly<Record<string, string>> | null"
                  },
                  {
                    "name": "automorphismCount",
                    "type": "number | null"
                  },
                  {
                    "name": "isVertexTransitive",
                    "type": "boolean | null"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createGraph, checkGraphIsomorphism } from 'fastgraph';\n\nconst g1 = createGraph('Iso1', { vertices: ['1', '2', '3', '4'], edges: ['1--2', '2--3', '3--4', '4--1'] });\nconst g2 = createGraph('Iso2', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--C', 'C--B', 'B--D', 'D--A'] });\nconst res = checkGraphIsomorphism(g1, g2, { countAutomorphisms: true });\nreturn {\n  isomorphic: res.isomorphic,\n  automorphismCount: res.automorphismCount,\n  isVertexTransitive: res.isVertexTransitive,\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgraph-checkdegreesequence",
              "groupId": "fastgraph-graph-structure",
              "name": "checkDegreeSequence",
              "title": "checkDegreeSequence (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "check",
                "targetObject": "DegreeSequence"
              },
              "summary": "Biểu tượng function thuộc nhóm Tô màu, Cặp ghép & Kiểm định Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { checkDegreeSequence } from 'fastgraph';",
                "parameters": [],
                "returnType": "DegreeSequenceCheckResult"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "DegreeSequenceCheckResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'degree-sequence-check'"
                  },
                  {
                    "name": "graphical",
                    "type": "boolean"
                  },
                  {
                    "name": "sequence",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "steps",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { checkDegreeSequence } from 'fastgraph';\n\nconst res = checkDegreeSequence([3, 2, 2, 1]);\nreturn { graphical: res.graphical, sum: res.sum, steps: res.steps.length };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgraph-checklandausequence",
              "groupId": "fastgraph-graph-structure",
              "name": "checkLandauSequence",
              "title": "checkLandauSequence (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "check",
                "targetObject": "LandauSequence"
              },
              "summary": "Biểu tượng function thuộc nhóm Tô màu, Cặp ghép & Kiểm định Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { checkLandauSequence } from 'fastgraph';",
                "parameters": [],
                "returnType": "LandauSequenceCheckResult"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "LandauSequenceCheckResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'landau-sequence-check'"
                  },
                  {
                    "name": "valid",
                    "type": "boolean"
                  },
                  {
                    "name": "sortedScores",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "prefixSums",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "requiredBounds",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "failingIndex",
                    "type": "number | null"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { checkLandauSequence } from 'fastgraph';\n\nconst res = checkLandauSequence([2, 2, 1, 1]);\nreturn { valid: res.valid, sum: res.sum, expectedSum: res.expectedSum };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgraph-computegraphalgebra",
              "groupId": "fastgraph-graph-structure",
              "name": "computeGraphAlgebra",
              "title": "computeGraphAlgebra (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "GraphAlgebra"
              },
              "summary": "Biểu tượng function thuộc nhóm Tô màu, Cặp ghép & Kiểm định Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeGraphAlgebra } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphAlgebraResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphAlgebraResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-algebra'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edgeIds",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "adjacencyMatrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "degreeMatrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "laplacianMatrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "incidenceMatrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "walkLength",
                    "type": "number | null"
                  },
                  {
                    "name": "walkMatrix",
                    "type": "readonly (readonly number[])[] | null"
                  },
                  {
                    "name": "chromaticPolynomialCoefficients",
                    "type": "readonly number[] | null"
                  },
                  {
                    "name": "chromaticPolynomialExpression",
                    "type": "string | null"
                  },
                  {
                    "name": "adjacencySpectrum",
                    "type": "readonly number[] | null"
                  },
                  {
                    "name": "laplacianSpectrum",
                    "type": "readonly number[] | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, computeGraphAlgebra } from 'fastgraph';\n\nconst g = createGraph('AlgebraTree', {\n  vertices: ['A1', 'A2', 'A3', 'A4'],\n  edges: ['A1--A2', 'A2--A3', 'A3--A4', 'A1--A3'],\n});\nconst alg = computeGraphAlgebra(g);\nreturn { spanningTreeCount: Number(alg.spanningTreeCount), triangleCount: alg.triangleCount, laplacianRows: alg.laplacianMatrix.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphAlgebraResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastgraph-graph-analyze",
          "name": "Phân tích Cấu trúc & Lớp Đồ thị",
          "description": "Phân tích liên thông, DAG, cây, phân rã cây, matroid đồ thị và cực trị.",
          "items": [
            {
              "id": "fastgraph-analyzegraph",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeGraph",
              "title": "analyzeGraph (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "Graph"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeGraph } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "vertexCount",
                    "type": "number"
                  },
                  {
                    "name": "edgeCount",
                    "type": "number"
                  },
                  {
                    "name": "directed",
                    "type": "boolean"
                  },
                  {
                    "name": "weighted",
                    "type": "boolean"
                  },
                  {
                    "name": "degrees",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "inDegrees",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "outDegrees",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "degreeSequence",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "minDegree",
                    "type": "number"
                  },
                  {
                    "name": "maxDegree",
                    "type": "number"
                  },
                  {
                    "name": "averageDegree",
                    "type": "number"
                  },
                  {
                    "name": "density",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, analyzeGraph } from 'fastgraph';\n\nconst g = createGraph('PetersenSample', {\n  vertices: ['V1', 'V2', 'V3', 'V4', 'V5', 'V6'],\n  edges: ['V1--V2', 'V2--V3', 'V3--V1', 'V4--V5', 'V5--V6', 'V6--V4', 'V1--V4'],\n});\nconst res = analyzeGraph(g);\nreturn { connected: res.connected, components: res.components.length, isBipartite: res.bipartite, isTree: res.tree, isEulerian: res.eulerian };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphAnalysisResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzeconnectivity",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeConnectivity",
              "title": "analyzeConnectivity (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "Connectivity"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeConnectivity } from 'fastgraph';",
                "parameters": [],
                "returnType": "ConnectivityAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ConnectivityAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'connectivity-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "articulationPoints",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "bridges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "biconnectedComponents",
                    "type": "readonly {"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "twoEdgeConnectedComponents",
                    "type": "readonly (readonly string[])[]"
                  },
                  {
                    "name": "bridgeTree",
                    "type": "{"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly {"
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
                    "name": "bridgeEdgeId",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, analyzeConnectivity } from 'fastgraph';\n\nconst g = createGraph('ConnNet', {\n  vertices: ['A', 'B', 'C', 'D', 'E'],\n  edges: ['A--B', 'B--C', 'C--A', 'C--D', 'D--E'],\n});\nconst res = analyzeConnectivity(g);\nreturn {\n  articulationPoints: res.articulationPoints,\n  bridgeCount: res.bridges.length,\n  biconnectedCount: res.biconnectedComponents.length,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConnectivityAnalysisResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzedag",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeDag",
              "title": "analyzeDag (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "Dag"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeDag } from 'fastgraph';",
                "parameters": [],
                "returnType": "DagAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DagAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'dag-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isDag",
                    "type": "boolean"
                  },
                  {
                    "name": "topologicalOrder",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "longestPathLength",
                    "type": "number | null"
                  },
                  {
                    "name": "longestPath",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "sources",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "sinks",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, analyzeDag } from 'fastgraph';\n\nconst g = createGraph('CourseDag', {\n  directed: true,\n  vertices: ['T1', 'T2', 'T3', 'T4'],\n  edges: ['T1->T2/3', 'T1->T3/2', 'T2->T4/4', 'T3->T4/1'],\n});\nconst res = analyzeDag(g);\nreturn {\n  isDag: res.isDag,\n  topologicalOrder: res.topologicalOrder,\n  longestPathLength: res.longestPathLength,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DagAnalysisResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzetree",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeTree",
              "title": "analyzeTree (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "Tree"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeTree } from 'fastgraph';",
                "parameters": [],
                "returnType": "TreeAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TreeAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'tree-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isTree",
                    "type": "boolean"
                  },
                  {
                    "name": "root",
                    "type": "string | null"
                  },
                  {
                    "name": "height",
                    "type": "number | null"
                  },
                  {
                    "name": "diameter",
                    "type": "number | null"
                  },
                  {
                    "name": "diameterPath",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "centers",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "centroids",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "maxBranchingFactor",
                    "type": "number"
                  },
                  {
                    "name": "isBinaryTree",
                    "type": "boolean"
                  },
                  {
                    "name": "isFullBinaryTree",
                    "type": "boolean"
                  },
                  {
                    "name": "arityChecked",
                    "type": "number"
                  },
                  {
                    "name": "fitsArity",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, analyzeTree } from 'fastgraph';\n\nconst g = createGraph('TreeStats', {\n  vertices: ['R', 'L1', 'L2', 'C1', 'C2'],\n  edges: ['R--L1', 'R--L2', 'L1--C1', 'L1--C2'],\n});\nconst res = analyzeTree(g, { root: 'R', arity: 2, lcaQueries: [['C1', 'C2'], ['C1', 'L2']] });\nreturn {\n  isTree: res.isTree,\n  height: res.height,\n  diameter: res.diameter,\n  centers: res.centers,\n  lcaResults: res.lcaResults,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TreeAnalysisResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzetreedecomposition",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeTreeDecomposition",
              "title": "analyzeTreeDecomposition (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "TreeDecomposition"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeTreeDecomposition } from 'fastgraph';",
                "parameters": [],
                "returnType": "TreeDecompositionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TreeDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'tree-decomposition-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isTree",
                    "type": "boolean"
                  },
                  {
                    "name": "root",
                    "type": "string | null"
                  },
                  {
                    "name": "hld",
                    "type": "{"
                  },
                  {
                    "name": "heavyChild",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "head",
                    "type": "Readonly<Record<string, string>>"
                  },
                  {
                    "name": "pos",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "order",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "pathIntervals",
                    "type": "(u: string, v: string) => readonly (readonly [number, number])[]"
                  },
                  {
                    "name": "centroidTree",
                    "type": "{"
                  },
                  {
                    "name": "root",
                    "type": "string | null"
                  },
                  {
                    "name": "parent",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "children",
                    "type": "Readonly<Record<string, readonly string[]>>"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, analyzeTreeDecomposition } from 'fastgraph';\n\nconst g = createGraph('TreeDecomp', {\n  vertices: ['R', 'A', 'B', 'C', 'D'],\n  edges: ['R--A', 'R--B', 'A--C', 'A--D'],\n});\nconst res = analyzeTreeDecomposition(g, { root: 'R', virtualVertices: ['C', 'D', 'B'] });\nreturn {\n  isTree: res.isTree,\n  root: res.root,\n  hldIntervals: res.hld.pathIntervals.length,\n  hasCentroidTree: Boolean(res.centroidTree),\n  hasVirtualTree: Boolean(res.virtualTree),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TreeDecompositionResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzegraphdecomposition",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeGraphDecomposition",
              "title": "analyzeGraphDecomposition (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "GraphDecomposition"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeGraphDecomposition } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphDecompositionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-decomposition-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "blockCutTree",
                    "type": "{"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly {"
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
                    "name": "dominatorTree",
                    "type": "{"
                  },
                  {
                    "name": "root",
                    "type": "string | null"
                  },
                  {
                    "name": "idom",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "treeEdges",
                    "type": "readonly {"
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
                    "name": "gomoryHuTree",
                    "type": "{"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, analyzeGraphDecomposition } from 'fastgraph';\n\nconst g = createGraph('DecompNet', {\n  vertices: ['S', 'U', 'V', 'T'],\n  edges: ['S--U/4', 'S--V/2', 'U--V/1', 'U--T/3', 'V--T/5'],\n});\nconst res = analyzeGraphDecomposition(g, { root: 'S', includeGomoryHu: true, includeTreewidth: true });\nreturn {\n  hasBlockCutTree: Boolean(res.blockCutTree),\n  hasDominatorTree: Boolean(res.dominatorTree),\n  hasGomoryHu: Boolean(res.gomoryHuTree),\n  hasTreewidth: Boolean(res.treewidthDecomposition),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphDecompositionResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzegraphclass",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeGraphClass",
              "title": "analyzeGraphClass (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "GraphClass"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeGraphClass } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphClassAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphClassAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-class-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isChordal",
                    "type": "boolean"
                  },
                  {
                    "name": "perfectEliminationOrder",
                    "type": "readonly string[] | null"
                  },
                  {
                    "name": "isIntervalGraph",
                    "type": "boolean"
                  },
                  {
                    "name": "intervals",
                    "type": "Readonly<Record<string, readonly [number, number]>> | null"
                  },
                  {
                    "name": "isPerfect",
                    "type": "boolean | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, analyzeGraphClass } from 'fastgraph';\n\nconst g = createGraph('ChordalNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--A', 'A--C'],\n});\nconst res = analyzeGraphClass(g);\nreturn {\n  isChordal: res.isChordal,\n  isIntervalGraph: res.isIntervalGraph,\n  isPerfect: res.isPerfect,\n  peo: res.perfectEliminationOrder,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphClassAnalysisResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzetournament",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeTournament",
              "title": "analyzeTournament (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "Tournament"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeTournament } from 'fastgraph';",
                "parameters": [],
                "returnType": "TournamentAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TournamentAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'tournament-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "vertexCount",
                    "type": "number"
                  },
                  {
                    "name": "isTournament",
                    "type": "boolean"
                  },
                  {
                    "name": "scores",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "sortedScores",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "landauValid",
                    "type": "boolean"
                  },
                  {
                    "name": "kings",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "condorcetWinner",
                    "type": "string | null"
                  },
                  {
                    "name": "isTransitive",
                    "type": "boolean"
                  },
                  {
                    "name": "threeCycleCount",
                    "type": "number"
                  },
                  {
                    "name": "hamiltonianPath",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, analyzeTournament } from 'fastgraph';\n\nconst t4 = createGraph('Tourney4', {\n  directed: true,\n  vertices: ['T1', 'T2', 'T3', 'T4'],\n  edges: ['T1->T2', 'T1->T3', 'T2->T3', 'T2->T4', 'T3->T4', 'T4->T1'],\n});\nconst res = analyzeTournament(t4);\nreturn { isTournament: res.isTournament, scores: res.scores, transitive: res.transitive, hamiltonianPath: res.hamiltonianPath };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TournamentAnalysisResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzeextremal",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeExtremal",
              "title": "analyzeExtremal (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "Extremal"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeExtremal } from 'fastgraph';",
                "parameters": [],
                "returnType": "ExtremalAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ExtremalAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'extremal-analysis'"
                  },
                  {
                    "name": "vertices",
                    "type": "number"
                  },
                  {
                    "name": "forbiddenClique",
                    "type": "number"
                  },
                  {
                    "name": "turanEdges",
                    "type": "number"
                  },
                  {
                    "name": "partitionSizes",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "actualEdges",
                    "type": "number | null"
                  },
                  {
                    "name": "exceedsTuran",
                    "type": "boolean | null"
                  },
                  {
                    "name": "densityBound",
                    "type": "number"
                  },
                  {
                    "name": "ramseyResult",
                    "type": "{"
                  },
                  {
                    "name": "s",
                    "type": "number"
                  },
                  {
                    "name": "t",
                    "type": "number"
                  },
                  {
                    "name": "exact",
                    "type": "number | null"
                  },
                  {
                    "name": "lowerBound",
                    "type": "number"
                  },
                  {
                    "name": "upperBound",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeExtremal } from 'fastgraph';\n\nconst res = analyzeExtremal(7, { forbiddenClique: 3 });\nreturn { n: res.n, forbiddenClique: res.forbiddenClique, turanEdges: res.turanEdges };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ExtremalAnalysisResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzegraphicmatroid",
              "groupId": "fastgraph-graph-analyze",
              "name": "analyzeGraphicMatroid",
              "title": "analyzeGraphicMatroid (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "GraphicMatroid"
              },
              "summary": "Biểu tượng function thuộc nhóm Phân tích Cấu trúc & Lớp Đồ thị, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeGraphicMatroid } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphicMatroidResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphicMatroidResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graphic-matroid'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "rank",
                    "type": "number"
                  },
                  {
                    "name": "nullity",
                    "type": "number"
                  },
                  {
                    "name": "isIndependent",
                    "type": "boolean"
                  },
                  {
                    "name": "basisEdgeIds",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "fundamentalCycles",
                    "type": "readonly {"
                  },
                  {
                    "name": "chordEdgeId",
                    "type": "string"
                  },
                  {
                    "name": "cycleEdgeIds",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGraph, analyzeGraphicMatroid } from 'fastgraph';\n\nconst g = createGraph('MatroidNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--A', 'C--D'],\n});\nconst res = analyzeGraphicMatroid(g);\nreturn {\n  rank: res.rank,\n  nullity: res.nullity,\n  basisSize: res.basisEdgeIds.length,\n  cycleCount: res.fundamentalCycles.length,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphicMatroidResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastgraph-graph-discrete-geom",
          "name": "Hình học Rời rạc, 2-SAT & Đại số",
          "description": "Bao lồi, đa giác lưới, dãy Farey, định thức, 2-SAT, lát lưới và số học hữu tỷ.",
          "items": [
            {
              "id": "fastgraph-computeconvexhull",
              "groupId": "fastgraph-graph-discrete-geom",
              "name": "computeConvexHull",
              "title": "computeConvexHull (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "ConvexHull"
              },
              "summary": "Biểu tượng function thuộc nhóm Hình học Rời rạc, 2-SAT & Đại số, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeConvexHull } from 'fastgraph';",
                "parameters": [],
                "returnType": "ConvexHullResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ConvexHullResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'convex-hull'"
                  },
                  {
                    "name": "hull",
                    "type": "readonly Point2D[]"
                  },
                  {
                    "name": "vertexCount",
                    "type": "number"
                  },
                  {
                    "name": "area",
                    "type": "number"
                  },
                  {
                    "name": "perimeter",
                    "type": "number"
                  },
                  {
                    "name": "interiorCount",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeConvexHull } from 'fastgraph';\n\nconst pts = [\n  { x: 0, y: 0 },\n  { x: 4, y: 0 },\n  { x: 2, y: 1 },\n  { x: 4, y: 4 },\n  { x: 0, y: 4 },\n  { x: 1, y: 2 },\n];\nconst hull = computeConvexHull(pts);\nreturn { hullCount: hull.hull.length, area: hull.area, perimeter: Number(hull.perimeter.toFixed(4)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConvexHullResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-analyzelatticepolygon",
              "groupId": "fastgraph-graph-discrete-geom",
              "name": "analyzeLatticePolygon",
              "title": "analyzeLatticePolygon (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "analyze",
                "targetObject": "LatticePolygon"
              },
              "summary": "Biểu tượng function thuộc nhóm Hình học Rời rạc, 2-SAT & Đại số, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeLatticePolygon } from 'fastgraph';",
                "parameters": [],
                "returnType": "LatticePolygonAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LatticePolygonAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'lattice-polygon-analysis'"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly Point2D[]"
                  },
                  {
                    "name": "vertexCount",
                    "type": "number"
                  },
                  {
                    "name": "doubleArea",
                    "type": "number"
                  },
                  {
                    "name": "area",
                    "type": "number"
                  },
                  {
                    "name": "boundaryPoints",
                    "type": "number"
                  },
                  {
                    "name": "interiorPoints",
                    "type": "number"
                  },
                  {
                    "name": "perimeter",
                    "type": "number"
                  },
                  {
                    "name": "orientation",
                    "type": "'ccw' | 'cw'"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeLatticePolygon } from 'fastgraph';\n\nconst poly = analyzeLatticePolygon([\n  { x: 0, y: 0 },\n  { x: 4, y: 0 },\n  { x: 4, y: 3 },\n  { x: 0, y: 3 },\n]);\nreturn { area: poly.area, boundaryPoints: poly.boundaryPoints, interiorPoints: poly.interiorPoints };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatticePolygonAnalysisResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-computefarey",
              "groupId": "fastgraph-graph-discrete-geom",
              "name": "computeFarey",
              "title": "computeFarey (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "Farey"
              },
              "summary": "Biểu tượng function thuộc nhóm Hình học Rời rạc, 2-SAT & Đại số, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeFarey } from 'fastgraph';",
                "parameters": [],
                "returnType": "FareySequenceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FareySequenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'farey-sequence'"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "length",
                    "type": "number"
                  },
                  {
                    "name": "terms",
                    "type": "readonly BigRat[]"
                  },
                  {
                    "name": "strings",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeFarey } from 'fastgraph';\n\nconst f5 = computeFarey(5);\nreturn { order: f5.order, count: f5.terms.length, labels: f5.terms.map((t) => t.label) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FareySequenceResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-computecyclotomic",
              "groupId": "fastgraph-graph-discrete-geom",
              "name": "computeCyclotomic",
              "title": "computeCyclotomic (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "Cyclotomic"
              },
              "summary": "Biểu tượng function thuộc nhóm Hình học Rời rạc, 2-SAT & Đại số, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeCyclotomic } from 'fastgraph';",
                "parameters": [],
                "returnType": "CyclotomicResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CyclotomicResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'cyclotomic'"
                  },
                  {
                    "name": "n",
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
                    "name": "bigCoefficients",
                    "type": "readonly bigint[]"
                  },
                  {
                    "name": "expression",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeCyclotomic } from 'fastgraph';\n\nconst phi6 = computeCyclotomic(6);\nreturn { n: phi6.n, degree: phi6.degree, polynomial: phi6.polynomial, coefficients: phi6.coefficients.map(Number) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CyclotomicResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-computedeterminant",
              "groupId": "fastgraph-graph-discrete-geom",
              "name": "computeDeterminant",
              "title": "computeDeterminant (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "Determinant"
              },
              "summary": "Biểu tượng function thuộc nhóm Hình học Rời rạc, 2-SAT & Đại số, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeDeterminant } from 'fastgraph';",
                "parameters": [],
                "returnType": "DeterminantResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DeterminantResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'determinant'"
                  },
                  {
                    "name": "size",
                    "type": "number"
                  },
                  {
                    "name": "exact",
                    "type": "BigRat"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDeterminant, BigRatMath } from 'fastgraph';\n\nconst res = computeDeterminant([\n  [2, 1, 0],\n  [1, 3, 1],\n  [0, 1, 2],\n]);\nreturn { determinant: BigRatMath.toString(res.exact), value: res.value, size: res.size };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DeterminantResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-solvegridtiling",
              "groupId": "fastgraph-graph-discrete-geom",
              "name": "solveGridTiling",
              "title": "solveGridTiling (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "solve",
                "targetObject": "GridTiling"
              },
              "summary": "Biểu tượng function thuộc nhóm Hình học Rời rạc, 2-SAT & Đại số, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveGridTiling } from 'fastgraph';",
                "parameters": [],
                "returnType": "GridTilingResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GridTilingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'grid-tiling'"
                  },
                  {
                    "name": "rows",
                    "type": "number"
                  },
                  {
                    "name": "cols",
                    "type": "number"
                  },
                  {
                    "name": "solvable",
                    "type": "boolean"
                  },
                  {
                    "name": "tilings",
                    "type": "readonly (readonly DominoPlacement[])[]"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveGridTiling } from 'fastgraph';\n\nconst res = solveGridTiling(2, 4, { maxSolutions: 5 });\nreturn { rows: res.rows, cols: res.cols, solvable: res.solvable, solutionCount: res.count, tilings: res.tilings.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GridTilingResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-solvetwosat",
              "groupId": "fastgraph-graph-discrete-geom",
              "name": "solveTwoSat",
              "title": "solveTwoSat (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "solve",
                "targetObject": "TwoSat"
              },
              "summary": "Biểu tượng function thuộc nhóm Hình học Rời rạc, 2-SAT & Đại số, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveTwoSat } from 'fastgraph';",
                "parameters": [],
                "returnType": "TwoSatResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TwoSatResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'two-sat-solution'"
                  },
                  {
                    "name": "satisfiable",
                    "type": "boolean"
                  },
                  {
                    "name": "variables",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "assignment",
                    "type": "Readonly<Record<string, boolean>>"
                  },
                  {
                    "name": "implicationGraph",
                    "type": "GraphEntity"
                  },
                  {
                    "name": "stronglyConnectedComponents",
                    "type": "readonly (readonly string[])[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveTwoSat } from 'fastgraph';\n\nconst res = solveTwoSat([['x', 'y'], ['!x', 'z'], ['!y', '!z'], ['x', '!z']]);\nreturn {\n  satisfiable: res.satisfiable,\n  assignment: res.assignment,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TwoSatResult (metrics) bất biến."
            },
            {
              "id": "fastgraph-bigratmath",
              "groupId": "fastgraph-graph-discrete-geom",
              "name": "BigRatMath",
              "title": "BigRatMath (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "BigRatMath"
              },
              "summary": "Biểu tượng const thuộc nhóm Hình học Rời rạc, 2-SAT & Đại số, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRatMath } from 'fastgraph';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { BigRatMath } from 'fastgraph';\n\nconst a = BigRatMath.parse('3/4');\nconst b = BigRatMath.parse('2/5');\nconst sum = BigRatMath.add(a, b);\nconst prod = BigRatMath.mul(a, b);\nreturn { sum: BigRatMath.toString(sum), product: BigRatMath.toString(prod), decimal: BigRatMath.toNumber(sum) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastgraph-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastgraph-axeslayer",
              "groupId": "fastgraph-graphics-scenes",
              "name": "axesLayer",
              "title": "axesLayer (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "exportSubpaths": [
                "fastgraph/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'fastgraph/ir';",
                "parameters": [],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'layer'"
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { fitViewport, axesLayer, buildScene } from 'fastgraph/ir';\n\nconst vp = fitViewport({ x: [-4, 4], y: [-3, 3] }, { width: 520, height: 360 });\nconst layer = axesLayer(vp, 'nordic-textbook');\nconst scene = buildScene([layer], { width: 520, height: 360 });\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length, totalLayers: scene.layers.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-legendlayer",
              "groupId": "fastgraph-graphics-scenes",
              "name": "legendLayer",
              "title": "legendLayer (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "exportSubpaths": [
                "fastgraph/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'fastgraph/ir';",
                "parameters": [],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'layer'"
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { fitViewport, legendLayer } from 'fastgraph/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 500, height: 350 });\nconst layer = legendLayer(\n  [\n    { label: 'Tree Edge', color: '#2563eb' },\n    { label: 'Cut Edge', color: '#dc2626', dash: [4, 3] },\n  ],\n  vp,\n  'sgk-vietnam',\n);\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-buildscene",
              "groupId": "fastgraph-graphics-scenes",
              "name": "buildScene",
              "title": "buildScene (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildScene } from 'fastgraph';",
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { buildScene } from 'fastgraph/ir';\n\nconst g = createGraph('SceneC5', {\n  vertices: ['A', 'B', 'C', 'D', 'E'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--E', 'E--A'],\n});\nconst scene = buildScene(g, { theme: 'ams-classic', title: 'Pentagon C5', width: 600, height: 400 });\nreturn { kind: scene.kind, title: scene.title, layerCount: scene.layers.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-createscenebuilder",
              "groupId": "fastgraph-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'fastgraph';",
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
              "exampleCode": "import { createSceneBuilder } from 'fastgraph/ir';\n\nconst scene = createSceneBuilder({ title: 'Custom Triangle', width: 480, height: 320 })\n  .setViewport({ x: [-2, 6], y: [-1, 5] })\n  .addPolyline([\n    [0, 0],\n    [4, 0],\n    [2, 3.5],\n    [0, 0],\n  ], { stroke: '#1d4ed8', fill: '#dbeafe' })\n  .addText([2, 3.9], 'Apex')\n  .build();\nreturn { kind: scene.kind, title: scene.title, layers: scene.layers.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            }
          ]
        },
        {
          "id": "fastgraph-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastgraph-rendercanvas",
              "groupId": "fastgraph-graphics-drivers",
              "name": "renderCanvas",
              "title": "renderCanvas (fastgraph/canvas)",
              "kind": "function",
              "subpath": "fastgraph/canvas",
              "exportSubpaths": [
                "fastgraph/canvas"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgraph/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/canvas) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export fastgraph/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'fastgraph/canvas';",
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { renderCanvas } from 'fastgraph/canvas';\n\nlet textCount = 0;\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',\n  save() {}, restore() {}, setTransform() {}, clearRect() {},\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {},\n  fill() {}, stroke() {}, fillRect() {}, fillText() { textCount++; }, setLineDash() {},\n};\nconst g = createGraph('CanvasGraph', { vertices: ['U', 'V', 'W'], edges: ['U--V', 'V--W'] });\nconst summary = renderCanvas(g, mockCtx, { theme: 'nordic-textbook', dpr: 1 });\nreturn { width: summary.width, height: summary.height, textCount };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
            },
            {
              "id": "fastgraph-canvasdriver",
              "groupId": "fastgraph-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver (fastgraph/canvas)",
              "kind": "class",
              "subpath": "fastgraph/canvas",
              "exportSubpaths": [
                "fastgraph/canvas"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgraph/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/canvas) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export fastgraph/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'fastgraph/canvas';",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { CanvasDriver } from 'fastgraph/canvas';\n\nconst ops = [];\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',\n  save() {}, restore() {}, setTransform() {}, clearRect() { ops.push('clear'); },\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {},\n  fill() { ops.push('fill'); }, stroke() { ops.push('stroke'); }, fillRect() { ops.push('fillRect'); },\n  fillText() { ops.push('fillText'); }, setLineDash() {},\n};\nconst g = createGraph('CanvasDriverTri', { vertices: ['A', 'B', 'C'], edges: ['A--B', 'B--C', 'C--A'] });\nconst driver = new CanvasDriver({ theme: 'sgk-vietnam' });\nconst summary = driver.render(g, mockCtx);\nreturn { width: summary.width, height: summary.height, drawOps: ops.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
            },
            {
              "id": "fastgraph-niceticks",
              "groupId": "fastgraph-graphics-drivers",
              "name": "niceTicks",
              "title": "niceTicks (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "exportSubpaths": [
                "fastgraph/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'fastgraph/ir';",
                "parameters": [],
                "returnType": "TickSet"
              },
              "outputContract": {
                "kind": "scene-ir",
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { niceTicks } from 'fastgraph/ir';\n\nconst ticks = niceTicks([-3.2, 7.8], 5);\nreturn { min: ticks.min, max: ticks.max, step: ticks.step, values: ticks.values };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-fitviewport",
              "groupId": "fastgraph-graphics-drivers",
              "name": "fitViewport",
              "title": "fitViewport (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "exportSubpaths": [
                "fastgraph/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'fastgraph/ir';",
                "parameters": [],
                "returnType": "Viewport"
              },
              "outputContract": {
                "kind": "scene-ir",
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { fitViewport } from 'fastgraph/ir';\n\nconst vp = fitViewport(\n  [\n    [-2, -1],\n    [6, 5],\n  ],\n  { width: 640, height: 400, padding: 24 },\n);\nreturn { width: vp.width, height: vp.height, bounds: vp.bounds };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-toviewportpoint",
              "groupId": "fastgraph-graphics-drivers",
              "name": "toViewportPoint",
              "title": "toViewportPoint (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "exportSubpaths": [
                "fastgraph/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'fastgraph/ir';",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastgraph/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 500, height: 500, padding: 50 });\nconst [px, py] = toViewportPoint(vp, [5, 5]);\nreturn { pixelX: Number(px.toFixed(1)), pixelY: Number(py.toFixed(1)) };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-hittestscene",
              "groupId": "fastgraph-graphics-drivers",
              "name": "hitTestScene",
              "title": "hitTestScene (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "exportSubpaths": [
                "fastgraph/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'fastgraph/ir';",
                "parameters": [],
                "returnType": "HitTestResult"
              },
              "outputContract": {
                "kind": "scene-ir",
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
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "primitiveKind",
                    "type": "ScenePrimitive['kind'] | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { buildScene, hitTestScene } from 'fastgraph/ir';\n\nconst g = createGraph('HitTestK3', {\n  vertices: ['P', 'Q', 'R'],\n  edges: ['P--Q', 'Q--R', 'R--P'],\n});\nconst scene = buildScene(g, { width: 400, height: 300 });\nconst hit = hitTestScene(scene, { x: 200, y: 150 }, 200);\nreturn { hit: hit.hit, layerId: hit.layerId ?? null, distance: hit.distance ?? null };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-getscenelatexlabels",
              "groupId": "fastgraph-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (fastgraph/ir)",
              "kind": "function",
              "subpath": "fastgraph/ir",
              "exportSubpaths": [
                "fastgraph/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'fastgraph/ir';",
                "parameters": [],
                "returnType": "readonly LatexLabel[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly LatexLabel[]",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'fastgraph/ir';\n\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .addText([0, 0], '$v_0$', { latex: true })\n  .addText([2, 2], '$e_1$', { latex: true })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { count: labels.length, texts: labels.map((l) => l.text) };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-rendersvg",
              "groupId": "fastgraph-graphics-drivers",
              "name": "renderSvg",
              "title": "renderSvg (fastgraph/svg)",
              "kind": "function",
              "subpath": "fastgraph/svg",
              "exportSubpaths": [
                "fastgraph/svg"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgraph/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/svg) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/svg",
                  "purpose": "Subpath export fastgraph/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'fastgraph/svg';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst g = createGraph('RenderSvgPath', {\n  directed: true,\n  vertices: ['X1', 'X2', 'X3'],\n  edges: ['X1->X2/5', 'X2->X3/8'],\n});\nconst svg = renderSvg(g, { theme: 'blueprint-cad', className: 'fg-diagram' });\nreturn { hasSvg: svg.includes('</svg>'), length: svg.length };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgraph-svgdriver",
              "groupId": "fastgraph-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver (fastgraph/svg)",
              "kind": "class",
              "subpath": "fastgraph/svg",
              "exportSubpaths": [
                "fastgraph/svg"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgraph/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/svg) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/svg",
                  "purpose": "Subpath export fastgraph/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'fastgraph/svg';",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { SvgDriver } from 'fastgraph/svg';\n\nconst g = createGraph('SvgDriverK4', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--A', 'A--C'],\n});\nconst driver = new SvgDriver({ theme: 'swiss-editorial', includeBackground: true });\nconst svg = driver.renderToString(g, { ariaLabel: 'K4 minus edge' });\nreturn { hasSvgTag: svg.startsWith('<svg'), length: svg.length };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "fastgraph-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastgraph-encodejson",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'fastgraph';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { encodeJson } from 'fastgraph/serialization';\n\nconst g = createGraph('JsonGraph', { vertices: ['A', 'B', 'C'], edges: ['A--B/2', 'B--C/3'] });\nconst json = encodeJson({ id: g.id, vertices: g.vertexCount, edges: g.edgeCount });\nreturn { jsonLength: json.length, containsId: json.includes('JsonGraph') };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastgraph-decodejson",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "decodeJson",
              "title": "decodeJson (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'fastgraph';",
                "parameters": [],
                "returnType": "Readonly<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<T>",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { decodeJson } from 'fastgraph/serialization';\n\nconst parsed = decodeJson('{\"schemaVersion\":\"2.0\",\"package\":\"fastgraph\",\"data\":{\"graph\":\"K3\",\"vertices\":3,\"eulerian\":true}}');\nreturn { graph: parsed.graph, vertices: parsed.vertices, eulerian: parsed.eulerian };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Readonly<T> (json) bất biến."
            },
            {
              "id": "fastgraph-exporttable",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "exportTable",
              "title": "exportTable (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "format",
                "targetObject": "exportTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportTable } from 'fastgraph';",
                "parameters": [],
                "returnType": "Table"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "Table",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'table'"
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
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { exportTable } from 'fastgraph/serialization';\n\nconst table = exportTable(\n  [\n    { vertex: 'A', degree: 2 },\n    { vertex: 'B', degree: 3 },\n    { vertex: 'C', degree: 1 },\n  ],\n  { columns: ['vertex', 'degree'], headers: ['Vertex', 'Degree'] },\n);\nreturn { columns: table.columns, rowCount: table.rows.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgraph-exportdelimited",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "exportDelimited",
              "title": "exportDelimited (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "format",
                "targetObject": "exportDelimited"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportDelimited } from 'fastgraph';",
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
              "exampleCode": "import { exportDelimited } from 'fastgraph/serialization';\n\nconst csv = exportDelimited(\n  [\n    { edge: 'A-B', weight: 4 },\n    { edge: 'B-C', weight: 7 },\n  ],\n  { delimiter: ',', includeHeader: true },\n);\nreturn { lines: csv.split('\\n').length, csv };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgraph-renderdegreetable",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "renderDegreeTable",
              "title": "renderDegreeTable (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "DegreeTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderDegreeTable } from 'fastgraph';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { renderDegreeTable } from 'fastgraph/serialization';\n\nconst g = createGraph('DegNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'A--C', 'B--C', 'C--D'],\n});\nconst md = renderDegreeTable(g, { format: 'markdown' });\nreturn { lineCount: md.split('\\n').length, markdown: md };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastgraph-rendermatrix",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "renderMatrix",
              "title": "renderMatrix (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "Matrix"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderMatrix } from 'fastgraph';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { renderMatrix } from 'fastgraph/serialization';\n\nconst txt = renderMatrix(\n  [\n    [0, 1, 1],\n    [1, 0, 0],\n    [1, 0, 0],\n  ],\n  { rowLabels: ['u', 'v', 'w'], colLabels: ['u', 'v', 'w'], brackets: true },\n);\nreturn { lineCount: txt.split('\\n').length, matrixText: txt };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastgraph-rendertracetable",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "renderTraceTable",
              "title": "renderTraceTable (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "TraceTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderTraceTable } from 'fastgraph';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { renderTraceTable } from 'fastgraph/serialization';\n\nconst trace = renderTraceTable(\n  [\n    { step: 1, node: 'A', dist: 0 },\n    { step: 2, node: 'B', dist: 3 },\n    { step: 3, node: 'C', dist: 5 },\n  ],\n  { columns: ['step', 'node', 'dist'], format: 'markdown' },\n);\nreturn { lineCount: trace.split('\\n').length, trace };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastgraph-renderproofbox",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "renderProofBox",
              "title": "renderProofBox (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "ProofBox"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderProofBox } from 'fastgraph';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { renderProofBox } from 'fastgraph/serialization';\n\nconst box = renderProofBox(\n  'Handshaking Lemma',\n  ['Sum of vertex degrees equals 2|E|.', 'In K4, 4 * 3 = 12 = 2 * 6.'],\n  { width: 48, style: 'ascii' },\n);\nreturn { lineCount: box.split('\\n').length, box };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastgraph-buildtruefalseitems",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "buildTrueFalseItems",
              "title": "buildTrueFalseItems (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "TrueFalseItems"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/serialization",
                  "purpose": "Subpath export fastgraph/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildTrueFalseItems } from 'fastgraph';",
                "parameters": [],
                "returnType": "readonly TrueFalseItem[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly TrueFalseItem[]",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "statement",
                    "type": "string"
                  },
                  {
                    "name": "answer",
                    "type": "boolean"
                  },
                  {
                    "name": "explanation",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { buildTrueFalseItems } from 'fastgraph/serialization';\n\nconst items = buildTrueFalseItems([\n  { id: 'tf1', statement: 'Every tree with n vertices has n - 1 edges.', answer: true, explanation: 'By induction on n >= 1.' },\n  { id: 'tf2', statement: 'Every connected graph has an Euler circuit.', answer: false, explanation: 'Requires all vertices to have even degree.' },\n]);\nreturn { count: items.length, firstId: items[0].id, firstAnswer: items[0].answer };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly TrueFalseItem[] (json) bất biến."
            },
            {
              "id": "fastgraph-formatprop",
              "groupId": "fastgraph-graphics-tables-io",
              "name": "formatProp",
              "title": "formatProp (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "format",
                "targetObject": "Prop"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatProp } from 'fastgraph';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { formatProp } from 'fastgraph';\n\nconst numFormatted = formatProp(Math.PI, { precision: 4 });\nconst fallbackFormatted = formatProp(undefined, { fallback: 'N/A' });\nreturn { numFormatted, fallbackFormatted };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastgraph-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastgraph-version",
              "groupId": "fastgraph-sdk-config",
              "name": "VERSION",
              "title": "VERSION (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'fastgraph';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION } from 'fastgraph';\n\nreturn { package: 'fastgraph', version: VERSION, major: Number(VERSION.split('.')[0]) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgraph-version-date",
              "groupId": "fastgraph-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'fastgraph';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION_DATE } from 'fastgraph';\n\nreturn { releaseDate: VERSION_DATE, year: Number(VERSION_DATE.slice(0, 4)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgraph-requireversion",
              "groupId": "fastgraph-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'fastgraph';",
                "parameters": [],
                "returnType": "void"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "void",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { requireVersion, VERSION } from 'fastgraph';\n\nrequireVersion('2.0.0');\nreturn { requiredMin: '2.0.0', activeVersion: VERSION, compatible: true };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: void (json) bất biến."
            },
            {
              "id": "fastgraph-configureglobal",
              "groupId": "fastgraph-sdk-config",
              "name": "configureGlobal",
              "title": "configureGlobal (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'fastgraph';",
                "parameters": [],
                "returnType": "ContextSettings"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextSettings",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "string"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastgraph';\n\nconst updated = configureGlobal({ locale: 'vi', tolerance: 1e-6, theme: 'nordic-textbook' });\nreturn { locale: updated.locale, tolerance: getGlobalSetup().tolerance, theme: updated.theme };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextSettings (json) bất biến."
            },
            {
              "id": "fastgraph-getglobalsetup",
              "groupId": "fastgraph-sdk-config",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'fastgraph';",
                "parameters": [],
                "returnType": "ContextSettings"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextSettings",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "string"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { getGlobalSetup } from 'fastgraph';\n\nconst setup = getGlobalSetup();\nreturn { locale: setup.locale, theme: setup.theme, tolerance: setup.tolerance };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextSettings (json) bất biến."
            },
            {
              "id": "fastgraph-fastgraphcontext",
              "groupId": "fastgraph-sdk-config",
              "name": "FastGraphContext",
              "title": "FastGraphContext (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "FastGraphContext"
              },
              "summary": "Biểu tượng class thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastGraphContext } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastGraphContext, createGraph } from 'fastgraph';\n\nconst ctx = new FastGraphContext({ locale: 'en' });\nconst g = createGraph('CycleFive', { vertices: ['C1', 'C2', 'C3', 'C4', 'C5'], edges: ['C1--C2', 'C2--C3', 'C3--C4', 'C4--C5', 'C5--C1'] }, ctx);\nreturn { storedIds: ctx.list(), hasCycleFive: ctx.has('CycleFive'), vertices: g.vertexCount };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (json) bất biến."
            },
            {
              "id": "fastgraph-createcontext",
              "groupId": "fastgraph-sdk-config",
              "name": "createContext",
              "title": "createContext (fastgraph)",
              "kind": "function",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext, createGraph } from 'fastgraph';\nimport { renderSvg } from 'fastgraph/svg';\n\nconst ws = createContext({ locale: 'vi' });\nconst g = createGraph('WeightedDiamond', {\n  vertices: ['N1', 'N2', 'N3', 'N4'],\n  edges: ['N1--N2/2', 'N2--N3/3', 'N3--N4/1', 'N1--N4/4', 'N1--N3/5'],\n}, ws);\nreturn { registered: ws.list(), edges: g.edgeCount, svgLength: renderSvg(g).length };",
              "exampleCaption": "Đầu vào: tham số mẫu của createContext → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgraph-defaultcontext",
              "groupId": "fastgraph-sdk-config",
              "name": "defaultContext",
              "title": "defaultContext (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'fastgraph';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext, createGraph } from 'fastgraph';\n\nconst g = createGraph('DefaultCtxStar', {\n  vertices: ['Hub', 'Leaf1', 'Leaf2', 'Leaf3'],\n  edges: ['Hub--Leaf1', 'Hub--Leaf2', 'Hub--Leaf3'],\n}, defaultContext);\nreturn { inDefault: defaultContext.has(g.id), vertexCount: g.vertexCount, edgeCount: g.edgeCount };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgraph-reserved-keywords",
              "groupId": "fastgraph-sdk-config",
              "name": "RESERVED_KEYWORDS",
              "title": "RESERVED_KEYWORDS (fastgraph)",
              "kind": "const",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "RESERVED_KEYWORDS"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RESERVED_KEYWORDS } from 'fastgraph';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RESERVED_KEYWORDS } from 'fastgraph';\n\nreturn { count: RESERVED_KEYWORDS.length, hasComplete: RESERVED_KEYWORDS.includes('complete'), sample: RESERVED_KEYWORDS.slice(0, 5) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgraph-disjointset",
              "groupId": "fastgraph-sdk-config",
              "name": "DisjointSet",
              "title": "DisjointSet (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "DisjointSet"
              },
              "summary": "Biểu tượng class thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DisjointSet } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DisjointSet } from 'fastgraph';\n\nconst dsu = new DisjointSet(['A', 'B', 'C', 'D', 'E']);\ndsu.union('A', 'B');\ndsu.union('B', 'C');\ndsu.union('D', 'E');\nreturn { acConnected: dsu.connected('A', 'C'), adConnected: dsu.connected('A', 'D'), groupCount: dsu.groups().length, sizeOfA: dsu.size('A') };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (json) bất biến."
            },
            {
              "id": "fastgraph-minheap",
              "groupId": "fastgraph-sdk-config",
              "name": "MinHeap",
              "title": "MinHeap (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "MinHeap"
              },
              "summary": "Biểu tượng class thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MinHeap } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MinHeap } from 'fastgraph';\n\nconst heap = new MinHeap((a, b) => a.weight - b.weight);\nheap.push({ edge: 'X-Y', weight: 7 });\nheap.push({ edge: 'P-Q', weight: 2 });\nheap.push({ edge: 'M-N', weight: 5 });\nconst first = heap.pop();\nreturn { minEdge: first.edge, minWeight: first.weight, nextWeight: heap.peek().weight };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (json) bất biến."
            },
            {
              "id": "fastgraph-minstdprng",
              "groupId": "fastgraph-sdk-config",
              "name": "MinstdPrng",
              "title": "MinstdPrng (fastgraph)",
              "kind": "class",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "MinstdPrng"
              },
              "summary": "Biểu tượng class thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MinstdPrng } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MinstdPrng } from 'fastgraph';\n\nconst rng = new MinstdPrng(42);\nconst ints = [rng.nextIntRange(1, 10), rng.nextIntRange(1, 10), rng.nextIntRange(1, 10)];\nconst unit = Number(rng.next().toFixed(4));\nreturn { seed: 42, ints, unit };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (json) bất biến."
            }
          ]
        },
        {
          "id": "fastgraph-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastgraph-relativeluminance",
              "groupId": "fastgraph-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'fastgraph/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'fastgraph/themes';\n\nreturn {\n  white: Number(relativeLuminance('#ffffff').toFixed(4)),\n  black: Number(relativeLuminance('#000000').toFixed(4)),\n  navy: Number(relativeLuminance('#1e3a8a').toFixed(4)),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-contrastratio",
              "groupId": "fastgraph-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'fastgraph/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio } from 'fastgraph/themes';\n\nconst ratio = contrastRatio('#0f172a', '#ffffff');\nreturn { ratio: Number(ratio.toFixed(2)), meetsAA: ratio >= 4.5, meetsAAA: ratio >= 7 };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-resolvecontrastsafecolor",
              "groupId": "fastgraph-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'fastgraph/themes';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor } from 'fastgraph/themes';\n\nconst safe = resolveContrastSafeColor('#94a3b8', '#0f172a', '#ffffff', 4.5);\nreturn { chosenColor: safe, fellBackToDark: safe === '#0f172a' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-gettheme",
              "groupId": "fastgraph-sdk-themes",
              "name": "getTheme",
              "title": "getTheme (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'fastgraph/themes';",
                "parameters": [],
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
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { getTheme } from 'fastgraph/themes';\n\nconst theme = getTheme('nordic-textbook');\nreturn { id: theme.id, canvas: theme.slots.canvas, ink: theme.slots.ink, accent: theme.slots.accent };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-definetheme",
              "groupId": "fastgraph-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'fastgraph/themes';",
                "parameters": [],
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
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { defineTheme, getTheme } from 'fastgraph/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('custom-emerald', {\n  ...base,\n  id: 'custom-emerald',\n  slots: { ...base.slots, accent: '#047857' },\n});\nreturn { id: custom.id, accent: custom.slots.accent, stored: getTheme('custom-emerald').id === 'custom-emerald' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-resolvetheme",
              "groupId": "fastgraph-sdk-themes",
              "name": "resolveTheme",
              "title": "resolveTheme (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'fastgraph/themes';",
                "parameters": []
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveTheme } from 'fastgraph/themes';\n\nconst resolved = resolveTheme('ams-classic', { slots: { accent: '#b91c1c' } });\nreturn { id: resolved.id, accent: resolved.slots.accent, canvas: resolved.slots.canvas };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-withtheme",
              "groupId": "fastgraph-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'fastgraph/themes';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { withTheme } from 'fastgraph/themes';\n\nconst result = withTheme('cinema-dark', (active) => ({\n  id: active.id,\n  canvas: active.slots.canvas,\n  ink: active.slots.ink,\n}));\nreturn result;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-tothemecssvars",
              "groupId": "fastgraph-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastgraph/themes)",
              "kind": "function",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'fastgraph/themes';",
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars } from 'fastgraph/themes';\n\nconst vars = toThemeCssVars('blueprint-cad');\nreturn { keys: Object.keys(vars).slice(0, 5), canvasVar: vars['--fg-canvas'] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-theme-ids",
              "groupId": "fastgraph-sdk-themes",
              "name": "THEME_IDS",
              "title": "THEME_IDS (fastgraph/themes)",
              "kind": "const",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'fastgraph/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS } from 'fastgraph/themes';\n\nreturn { count: THEME_IDS.length, ids: [...THEME_IDS] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-themes",
              "groupId": "fastgraph-sdk-themes",
              "name": "THEMES",
              "title": "THEMES (fastgraph/themes)",
              "kind": "const",
              "subpath": "fastgraph/themes",
              "exportSubpaths": [
                "fastgraph/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "readonly constant"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastgraph/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/themes) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/themes",
                  "purpose": "Subpath export fastgraph/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'fastgraph/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES } from 'fastgraph/themes';\n\nconst ids = Object.keys(THEMES);\nreturn { count: ids.length, firstTheme: ids[0], sgkCanvas: THEMES['sgk-vietnam'].slots.canvas };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            }
          ]
        },
        {
          "id": "fastgraph-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "fastgraph-isfastgrapherror",
              "groupId": "fastgraph-sdk-errors",
              "name": "isFastGraphError",
              "title": "isFastGraphError (fastgraph/errors)",
              "kind": "function",
              "subpath": "fastgraph/errors",
              "exportSubpaths": [
                "fastgraph/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "error",
                "targetObject": "value is FastGraphError"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastgraph/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/errors) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/errors",
                  "purpose": "Subpath export fastgraph/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastGraphError } from 'fastgraph/errors';",
                "parameters": [],
                "returnType": "value is FastGraphError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastGraphError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastGraphError, FASTGRAPH_ERROR_CODES, isFastGraphError } from 'fastgraph/errors';\n\nconst fgErr = new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'lookup', 'Missing node');\nconst stdErr = new Error('plain');\nreturn { isFg: isFastGraphError(fgErr), isStd: isFastGraphError(stdErr) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgraph-isfastgrapherrorcode",
              "groupId": "fastgraph-sdk-errors",
              "name": "isFastGraphErrorCode",
              "title": "isFastGraphErrorCode (fastgraph/errors)",
              "kind": "function",
              "subpath": "fastgraph/errors",
              "exportSubpaths": [
                "fastgraph/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "error",
                "targetObject": "value is ErrorCode"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastgraph/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/errors) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/errors",
                  "purpose": "Subpath export fastgraph/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastGraphErrorCode } from 'fastgraph/errors';",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastGraphErrorCode } from 'fastgraph/errors';\n\nreturn {\n  validCode: isFastGraphErrorCode('PARSE_ERROR'),\n  invalidCode: isFastGraphErrorCode('UNKNOWN_XYZ'),\n};",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgraph-fastgraph-error-codes",
              "groupId": "fastgraph-sdk-errors",
              "name": "FASTGRAPH_ERROR_CODES",
              "title": "FASTGRAPH_ERROR_CODES (fastgraph/errors)",
              "kind": "const",
              "subpath": "fastgraph/errors",
              "exportSubpaths": [
                "fastgraph/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "error",
                "targetObject": "FASTGRAPH_ERROR_CODES"
              },
              "summary": "Biểu tượng const thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastgraph/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/errors) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/errors",
                  "purpose": "Subpath export fastgraph/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTGRAPH_ERROR_CODES } from 'fastgraph/errors';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTGRAPH_ERROR_CODES } from 'fastgraph/errors';\n\nconst codes = Object.keys(FASTGRAPH_ERROR_CODES);\nreturn { count: codes.length, hasInvalidInput: codes.includes('INVALID_INPUT'), sample: codes.slice(0, 6) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgraph-fastgrapherror",
              "groupId": "fastgraph-sdk-errors",
              "name": "FastGraphError",
              "title": "FastGraphError (fastgraph/errors)",
              "kind": "class",
              "subpath": "fastgraph/errors",
              "exportSubpaths": [
                "fastgraph/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "error",
                "targetObject": "FastGraphError"
              },
              "summary": "Biểu tượng class thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastgraph/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/errors) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/errors",
                  "purpose": "Subpath export fastgraph/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastGraphError } from 'fastgraph/errors';",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastGraphError, FASTGRAPH_ERROR_CODES } from 'fastgraph/errors';\n\nconst err = new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'demoOp', 'Sample validation failure', { field: 'order' });\nreturn { name: err.name, code: err.code, operation: err.operation, message: err.message };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        },
        {
          "id": "fastgraph-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "fastgraph-canvasrenderoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/canvas",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export fastgraph/canvas"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'fastgraph';",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastgraph/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastgraph/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
            },
            {
              "id": "fastgraph-canvasrendersummary",
              "groupId": "fastgraph-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/canvas",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export fastgraph/canvas"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'fastgraph';",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastgraph/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastgraph/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
            },
            {
              "id": "fastgraph-canvaslike",
              "groupId": "fastgraph-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/canvas",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export fastgraph/canvas"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'fastgraph';",
                "parameters": [],
                "returnType": "CanvasLike"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CanvasLike",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastgraph/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastgraph/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
            },
            {
              "id": "fastgraph-canvas2dcontextlike",
              "groupId": "fastgraph-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/canvas",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export fastgraph/canvas"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'fastgraph';",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastgraph/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastgraph/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
            },
            {
              "id": "fastgraph-renderoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/canvas",
                "fastgraph/svg",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export fastgraph/canvas"
                },
                {
                  "name": "fastgraph/svg",
                  "purpose": "Subpath export fastgraph/svg"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderOptions } from 'fastgraph';",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastgraph/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastgraph/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
            },
            {
              "id": "fastgraph-packageid",
              "groupId": "fastgraph-sdk-types",
              "name": "PackageId",
              "title": "PackageId (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/ir",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PackageId } from 'fastgraph';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastgraph/ir';\n\nreturn { exported: typeof PackageId, from: 'fastgraph/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
            },
            {
              "id": "fastgraph-sceneir",
              "groupId": "fastgraph-sdk-types",
              "name": "SceneIR",
              "title": "SceneIR (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/ir",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneIR } from 'fastgraph';",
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
              "exampleCode": "import { SceneIR } from 'fastgraph/ir';\n\nreturn { exported: typeof SceneIR, from: 'fastgraph/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-sceneviewport",
              "groupId": "fastgraph-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/ir",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneViewport } from 'fastgraph';",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastgraph/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastgraph/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
            },
            {
              "id": "fastgraph-scenelayer",
              "groupId": "fastgraph-sdk-types",
              "name": "SceneLayer",
              "title": "SceneLayer (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/ir",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayer } from 'fastgraph';",
                "parameters": [],
                "returnType": "SceneLayer"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneLayer",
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
              "exampleCode": "import { SceneLayer } from 'fastgraph/ir';\n\nreturn { exported: typeof SceneLayer, from: 'fastgraph/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-scenelayerbase",
              "groupId": "fastgraph-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/ir",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayerBase } from 'fastgraph';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastgraph/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastgraph/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-scenemetadatavalue",
              "groupId": "fastgraph-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/ir",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneMetadataValue } from 'fastgraph';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastgraph/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastgraph/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
            },
            {
              "id": "fastgraph-buildsceneinput",
              "groupId": "fastgraph-sdk-types",
              "name": "BuildSceneInput",
              "title": "BuildSceneInput (fastgraph/ir)",
              "kind": "type",
              "subpath": "fastgraph/ir",
              "exportSubpaths": [
                "fastgraph/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "BuildSceneInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BuildSceneInput } from 'fastgraph/ir';",
                "parameters": [],
                "returnType": "BuildSceneInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BuildSceneInput",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BuildSceneInput } from 'fastgraph/ir';\n\nreturn { exported: typeof BuildSceneInput, from: 'fastgraph/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BuildSceneInput (json) bất biến."
            },
            {
              "id": "fastgraph-scenebuilder",
              "groupId": "fastgraph-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (fastgraph/ir)",
              "kind": "type",
              "subpath": "fastgraph/ir",
              "exportSubpaths": [
                "fastgraph/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph/ir) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/ir",
                  "purpose": "Subpath export fastgraph/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilder } from 'fastgraph/ir';",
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
              "exampleCode": "import { SceneBuilder } from 'fastgraph/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastgraph/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgraph-svgrenderoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/svg",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/svg",
                  "purpose": "Subpath export fastgraph/svg"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'fastgraph';",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastgraph/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastgraph/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
            },
            {
              "id": "fastgraph-identifier",
              "groupId": "fastgraph-sdk-types",
              "name": "Identifier",
              "title": "Identifier (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'fastgraph';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastgraph/types';\n\nreturn { exported: typeof Identifier, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
            },
            {
              "id": "fastgraph-coreentitykind",
              "groupId": "fastgraph-sdk-types",
              "name": "CoreEntityKind",
              "title": "CoreEntityKind (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "CoreEntityKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CoreEntityKind } from 'fastgraph';",
                "parameters": [],
                "returnType": "CoreEntityKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CoreEntityKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CoreEntityKind } from 'fastgraph/types';\n\nreturn { exported: typeof CoreEntityKind, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoreEntityKind (json) bất biến."
            },
            {
              "id": "fastgraph-baseentity",
              "groupId": "fastgraph-sdk-types",
              "name": "BaseEntity",
              "title": "BaseEntity (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BaseEntity } from 'fastgraph';",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'fastgraph/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
            },
            {
              "id": "fastgraph-payload",
              "groupId": "fastgraph-sdk-types",
              "name": "Payload",
              "title": "Payload (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'fastgraph';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastgraph/types';\n\nreturn { exported: typeof Payload, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
            },
            {
              "id": "fastgraph-mathvalue",
              "groupId": "fastgraph-sdk-types",
              "name": "MathValue",
              "title": "MathValue (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MathValue } from 'fastgraph';",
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
              "exampleCode": "import { MathValue } from 'fastgraph/types';\n\nreturn { exported: typeof MathValue, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgraph-bigrat",
              "groupId": "fastgraph-sdk-types",
              "name": "BigRat",
              "title": "BigRat (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRat } from 'fastgraph';",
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
              "exampleCode": "import { BigRat } from 'fastgraph/types';\n\nreturn { exported: typeof BigRat, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
            },
            {
              "id": "fastgraph-abortsignallike",
              "groupId": "fastgraph-sdk-types",
              "name": "AbortSignalLike",
              "title": "AbortSignalLike (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "AbortSignalLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AbortSignalLike } from 'fastgraph';",
                "parameters": [],
                "returnType": "AbortSignalLike"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AbortSignalLike",
                "fields": [
                  {
                    "name": "aborted",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AbortSignalLike } from 'fastgraph/types';\n\nreturn { exported: typeof AbortSignalLike, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AbortSignalLike (json) bất biến."
            },
            {
              "id": "fastgraph-errorcode",
              "groupId": "fastgraph-sdk-types",
              "name": "ErrorCode",
              "title": "ErrorCode (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'fastgraph';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'fastgraph/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgraph-errordetails",
              "groupId": "fastgraph-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'fastgraph';",
                "parameters": [],
                "returnType": "ErrorDetails"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorDetails",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorDetails } from 'fastgraph/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgraph-globalsetupoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetupOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "GlobalSetupOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetupOptions",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en' | undefined",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
            },
            {
              "id": "fastgraph-contextoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "ContextOptions",
              "title": "ContextOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ContextOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "ContextOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextOptions",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en' | undefined",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ContextOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextOptions (json) bất biến."
            },
            {
              "id": "fastgraph-contextsettings",
              "groupId": "fastgraph-sdk-types",
              "name": "ContextSettings",
              "title": "ContextSettings (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ContextSettings"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextSettings } from 'fastgraph';",
                "parameters": [],
                "returnType": "ContextSettings"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextSettings",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "string"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextSettings } from 'fastgraph/types';\n\nreturn { exported: typeof ContextSettings, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextSettings (json) bất biến."
            },
            {
              "id": "fastgraph-contextstore",
              "groupId": "fastgraph-sdk-types",
              "name": "ContextStore",
              "title": "ContextStore (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ContextStore"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextStore } from 'fastgraph';",
                "parameters": [],
                "returnType": "ContextStore"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextStore",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextStore } from 'fastgraph/types';\n\nreturn { exported: typeof ContextStore, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextStore (json) bất biến."
            },
            {
              "id": "fastgraph-stroke",
              "groupId": "fastgraph-sdk-types",
              "name": "Stroke",
              "title": "Stroke (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "Stroke"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Stroke } from 'fastgraph';",
                "parameters": [],
                "returnType": "Stroke"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Stroke } from 'fastgraph/types';\n\nreturn { exported: typeof Stroke, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Stroke (json) bất biến."
            },
            {
              "id": "fastgraph-themeslot",
              "groupId": "fastgraph-sdk-types",
              "name": "ThemeSlot",
              "title": "ThemeSlot (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ThemeSlot"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlot } from 'fastgraph';",
                "parameters": [],
                "returnType": "ThemeSlot"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSlot",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeSlot } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeSlot, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-thememeta",
              "groupId": "fastgraph-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'fastgraph';",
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
                    "type": "'editorial' | 'textbook' | 'technical' | 'presentation'"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMeta } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-themeslots",
              "groupId": "fastgraph-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'fastgraph';",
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
              "exampleCode": "import { ThemeSlots } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-themespec",
              "groupId": "fastgraph-sdk-types",
              "name": "ThemeSpec",
              "title": "ThemeSpec (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSpec } from 'fastgraph';",
                "parameters": [],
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
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeSpec } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-themeid",
              "groupId": "fastgraph-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'fastgraph';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastgraph/types';\n\nreturn { exported: typeof ThemeId, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgraph-point2d",
              "groupId": "fastgraph-sdk-types",
              "name": "Point2D",
              "title": "Point2D (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "Point2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Point2D } from 'fastgraph';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point2D } from 'fastgraph/types';\n\nreturn { exported: typeof Point2D, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point2D (json) bất biến."
            },
            {
              "id": "fastgraph-bounds",
              "groupId": "fastgraph-sdk-types",
              "name": "Bounds",
              "title": "Bounds (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "Bounds"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds } from 'fastgraph';",
                "parameters": [],
                "returnType": "Bounds"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds } from 'fastgraph/types';\n\nreturn { exported: typeof Bounds, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds (json) bất biến."
            },
            {
              "id": "fastgraph-tickset",
              "groupId": "fastgraph-sdk-types",
              "name": "TickSet",
              "title": "TickSet (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TickSet"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TickSet } from 'fastgraph';",
                "parameters": [],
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TickSet } from 'fastgraph/types';\n\nreturn { exported: typeof TickSet, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TickSet (json) bất biến."
            },
            {
              "id": "fastgraph-viewportoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "ViewportOptions",
              "title": "ViewportOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ViewportOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ViewportOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "ViewportOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ViewportOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ViewportOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ViewportOptions (json) bất biến."
            },
            {
              "id": "fastgraph-viewport",
              "groupId": "fastgraph-sdk-types",
              "name": "Viewport",
              "title": "Viewport (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "Viewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'fastgraph';",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport } from 'fastgraph/types';\n\nreturn { exported: typeof Viewport, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport (json) bất biến."
            },
            {
              "id": "fastgraph-lineprimitive",
              "groupId": "fastgraph-sdk-types",
              "name": "LinePrimitive",
              "title": "LinePrimitive (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "LinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinePrimitive } from 'fastgraph';",
                "parameters": [],
                "returnType": "LinePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LinePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'line'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof LinePrimitive, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePrimitive (json) bất biến."
            },
            {
              "id": "fastgraph-polylineprimitive",
              "groupId": "fastgraph-sdk-types",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "PolylinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolylinePrimitive } from 'fastgraph';",
                "parameters": [],
                "returnType": "PolylinePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PolylinePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'polyline'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolylinePrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolylinePrimitive (json) bất biến."
            },
            {
              "id": "fastgraph-circleprimitive",
              "groupId": "fastgraph-sdk-types",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "CirclePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CirclePrimitive } from 'fastgraph';",
                "parameters": [],
                "returnType": "CirclePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CirclePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'circle'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CirclePrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CirclePrimitive (json) bất biến."
            },
            {
              "id": "fastgraph-rectprimitive",
              "groupId": "fastgraph-sdk-types",
              "name": "RectPrimitive",
              "title": "RectPrimitive (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "RectPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RectPrimitive } from 'fastgraph';",
                "parameters": [],
                "returnType": "RectPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RectPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'rect'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RectPrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof RectPrimitive, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RectPrimitive (json) bất biến."
            },
            {
              "id": "fastgraph-textprimitive",
              "groupId": "fastgraph-sdk-types",
              "name": "TextPrimitive",
              "title": "TextPrimitive (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TextPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TextPrimitive } from 'fastgraph';",
                "parameters": [],
                "returnType": "TextPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TextPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'text'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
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
                    "type": "'start' | 'middle' | 'end' | undefined",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TextPrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof TextPrimitive, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TextPrimitive (json) bất biến."
            },
            {
              "id": "fastgraph-sceneprimitive",
              "groupId": "fastgraph-sdk-types",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ScenePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ScenePrimitive } from 'fastgraph';",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePrimitive } from 'fastgraph/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
            },
            {
              "id": "fastgraph-layer",
              "groupId": "fastgraph-sdk-types",
              "name": "Layer",
              "title": "Layer (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "Layer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Layer } from 'fastgraph';",
                "parameters": [],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'layer'"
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Layer } from 'fastgraph/types';\n\nreturn { exported: typeof Layer, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Layer (json) bất biến."
            },
            {
              "id": "fastgraph-legenditem",
              "groupId": "fastgraph-sdk-types",
              "name": "LegendItem",
              "title": "LegendItem (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "LegendItem"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LegendItem } from 'fastgraph';",
                "parameters": [],
                "returnType": "LegendItem"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LegendItem } from 'fastgraph/types';\n\nreturn { exported: typeof LegendItem, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LegendItem (json) bất biến."
            },
            {
              "id": "fastgraph-sceneoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "SceneOptions",
              "title": "SceneOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "SceneOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "SceneOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneOptions } from 'fastgraph/types';\n\nreturn { exported: typeof SceneOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneOptions (json) bất biến."
            },
            {
              "id": "fastgraph-hittestresult",
              "groupId": "fastgraph-sdk-types",
              "name": "HitTestResult",
              "title": "HitTestResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "HitTestResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestResult } from 'fastgraph';",
                "parameters": [],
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
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "primitiveKind",
                    "type": "ScenePrimitive['kind'] | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestResult } from 'fastgraph/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestResult (json) bất biến."
            },
            {
              "id": "fastgraph-latexlabel",
              "groupId": "fastgraph-sdk-types",
              "name": "LatexLabel",
              "title": "LatexLabel (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "LatexLabel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabel } from 'fastgraph';",
                "parameters": [],
                "returnType": "LatexLabel"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LatexLabel",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatexLabel } from 'fastgraph/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatexLabel (json) bất biến."
            },
            {
              "id": "fastgraph-table",
              "groupId": "fastgraph-sdk-types",
              "name": "Table",
              "title": "Table (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "Table"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Table } from 'fastgraph';",
                "parameters": [],
                "returnType": "Table"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "Table",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'table'"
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
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { Table } from 'fastgraph/types';\n\nreturn { exported: typeof Table, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgraph-tableoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "TableOptions",
              "title": "TableOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TableOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "TableOptions"
              },
              "outputContract": {
                "kind": "table",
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
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { TableOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TableOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgraph-delimitedoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "DelimitedOptions",
              "title": "DelimitedOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "DelimitedOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DelimitedOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "DelimitedOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DelimitedOptions } from 'fastgraph/types';\n\nreturn { exported: typeof DelimitedOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DelimitedOptions (json) bất biến."
            },
            {
              "id": "fastgraph-graphedgeinput",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphEdgeInput",
              "title": "GraphEdgeInput (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphEdgeInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphEdgeInput } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphEdgeInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphEdgeInput",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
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
                    "name": "weight",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "directed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphEdgeInput } from 'fastgraph/types';\n\nreturn { exported: typeof GraphEdgeInput, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphEdgeInput (json) bất biến."
            },
            {
              "id": "fastgraph-graphedge",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphEdge",
              "title": "GraphEdge (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphEdge"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphEdge } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphEdge"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphEdge",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier"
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
                    "name": "weight",
                    "type": "number"
                  },
                  {
                    "name": "directed",
                    "type": "boolean"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphEdge } from 'fastgraph/types';\n\nreturn { exported: typeof GraphEdge, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphEdge (json) bất biến."
            },
            {
              "id": "fastgraph-graphspecobject",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphSpecObject",
              "title": "GraphSpecObject (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphSpecObject"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphSpecObject } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphSpecObject"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphSpecObject",
                "fields": [
                  {
                    "name": "directed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "weighted",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "edges",
                    "type": "readonly (string | GraphEdgeInput)[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "preset",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphSpecObject } from 'fastgraph/types';\n\nreturn { exported: typeof GraphSpecObject, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphSpecObject (json) bất biến."
            },
            {
              "id": "fastgraph-graphspec",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphSpec",
              "title": "GraphSpec (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphSpec } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphSpec",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphSpec } from 'fastgraph/types';\n\nreturn { exported: typeof GraphSpec, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphSpec (json) bất biến."
            },
            {
              "id": "fastgraph-graphentity",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphEntity",
              "title": "GraphEntity (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphEntity } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphEntity",
                "fields": [
                  {
                    "name": "directed",
                    "type": "boolean"
                  },
                  {
                    "name": "weighted",
                    "type": "boolean"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "adjacency",
                    "type": "Readonly<Record<string, readonly GraphEdge[]>>"
                  },
                  {
                    "name": "positions",
                    "type": "Readonly<Record<string, Point2D>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphEntity } from 'fastgraph/types';\n\nreturn { exported: typeof GraphEntity, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphEntity (json) bất biến."
            },
            {
              "id": "fastgraph-pointinput",
              "groupId": "fastgraph-sdk-types",
              "name": "PointInput",
              "title": "PointInput (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "PointInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PointInput } from 'fastgraph';",
                "parameters": [],
                "returnType": "PointInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PointInput",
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
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PointInput } from 'fastgraph/types';\n\nreturn { exported: typeof PointInput, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PointInput (json) bất biến."
            },
            {
              "id": "fastgraph-pointsgraphoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "PointsGraphOptions",
              "title": "PointsGraphOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "PointsGraphOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PointsGraphOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "PointsGraphOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PointsGraphOptions",
                "fields": [
                  {
                    "name": "connect",
                    "type": "'none' | 'complete' | 'chain' | 'cycle' | 'knn' | 'radius' | undefined",
                    "optional": true
                  },
                  {
                    "name": "k",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "radius",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "directed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "metric",
                    "type": "'euclidean' | 'manhattan' | 'chebyshev' | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PointsGraphOptions } from 'fastgraph/types';\n\nreturn { exported: typeof PointsGraphOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PointsGraphOptions (json) bất biến."
            },
            {
              "id": "fastgraph-pruferoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "PruferOptions",
              "title": "PruferOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "PruferOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PruferOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "PruferOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PruferOptions",
                "fields": [
                  {
                    "name": "zeroIndexed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "labels",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PruferOptions } from 'fastgraph/types';\n\nreturn { exported: typeof PruferOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PruferOptions (json) bất biến."
            },
            {
              "id": "fastgraph-prufercoderesult",
              "groupId": "fastgraph-sdk-types",
              "name": "PruferCodeResult",
              "title": "PruferCodeResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "PruferCodeResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PruferCodeResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "PruferCodeResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PruferCodeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'prufer-code'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "code",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "labels",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PruferCodeResult } from 'fastgraph/types';\n\nreturn { exported: typeof PruferCodeResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PruferCodeResult (json) bất biến."
            },
            {
              "id": "fastgraph-graphtransformop",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphTransformOp",
              "title": "GraphTransformOp (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphTransformOp"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphTransformOp } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphTransformOp"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphTransformOp",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphTransformOp } from 'fastgraph/types';\n\nreturn { exported: typeof GraphTransformOp, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphTransformOp (json) bất biến."
            },
            {
              "id": "fastgraph-graphtransformoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphTransformOptions",
              "title": "GraphTransformOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphTransformOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphTransformOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphTransformOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphTransformOptions",
                "fields": [
                  {
                    "name": "vertices",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "u",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "v",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "mergedId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "vertex",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "edge",
                    "type": "GraphEdgeInput | undefined",
                    "optional": true
                  },
                  {
                    "name": "edgeId",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "weight",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "directed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "times",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphTransformOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphTransformOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphTransformOptions (json) bất biến."
            },
            {
              "id": "fastgraph-determinantresult",
              "groupId": "fastgraph-sdk-types",
              "name": "DeterminantResult",
              "title": "DeterminantResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "DeterminantResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DeterminantResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "DeterminantResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DeterminantResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'determinant'"
                  },
                  {
                    "name": "size",
                    "type": "number"
                  },
                  {
                    "name": "exact",
                    "type": "BigRat"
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
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DeterminantResult } from 'fastgraph/types';\n\nreturn { exported: typeof DeterminantResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DeterminantResult (json) bất biến."
            },
            {
              "id": "fastgraph-cyclotomicresult",
              "groupId": "fastgraph-sdk-types",
              "name": "CyclotomicResult",
              "title": "CyclotomicResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "CyclotomicResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CyclotomicResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "CyclotomicResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CyclotomicResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'cyclotomic'"
                  },
                  {
                    "name": "n",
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
                    "name": "bigCoefficients",
                    "type": "readonly bigint[]"
                  },
                  {
                    "name": "expression",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CyclotomicResult } from 'fastgraph/types';\n\nreturn { exported: typeof CyclotomicResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CyclotomicResult (json) bất biến."
            },
            {
              "id": "fastgraph-formatpropoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "FormatPropOptions",
              "title": "FormatPropOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "FormatPropOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FormatPropOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "FormatPropOptions"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FormatPropOptions",
                "fields": [
                  {
                    "name": "precision",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "fallback",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FormatPropOptions } from 'fastgraph/types';\n\nreturn { exported: typeof FormatPropOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgraph-graphanalysisresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphAnalysisResult",
              "title": "GraphAnalysisResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphAnalysisResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "vertexCount",
                    "type": "number"
                  },
                  {
                    "name": "edgeCount",
                    "type": "number"
                  },
                  {
                    "name": "directed",
                    "type": "boolean"
                  },
                  {
                    "name": "weighted",
                    "type": "boolean"
                  },
                  {
                    "name": "degrees",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "inDegrees",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "outDegrees",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "degreeSequence",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "minDegree",
                    "type": "number"
                  },
                  {
                    "name": "maxDegree",
                    "type": "number"
                  },
                  {
                    "name": "averageDegree",
                    "type": "number"
                  },
                  {
                    "name": "density",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphAnalysisResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphAnalysisResult (json) bất biến."
            },
            {
              "id": "fastgraph-daganalysisresult",
              "groupId": "fastgraph-sdk-types",
              "name": "DagAnalysisResult",
              "title": "DagAnalysisResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "DagAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DagAnalysisResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "DagAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DagAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'dag-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isDag",
                    "type": "boolean"
                  },
                  {
                    "name": "topologicalOrder",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "longestPathLength",
                    "type": "number | null"
                  },
                  {
                    "name": "longestPath",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "sources",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "sinks",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DagAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof DagAnalysisResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DagAnalysisResult (json) bất biến."
            },
            {
              "id": "fastgraph-connectivityanalysisoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "ConnectivityAnalysisOptions",
              "title": "ConnectivityAnalysisOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ConnectivityAnalysisOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConnectivityAnalysisOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "ConnectivityAnalysisOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConnectivityAnalysisOptions",
                "fields": [
                  {
                    "name": "start",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConnectivityAnalysisOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ConnectivityAnalysisOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConnectivityAnalysisOptions (json) bất biến."
            },
            {
              "id": "fastgraph-connectivityanalysisresult",
              "groupId": "fastgraph-sdk-types",
              "name": "ConnectivityAnalysisResult",
              "title": "ConnectivityAnalysisResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ConnectivityAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConnectivityAnalysisResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "ConnectivityAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConnectivityAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'connectivity-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "articulationPoints",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "bridges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "biconnectedComponents",
                    "type": "readonly {"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "twoEdgeConnectedComponents",
                    "type": "readonly (readonly string[])[]"
                  },
                  {
                    "name": "bridgeTree",
                    "type": "{"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly {"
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
                    "name": "bridgeEdgeId",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConnectivityAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof ConnectivityAnalysisResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConnectivityAnalysisResult (json) bất biến."
            },
            {
              "id": "fastgraph-twosatliteral",
              "groupId": "fastgraph-sdk-types",
              "name": "TwoSatLiteral",
              "title": "TwoSatLiteral (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TwoSatLiteral"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TwoSatLiteral } from 'fastgraph';",
                "parameters": [],
                "returnType": "TwoSatLiteral"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TwoSatLiteral",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TwoSatLiteral } from 'fastgraph/types';\n\nreturn { exported: typeof TwoSatLiteral, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TwoSatLiteral (json) bất biến."
            },
            {
              "id": "fastgraph-twosatclause",
              "groupId": "fastgraph-sdk-types",
              "name": "TwoSatClause",
              "title": "TwoSatClause (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TwoSatClause"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TwoSatClause } from 'fastgraph';",
                "parameters": [],
                "returnType": "TwoSatClause"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TwoSatClause",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TwoSatClause } from 'fastgraph/types';\n\nreturn { exported: typeof TwoSatClause, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TwoSatClause (json) bất biến."
            },
            {
              "id": "fastgraph-twosatoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "TwoSatOptions",
              "title": "TwoSatOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TwoSatOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TwoSatOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "TwoSatOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TwoSatOptions",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "variables",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TwoSatOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TwoSatOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TwoSatOptions (json) bất biến."
            },
            {
              "id": "fastgraph-twosatresult",
              "groupId": "fastgraph-sdk-types",
              "name": "TwoSatResult",
              "title": "TwoSatResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TwoSatResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TwoSatResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "TwoSatResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TwoSatResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'two-sat-solution'"
                  },
                  {
                    "name": "satisfiable",
                    "type": "boolean"
                  },
                  {
                    "name": "variables",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "assignment",
                    "type": "Readonly<Record<string, boolean>>"
                  },
                  {
                    "name": "implicationGraph",
                    "type": "GraphEntity"
                  },
                  {
                    "name": "stronglyConnectedComponents",
                    "type": "readonly (readonly string[])[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TwoSatResult } from 'fastgraph/types';\n\nreturn { exported: typeof TwoSatResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TwoSatResult (json) bất biến."
            },
            {
              "id": "fastgraph-treeanalysisoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "TreeAnalysisOptions",
              "title": "TreeAnalysisOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TreeAnalysisOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TreeAnalysisOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "TreeAnalysisOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TreeAnalysisOptions",
                "fields": [
                  {
                    "name": "root",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "arity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "lcaQueries",
                    "type": "readonly (readonly [string, string])[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TreeAnalysisOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TreeAnalysisOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TreeAnalysisOptions (json) bất biến."
            },
            {
              "id": "fastgraph-treeanalysisresult",
              "groupId": "fastgraph-sdk-types",
              "name": "TreeAnalysisResult",
              "title": "TreeAnalysisResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TreeAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TreeAnalysisResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "TreeAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TreeAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'tree-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isTree",
                    "type": "boolean"
                  },
                  {
                    "name": "root",
                    "type": "string | null"
                  },
                  {
                    "name": "height",
                    "type": "number | null"
                  },
                  {
                    "name": "diameter",
                    "type": "number | null"
                  },
                  {
                    "name": "diameterPath",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "centers",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "centroids",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "maxBranchingFactor",
                    "type": "number"
                  },
                  {
                    "name": "isBinaryTree",
                    "type": "boolean"
                  },
                  {
                    "name": "isFullBinaryTree",
                    "type": "boolean"
                  },
                  {
                    "name": "arityChecked",
                    "type": "number"
                  },
                  {
                    "name": "fitsArity",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TreeAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof TreeAnalysisResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TreeAnalysisResult (json) bất biến."
            },
            {
              "id": "fastgraph-extremaloptions",
              "groupId": "fastgraph-sdk-types",
              "name": "ExtremalOptions",
              "title": "ExtremalOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ExtremalOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExtremalOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "ExtremalOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ExtremalOptions",
                "fields": [
                  {
                    "name": "forbiddenClique",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "ramsey",
                    "type": "readonly [number, number] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ExtremalOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ExtremalOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ExtremalOptions (json) bất biến."
            },
            {
              "id": "fastgraph-extremalanalysisresult",
              "groupId": "fastgraph-sdk-types",
              "name": "ExtremalAnalysisResult",
              "title": "ExtremalAnalysisResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ExtremalAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ExtremalAnalysisResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "ExtremalAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ExtremalAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'extremal-analysis'"
                  },
                  {
                    "name": "vertices",
                    "type": "number"
                  },
                  {
                    "name": "forbiddenClique",
                    "type": "number"
                  },
                  {
                    "name": "turanEdges",
                    "type": "number"
                  },
                  {
                    "name": "partitionSizes",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "actualEdges",
                    "type": "number | null"
                  },
                  {
                    "name": "exceedsTuran",
                    "type": "boolean | null"
                  },
                  {
                    "name": "densityBound",
                    "type": "number"
                  },
                  {
                    "name": "ramseyResult",
                    "type": "{"
                  },
                  {
                    "name": "s",
                    "type": "number"
                  },
                  {
                    "name": "t",
                    "type": "number"
                  },
                  {
                    "name": "exact",
                    "type": "number | null"
                  },
                  {
                    "name": "lowerBound",
                    "type": "number"
                  },
                  {
                    "name": "upperBound",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ExtremalAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof ExtremalAnalysisResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ExtremalAnalysisResult (json) bất biến."
            },
            {
              "id": "fastgraph-graphclassanalysisresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphClassAnalysisResult",
              "title": "GraphClassAnalysisResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphClassAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphClassAnalysisResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphClassAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphClassAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-class-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isChordal",
                    "type": "boolean"
                  },
                  {
                    "name": "perfectEliminationOrder",
                    "type": "readonly string[] | null"
                  },
                  {
                    "name": "isIntervalGraph",
                    "type": "boolean"
                  },
                  {
                    "name": "intervals",
                    "type": "Readonly<Record<string, readonly [number, number]>> | null"
                  },
                  {
                    "name": "isPerfect",
                    "type": "boolean | null"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphClassAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphClassAnalysisResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphClassAnalysisResult (json) bất biến."
            },
            {
              "id": "fastgraph-tournamentanalysisresult",
              "groupId": "fastgraph-sdk-types",
              "name": "TournamentAnalysisResult",
              "title": "TournamentAnalysisResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TournamentAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TournamentAnalysisResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "TournamentAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TournamentAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'tournament-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "vertexCount",
                    "type": "number"
                  },
                  {
                    "name": "isTournament",
                    "type": "boolean"
                  },
                  {
                    "name": "scores",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "sortedScores",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "landauValid",
                    "type": "boolean"
                  },
                  {
                    "name": "kings",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "condorcetWinner",
                    "type": "string | null"
                  },
                  {
                    "name": "isTransitive",
                    "type": "boolean"
                  },
                  {
                    "name": "threeCycleCount",
                    "type": "number"
                  },
                  {
                    "name": "hamiltonianPath",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TournamentAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof TournamentAnalysisResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TournamentAnalysisResult (json) bất biến."
            },
            {
              "id": "fastgraph-latticepolygonoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "LatticePolygonOptions",
              "title": "LatticePolygonOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "LatticePolygonOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatticePolygonOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "LatticePolygonOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LatticePolygonOptions",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatticePolygonOptions } from 'fastgraph/types';\n\nreturn { exported: typeof LatticePolygonOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatticePolygonOptions (json) bất biến."
            },
            {
              "id": "fastgraph-latticepolygonanalysisresult",
              "groupId": "fastgraph-sdk-types",
              "name": "LatticePolygonAnalysisResult",
              "title": "LatticePolygonAnalysisResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "LatticePolygonAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatticePolygonAnalysisResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "LatticePolygonAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LatticePolygonAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'lattice-polygon-analysis'"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly Point2D[]"
                  },
                  {
                    "name": "vertexCount",
                    "type": "number"
                  },
                  {
                    "name": "doubleArea",
                    "type": "number"
                  },
                  {
                    "name": "area",
                    "type": "number"
                  },
                  {
                    "name": "boundaryPoints",
                    "type": "number"
                  },
                  {
                    "name": "interiorPoints",
                    "type": "number"
                  },
                  {
                    "name": "perimeter",
                    "type": "number"
                  },
                  {
                    "name": "orientation",
                    "type": "'ccw' | 'cw'"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatticePolygonAnalysisResult } from 'fastgraph/types';\n\nreturn { exported: typeof LatticePolygonAnalysisResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatticePolygonAnalysisResult (json) bất biến."
            },
            {
              "id": "fastgraph-graphalgebraoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphAlgebraOptions",
              "title": "GraphAlgebraOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphAlgebraOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphAlgebraOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphAlgebraOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphAlgebraOptions",
                "fields": [
                  {
                    "name": "walkLength",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "chromaticPolynomial",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "spectrum",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphAlgebraOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphAlgebraOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphAlgebraOptions (json) bất biến."
            },
            {
              "id": "fastgraph-graphalgebraresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphAlgebraResult",
              "title": "GraphAlgebraResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphAlgebraResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphAlgebraResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphAlgebraResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphAlgebraResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-algebra'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edgeIds",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "adjacencyMatrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "degreeMatrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "laplacianMatrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "incidenceMatrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "walkLength",
                    "type": "number | null"
                  },
                  {
                    "name": "walkMatrix",
                    "type": "readonly (readonly number[])[] | null"
                  },
                  {
                    "name": "chromaticPolynomialCoefficients",
                    "type": "readonly number[] | null"
                  },
                  {
                    "name": "chromaticPolynomialExpression",
                    "type": "string | null"
                  },
                  {
                    "name": "adjacencySpectrum",
                    "type": "readonly number[] | null"
                  },
                  {
                    "name": "laplacianSpectrum",
                    "type": "readonly number[] | null"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphAlgebraResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphAlgebraResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphAlgebraResult (json) bất biến."
            },
            {
              "id": "fastgraph-graphisomorphismoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphIsomorphismOptions",
              "title": "GraphIsomorphismOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphIsomorphismOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphIsomorphismOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphIsomorphismOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphIsomorphismOptions",
                "fields": [
                  {
                    "name": "countAutomorphisms",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphIsomorphismOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphIsomorphismOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphIsomorphismOptions (json) bất biến."
            },
            {
              "id": "fastgraph-graphisomorphismresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphIsomorphismResult",
              "title": "GraphIsomorphismResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphIsomorphismResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphIsomorphismResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphIsomorphismResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphIsomorphismResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-isomorphism'"
                  },
                  {
                    "name": "graphAId",
                    "type": "Identifier"
                  },
                  {
                    "name": "graphBId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isomorphic",
                    "type": "boolean"
                  },
                  {
                    "name": "mapping",
                    "type": "Readonly<Record<string, string>> | null"
                  },
                  {
                    "name": "automorphismCount",
                    "type": "number | null"
                  },
                  {
                    "name": "isVertexTransitive",
                    "type": "boolean | null"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphIsomorphismResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphIsomorphismResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphIsomorphismResult (json) bất biến."
            },
            {
              "id": "fastgraph-arborescenceresult",
              "groupId": "fastgraph-sdk-types",
              "name": "ArborescenceResult",
              "title": "ArborescenceResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ArborescenceResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ArborescenceResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "ArborescenceResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ArborescenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'arborescence-solution'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "root",
                    "type": "string"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "totalWeight",
                    "type": "number"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ArborescenceResult } from 'fastgraph/types';\n\nreturn { exported: typeof ArborescenceResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArborescenceResult (json) bất biến."
            },
            {
              "id": "fastgraph-treedecompositionoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "TreeDecompositionOptions",
              "title": "TreeDecompositionOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TreeDecompositionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TreeDecompositionOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "TreeDecompositionOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TreeDecompositionOptions",
                "fields": [
                  {
                    "name": "root",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "virtualVertices",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TreeDecompositionOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TreeDecompositionOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TreeDecompositionOptions (json) bất biến."
            },
            {
              "id": "fastgraph-treedecompositionresult",
              "groupId": "fastgraph-sdk-types",
              "name": "TreeDecompositionResult",
              "title": "TreeDecompositionResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TreeDecompositionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TreeDecompositionResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "TreeDecompositionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TreeDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'tree-decomposition-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isTree",
                    "type": "boolean"
                  },
                  {
                    "name": "root",
                    "type": "string | null"
                  },
                  {
                    "name": "hld",
                    "type": "{"
                  },
                  {
                    "name": "heavyChild",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "head",
                    "type": "Readonly<Record<string, string>>"
                  },
                  {
                    "name": "pos",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "order",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "pathIntervals",
                    "type": "(u: string, v: string) => readonly (readonly [number, number])[]"
                  },
                  {
                    "name": "centroidTree",
                    "type": "{"
                  },
                  {
                    "name": "root",
                    "type": "string | null"
                  },
                  {
                    "name": "parent",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "children",
                    "type": "Readonly<Record<string, readonly string[]>>"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TreeDecompositionResult } from 'fastgraph/types';\n\nreturn { exported: typeof TreeDecompositionResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TreeDecompositionResult (json) bất biến."
            },
            {
              "id": "fastgraph-graphdecompositionoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphDecompositionOptions",
              "title": "GraphDecompositionOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphDecompositionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphDecompositionOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphDecompositionOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphDecompositionOptions",
                "fields": [
                  {
                    "name": "root",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "includeGomoryHu",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "includeTreewidth",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphDecompositionOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphDecompositionOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphDecompositionOptions (json) bất biến."
            },
            {
              "id": "fastgraph-graphdecompositionresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphDecompositionResult",
              "title": "GraphDecompositionResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphDecompositionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphDecompositionResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphDecompositionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-decomposition-analysis'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "blockCutTree",
                    "type": "{"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edges",
                    "type": "readonly {"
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
                    "name": "dominatorTree",
                    "type": "{"
                  },
                  {
                    "name": "root",
                    "type": "string | null"
                  },
                  {
                    "name": "idom",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "treeEdges",
                    "type": "readonly {"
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
                    "name": "gomoryHuTree",
                    "type": "{"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphDecompositionResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphDecompositionResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphDecompositionResult (json) bất biến."
            },
            {
              "id": "fastgraph-convexhulloptions",
              "groupId": "fastgraph-sdk-types",
              "name": "ConvexHullOptions",
              "title": "ConvexHullOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ConvexHullOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConvexHullOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "ConvexHullOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConvexHullOptions",
                "fields": [
                  {
                    "name": "includeCollinear",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConvexHullOptions } from 'fastgraph/types';\n\nreturn { exported: typeof ConvexHullOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConvexHullOptions (json) bất biến."
            },
            {
              "id": "fastgraph-convexhullresult",
              "groupId": "fastgraph-sdk-types",
              "name": "ConvexHullResult",
              "title": "ConvexHullResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "ConvexHullResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConvexHullResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "ConvexHullResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConvexHullResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'convex-hull'"
                  },
                  {
                    "name": "hull",
                    "type": "readonly Point2D[]"
                  },
                  {
                    "name": "vertexCount",
                    "type": "number"
                  },
                  {
                    "name": "area",
                    "type": "number"
                  },
                  {
                    "name": "perimeter",
                    "type": "number"
                  },
                  {
                    "name": "interiorCount",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConvexHullResult } from 'fastgraph/types';\n\nreturn { exported: typeof ConvexHullResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConvexHullResult (json) bất biến."
            },
            {
              "id": "fastgraph-fareysequenceresult",
              "groupId": "fastgraph-sdk-types",
              "name": "FareySequenceResult",
              "title": "FareySequenceResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "FareySequenceResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FareySequenceResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "FareySequenceResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FareySequenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'farey-sequence'"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "length",
                    "type": "number"
                  },
                  {
                    "name": "terms",
                    "type": "readonly BigRat[]"
                  },
                  {
                    "name": "strings",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FareySequenceResult } from 'fastgraph/types';\n\nreturn { exported: typeof FareySequenceResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FareySequenceResult (json) bất biến."
            },
            {
              "id": "fastgraph-maxflowedgeresult",
              "groupId": "fastgraph-sdk-types",
              "name": "MaxFlowEdgeResult",
              "title": "MaxFlowEdgeResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "MaxFlowEdgeResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MaxFlowEdgeResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "MaxFlowEdgeResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MaxFlowEdgeResult",
                "fields": [
                  {
                    "name": "from",
                    "type": "string"
                  },
                  {
                    "name": "to",
                    "type": "string"
                  },
                  {
                    "name": "flow",
                    "type": "number"
                  },
                  {
                    "name": "capacity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MaxFlowEdgeResult } from 'fastgraph/types';\n\nreturn { exported: typeof MaxFlowEdgeResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MaxFlowEdgeResult (json) bất biến."
            },
            {
              "id": "fastgraph-maxflowoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "MaxFlowOptions",
              "title": "MaxFlowOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "MaxFlowOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MaxFlowOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "MaxFlowOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MaxFlowOptions",
                "fields": [
                  {
                    "name": "mode",
                    "type": "'max-flow' | 'min-cost-max-flow' | 'lower-bound' | 'circulation' | undefined",
                    "optional": true
                  },
                  {
                    "name": "capacities",
                    "type": "Readonly<Record<string, number>> | undefined",
                    "optional": true
                  },
                  {
                    "name": "costs",
                    "type": "Readonly<Record<string, number>> | undefined",
                    "optional": true
                  },
                  {
                    "name": "lowerBounds",
                    "type": "Readonly<Record<string, number>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MaxFlowOptions } from 'fastgraph/types';\n\nreturn { exported: typeof MaxFlowOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MaxFlowOptions (json) bất biến."
            },
            {
              "id": "fastgraph-maxflowresult",
              "groupId": "fastgraph-sdk-types",
              "name": "MaxFlowResult",
              "title": "MaxFlowResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "MaxFlowResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MaxFlowResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "MaxFlowResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MaxFlowResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'max-flow'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "source",
                    "type": "string"
                  },
                  {
                    "name": "sink",
                    "type": "string"
                  },
                  {
                    "name": "maxFlow",
                    "type": "number"
                  },
                  {
                    "name": "feasible",
                    "type": "boolean"
                  },
                  {
                    "name": "totalCost",
                    "type": "number"
                  },
                  {
                    "name": "flows",
                    "type": "readonly MaxFlowEdgeResult[]"
                  },
                  {
                    "name": "residualGraph",
                    "type": "GraphEntity"
                  },
                  {
                    "name": "minCut",
                    "type": "{"
                  },
                  {
                    "name": "sourceSide",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "sinkSide",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "cutEdges",
                    "type": "readonly {"
                  },
                  {
                    "name": "from",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MaxFlowResult } from 'fastgraph/types';\n\nreturn { exported: typeof MaxFlowResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MaxFlowResult (json) bất biến."
            },
            {
              "id": "fastgraph-generalmatchingresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GeneralMatchingResult",
              "title": "GeneralMatchingResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GeneralMatchingResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GeneralMatchingResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GeneralMatchingResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GeneralMatchingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'general-matching'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "size",
                    "type": "number"
                  },
                  {
                    "name": "pairs",
                    "type": "readonly (readonly [string, string])[]"
                  },
                  {
                    "name": "isPerfect",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GeneralMatchingResult } from 'fastgraph/types';\n\nreturn { exported: typeof GeneralMatchingResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GeneralMatchingResult (json) bất biến."
            },
            {
              "id": "fastgraph-graphicmatroidoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphicMatroidOptions",
              "title": "GraphicMatroidOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphicMatroidOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphicMatroidOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphicMatroidOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphicMatroidOptions",
                "fields": [
                  {
                    "name": "edgeSubset",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphicMatroidOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphicMatroidOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphicMatroidOptions (json) bất biến."
            },
            {
              "id": "fastgraph-graphicmatroidresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphicMatroidResult",
              "title": "GraphicMatroidResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphicMatroidResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphicMatroidResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphicMatroidResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphicMatroidResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graphic-matroid'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "rank",
                    "type": "number"
                  },
                  {
                    "name": "nullity",
                    "type": "number"
                  },
                  {
                    "name": "isIndependent",
                    "type": "boolean"
                  },
                  {
                    "name": "basisEdgeIds",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "fundamentalCycles",
                    "type": "readonly {"
                  },
                  {
                    "name": "chordEdgeId",
                    "type": "string"
                  },
                  {
                    "name": "cycleEdgeIds",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphicMatroidResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphicMatroidResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphicMatroidResult (json) bất biến."
            },
            {
              "id": "fastgraph-graphcoloringoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphColoringOptions",
              "title": "GraphColoringOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphColoringOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphColoringOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphColoringOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphColoringOptions",
                "fields": [
                  {
                    "name": "algorithm",
                    "type": "'dsatur' | 'welsh-powell' | 'greedy' | 'exact' | undefined",
                    "optional": true
                  },
                  {
                    "name": "maxColors",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "target",
                    "type": "'vertices' | 'edges' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphColoringOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GraphColoringOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphColoringOptions (json) bất biến."
            },
            {
              "id": "fastgraph-graphcoloringresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphColoringResult",
              "title": "GraphColoringResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphColoringResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphColoringResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphColoringResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphColoringResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-coloring'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "algorithm",
                    "type": "'dsatur' | 'welsh-powell' | 'greedy' | 'exact'"
                  },
                  {
                    "name": "target",
                    "type": "'vertices' | 'edges'"
                  },
                  {
                    "name": "chromaticNumber",
                    "type": "number"
                  },
                  {
                    "name": "chromaticIndex",
                    "type": "number | null"
                  },
                  {
                    "name": "colors",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "colorClasses",
                    "type": "readonly (readonly string[])[]"
                  },
                  {
                    "name": "valid",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphColoringResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphColoringResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphColoringResult (json) bất biến."
            },
            {
              "id": "fastgraph-dijkstraoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "DijkstraOptions",
              "title": "DijkstraOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "DijkstraOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DijkstraOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "DijkstraOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DijkstraOptions",
                "fields": [
                  {
                    "name": "target",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DijkstraOptions } from 'fastgraph/types';\n\nreturn { exported: typeof DijkstraOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DijkstraOptions (json) bất biến."
            },
            {
              "id": "fastgraph-dijkstraresult",
              "groupId": "fastgraph-sdk-types",
              "name": "DijkstraResult",
              "title": "DijkstraResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "DijkstraResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DijkstraResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "DijkstraResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DijkstraResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'shortest-path'"
                  },
                  {
                    "name": "algorithm",
                    "type": "'dijkstra'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "source",
                    "type": "string"
                  },
                  {
                    "name": "target",
                    "type": "string | null"
                  },
                  {
                    "name": "distances",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "predecessors",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "path",
                    "type": "readonly string[] | null"
                  },
                  {
                    "name": "distance",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DijkstraResult } from 'fastgraph/types';\n\nreturn { exported: typeof DijkstraResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DijkstraResult (json) bất biến."
            },
            {
              "id": "fastgraph-floydwarshallresult",
              "groupId": "fastgraph-sdk-types",
              "name": "FloydWarshallResult",
              "title": "FloydWarshallResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "FloydWarshallResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FloydWarshallResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "FloydWarshallResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FloydWarshallResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'all-pairs-shortest-path'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "matrix",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "next",
                    "type": "readonly (readonly (string | null)[])[]"
                  },
                  {
                    "name": "hasNegativeCycle",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FloydWarshallResult } from 'fastgraph/types';\n\nreturn { exported: typeof FloydWarshallResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FloydWarshallResult (json) bất biến."
            },
            {
              "id": "fastgraph-bellmanfordoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "BellmanFordOptions",
              "title": "BellmanFordOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "BellmanFordOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BellmanFordOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "BellmanFordOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BellmanFordOptions",
                "fields": [
                  {
                    "name": "target",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BellmanFordOptions } from 'fastgraph/types';\n\nreturn { exported: typeof BellmanFordOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BellmanFordOptions (json) bất biến."
            },
            {
              "id": "fastgraph-bellmanfordresult",
              "groupId": "fastgraph-sdk-types",
              "name": "BellmanFordResult",
              "title": "BellmanFordResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "BellmanFordResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BellmanFordResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "BellmanFordResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BellmanFordResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'shortest-path'"
                  },
                  {
                    "name": "algorithm",
                    "type": "'bellman-ford'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "source",
                    "type": "string"
                  },
                  {
                    "name": "target",
                    "type": "string | null"
                  },
                  {
                    "name": "distances",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "predecessors",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "path",
                    "type": "readonly string[] | null"
                  },
                  {
                    "name": "distance",
                    "type": "number | null"
                  },
                  {
                    "name": "hasNegativeCycle",
                    "type": "boolean"
                  },
                  {
                    "name": "negativeCycle",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BellmanFordResult } from 'fastgraph/types';\n\nreturn { exported: typeof BellmanFordResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BellmanFordResult (json) bất biến."
            },
            {
              "id": "fastgraph-bipartitematchingoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "BipartiteMatchingOptions",
              "title": "BipartiteMatchingOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "BipartiteMatchingOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BipartiteMatchingOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "BipartiteMatchingOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BipartiteMatchingOptions",
                "fields": [
                  {
                    "name": "left",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "right",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "weighted",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "objective",
                    "type": "'max' | 'min' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BipartiteMatchingOptions } from 'fastgraph/types';\n\nreturn { exported: typeof BipartiteMatchingOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BipartiteMatchingOptions (json) bất biến."
            },
            {
              "id": "fastgraph-bipartitematchingresult",
              "groupId": "fastgraph-sdk-types",
              "name": "BipartiteMatchingResult",
              "title": "BipartiteMatchingResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "BipartiteMatchingResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BipartiteMatchingResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "BipartiteMatchingResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BipartiteMatchingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'bipartite-matching'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "size",
                    "type": "number"
                  },
                  {
                    "name": "pairs",
                    "type": "readonly (readonly [string, string])[]"
                  },
                  {
                    "name": "left",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "right",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "isPerfect",
                    "type": "boolean"
                  },
                  {
                    "name": "totalWeight",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BipartiteMatchingResult } from 'fastgraph/types';\n\nreturn { exported: typeof BipartiteMatchingResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BipartiteMatchingResult (json) bất biến."
            },
            {
              "id": "fastgraph-graphcoverresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphCoverResult",
              "title": "GraphCoverResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphCoverResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphCoverResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphCoverResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphCoverResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-cover'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "isBipartite",
                    "type": "boolean"
                  },
                  {
                    "name": "isDag",
                    "type": "boolean"
                  },
                  {
                    "name": "minimumVertexCover",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "maximumIndependentSet",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "maximumClique",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "cliqueNumber",
                    "type": "number"
                  },
                  {
                    "name": "hasEdgeCover",
                    "type": "boolean"
                  },
                  {
                    "name": "minimumEdgeCover",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "dagPathCover",
                    "type": "readonly (readonly string[])[] | null"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphCoverResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphCoverResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphCoverResult (json) bất biến."
            },
            {
              "id": "fastgraph-euleroptions",
              "groupId": "fastgraph-sdk-types",
              "name": "EulerOptions",
              "title": "EulerOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "EulerOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EulerOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "EulerOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EulerOptions",
                "fields": [
                  {
                    "name": "start",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EulerOptions } from 'fastgraph/types';\n\nreturn { exported: typeof EulerOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EulerOptions (json) bất biến."
            },
            {
              "id": "fastgraph-eulerresult",
              "groupId": "fastgraph-sdk-types",
              "name": "EulerResult",
              "title": "EulerResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "EulerResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EulerResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "EulerResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EulerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'euler-solution'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "type",
                    "type": "'circuit' | 'trail' | 'none'"
                  },
                  {
                    "name": "trail",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "edgeIds",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EulerResult } from 'fastgraph/types';\n\nreturn { exported: typeof EulerResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EulerResult (json) bất biến."
            },
            {
              "id": "fastgraph-gridtilingoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "GridTilingOptions",
              "title": "GridTilingOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GridTilingOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GridTilingOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "GridTilingOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GridTilingOptions",
                "fields": [
                  {
                    "name": "blocked",
                    "type": "readonly Point2D[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "maxSolutions",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GridTilingOptions } from 'fastgraph/types';\n\nreturn { exported: typeof GridTilingOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GridTilingOptions (json) bất biến."
            },
            {
              "id": "fastgraph-dominoplacement",
              "groupId": "fastgraph-sdk-types",
              "name": "DominoPlacement",
              "title": "DominoPlacement (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "DominoPlacement"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DominoPlacement } from 'fastgraph';",
                "parameters": [],
                "returnType": "DominoPlacement"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DominoPlacement",
                "fields": [],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DominoPlacement } from 'fastgraph/types';\n\nreturn { exported: typeof DominoPlacement, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DominoPlacement (json) bất biến."
            },
            {
              "id": "fastgraph-gridtilingresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GridTilingResult",
              "title": "GridTilingResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GridTilingResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GridTilingResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GridTilingResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GridTilingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'grid-tiling'"
                  },
                  {
                    "name": "rows",
                    "type": "number"
                  },
                  {
                    "name": "cols",
                    "type": "number"
                  },
                  {
                    "name": "solvable",
                    "type": "boolean"
                  },
                  {
                    "name": "tilings",
                    "type": "readonly (readonly DominoPlacement[])[]"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GridTilingResult } from 'fastgraph/types';\n\nreturn { exported: typeof GridTilingResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GridTilingResult (json) bất biến."
            },
            {
              "id": "fastgraph-hamiltonoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "HamiltonOptions",
              "title": "HamiltonOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "HamiltonOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HamiltonOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "HamiltonOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HamiltonOptions",
                "fields": [
                  {
                    "name": "cycle",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "start",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  },
                  {
                    "name": "maxSteps",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HamiltonOptions } from 'fastgraph/types';\n\nreturn { exported: typeof HamiltonOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HamiltonOptions (json) bất biến."
            },
            {
              "id": "fastgraph-hamiltonresult",
              "groupId": "fastgraph-sdk-types",
              "name": "HamiltonResult",
              "title": "HamiltonResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "HamiltonResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HamiltonResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "HamiltonResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HamiltonResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'hamilton-solution'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "type",
                    "type": "'cycle' | 'path' | 'none'"
                  },
                  {
                    "name": "path",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "closed",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HamiltonResult } from 'fastgraph/types';\n\nreturn { exported: typeof HamiltonResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HamiltonResult (json) bất biến."
            },
            {
              "id": "fastgraph-mstoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "MstOptions",
              "title": "MstOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "MstOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MstOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "MstOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MstOptions",
                "fields": [
                  {
                    "name": "algorithm",
                    "type": "'kruskal' | 'prim' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MstOptions } from 'fastgraph/types';\n\nreturn { exported: typeof MstOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MstOptions (json) bất biến."
            },
            {
              "id": "fastgraph-mstresult",
              "groupId": "fastgraph-sdk-types",
              "name": "MstResult",
              "title": "MstResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "MstResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MstResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "MstResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MstResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'mst-solution'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "algorithm",
                    "type": "'kruskal' | 'prim'"
                  },
                  {
                    "name": "totalWeight",
                    "type": "number"
                  },
                  {
                    "name": "edges",
                    "type": "readonly GraphEdge[]"
                  },
                  {
                    "name": "isSpanningTree",
                    "type": "boolean"
                  },
                  {
                    "name": "componentCount",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MstResult } from 'fastgraph/types';\n\nreturn { exported: typeof MstResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MstResult (json) bất biến."
            },
            {
              "id": "fastgraph-traversaloptions",
              "groupId": "fastgraph-sdk-types",
              "name": "TraversalOptions",
              "title": "TraversalOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TraversalOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TraversalOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "TraversalOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TraversalOptions",
                "fields": [
                  {
                    "name": "order",
                    "type": "'bfs' | 'dfs' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TraversalOptions } from 'fastgraph/types';\n\nreturn { exported: typeof TraversalOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TraversalOptions (json) bất biến."
            },
            {
              "id": "fastgraph-traversalresult",
              "groupId": "fastgraph-sdk-types",
              "name": "TraversalResult",
              "title": "TraversalResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TraversalResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TraversalResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "TraversalResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TraversalResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'traversal'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "order",
                    "type": "'bfs' | 'dfs'"
                  },
                  {
                    "name": "start",
                    "type": "string"
                  },
                  {
                    "name": "visited",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "parent",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "depth",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TraversalResult } from 'fastgraph/types';\n\nreturn { exported: typeof TraversalResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TraversalResult (json) bất biến."
            },
            {
              "id": "fastgraph-degreesequencecheckresult",
              "groupId": "fastgraph-sdk-types",
              "name": "DegreeSequenceCheckResult",
              "title": "DegreeSequenceCheckResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "DegreeSequenceCheckResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DegreeSequenceCheckResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "DegreeSequenceCheckResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DegreeSequenceCheckResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'degree-sequence-check'"
                  },
                  {
                    "name": "graphical",
                    "type": "boolean"
                  },
                  {
                    "name": "sequence",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "steps",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DegreeSequenceCheckResult } from 'fastgraph/types';\n\nreturn { exported: typeof DegreeSequenceCheckResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DegreeSequenceCheckResult (json) bất biến."
            },
            {
              "id": "fastgraph-landausequencecheckresult",
              "groupId": "fastgraph-sdk-types",
              "name": "LandauSequenceCheckResult",
              "title": "LandauSequenceCheckResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "LandauSequenceCheckResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LandauSequenceCheckResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "LandauSequenceCheckResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LandauSequenceCheckResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'landau-sequence-check'"
                  },
                  {
                    "name": "valid",
                    "type": "boolean"
                  },
                  {
                    "name": "sortedScores",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "prefixSums",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "requiredBounds",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "failingIndex",
                    "type": "number | null"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LandauSequenceCheckResult } from 'fastgraph/types';\n\nreturn { exported: typeof LandauSequenceCheckResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LandauSequenceCheckResult (json) bất biến."
            },
            {
              "id": "fastgraph-graphverificationexpected",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphVerificationExpected",
              "title": "GraphVerificationExpected (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphVerificationExpected"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphVerificationExpected } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphVerificationExpected"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphVerificationExpected",
                "fields": [
                  {
                    "name": "directed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "connected",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "tree",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "bipartite",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "eulerian",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "vertexCount",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "edgeCount",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphVerificationExpected } from 'fastgraph/types';\n\nreturn { exported: typeof GraphVerificationExpected, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphVerificationExpected (json) bất biến."
            },
            {
              "id": "fastgraph-graphverificationresult",
              "groupId": "fastgraph-sdk-types",
              "name": "GraphVerificationResult",
              "title": "GraphVerificationResult (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "GraphVerificationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GraphVerificationResult } from 'fastgraph';",
                "parameters": [],
                "returnType": "GraphVerificationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphVerificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'graph-verification'"
                  },
                  {
                    "name": "graphId",
                    "type": "Identifier"
                  },
                  {
                    "name": "valid",
                    "type": "boolean"
                  },
                  {
                    "name": "errors",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "summary",
                    "type": "{"
                  },
                  {
                    "name": "vertices",
                    "type": "number"
                  },
                  {
                    "name": "edges",
                    "type": "number"
                  },
                  {
                    "name": "directed",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GraphVerificationResult } from 'fastgraph/types';\n\nreturn { exported: typeof GraphVerificationResult, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GraphVerificationResult (json) bất biến."
            },
            {
              "id": "fastgraph-rendertableoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "RenderTableOptions",
              "title": "RenderTableOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "RenderTableOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderTableOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "RenderTableOptions"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "RenderTableOptions",
                "fields": [
                  {
                    "name": "format",
                    "type": "'markdown' | 'ascii' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { RenderTableOptions } from 'fastgraph/types';\n\nreturn { exported: typeof RenderTableOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgraph-rendermatrixoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "RenderMatrixOptions",
              "title": "RenderMatrixOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "RenderMatrixOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderMatrixOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "RenderMatrixOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RenderMatrixOptions",
                "fields": [
                  {
                    "name": "rowLabels",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "colLabels",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "precision",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "brackets",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderMatrixOptions } from 'fastgraph/types';\n\nreturn { exported: typeof RenderMatrixOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderMatrixOptions (json) bất biến."
            },
            {
              "id": "fastgraph-rendertraceoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "RenderTraceOptions",
              "title": "RenderTraceOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "RenderTraceOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderTraceOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "RenderTraceOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RenderTraceOptions",
                "fields": [
                  {
                    "name": "columns",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "format",
                    "type": "'markdown' | 'ascii' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderTraceOptions } from 'fastgraph/types';\n\nreturn { exported: typeof RenderTraceOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderTraceOptions (json) bất biến."
            },
            {
              "id": "fastgraph-renderproofboxoptions",
              "groupId": "fastgraph-sdk-types",
              "name": "RenderProofBoxOptions",
              "title": "RenderProofBoxOptions (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "RenderProofBoxOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderProofBoxOptions } from 'fastgraph';",
                "parameters": [],
                "returnType": "RenderProofBoxOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RenderProofBoxOptions",
                "fields": [
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "style",
                    "type": "'unicode' | 'ascii' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderProofBoxOptions } from 'fastgraph/types';\n\nreturn { exported: typeof RenderProofBoxOptions, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderProofBoxOptions (json) bất biến."
            },
            {
              "id": "fastgraph-truefalseiteminput",
              "groupId": "fastgraph-sdk-types",
              "name": "TrueFalseItemInput",
              "title": "TrueFalseItemInput (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TrueFalseItemInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrueFalseItemInput } from 'fastgraph';",
                "parameters": [],
                "returnType": "TrueFalseItemInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TrueFalseItemInput",
                "fields": [
                  {
                    "name": "id",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "statement",
                    "type": "string"
                  },
                  {
                    "name": "answer",
                    "type": "boolean"
                  },
                  {
                    "name": "explanation",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TrueFalseItemInput } from 'fastgraph/types';\n\nreturn { exported: typeof TrueFalseItemInput, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TrueFalseItemInput (json) bất biến."
            },
            {
              "id": "fastgraph-truefalseitem",
              "groupId": "fastgraph-sdk-types",
              "name": "TrueFalseItem",
              "title": "TrueFalseItem (fastgraph)",
              "kind": "type",
              "subpath": "fastgraph",
              "exportSubpaths": [
                "fastgraph",
                "fastgraph/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "type",
                "targetObject": "TrueFalseItem"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastgraph\".",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                },
                {
                  "name": "fastgraph/types",
                  "purpose": "Subpath export fastgraph/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TrueFalseItem } from 'fastgraph';",
                "parameters": [],
                "returnType": "TrueFalseItem"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TrueFalseItem",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "statement",
                    "type": "string"
                  },
                  {
                    "name": "answer",
                    "type": "boolean"
                  },
                  {
                    "name": "explanation",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgraph' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TrueFalseItem } from 'fastgraph/types';\n\nreturn { exported: typeof TrueFalseItem, from: 'fastgraph/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TrueFalseItem (json) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastgraph-internal",
      "scope": "internal",
      "pillarKind": "internal",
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
              "id": "fastgraph-internal-scene-viewport-ts",
              "groupId": "fastgraph-internal-modules",
              "name": "internal/scene-viewport.ts",
              "title": "Module nội bộ scene-viewport.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-viewport.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastgraph.",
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
