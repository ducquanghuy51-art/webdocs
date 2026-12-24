import type { JsLibrary } from '../../types/atlas';

export const fastgraphLibrary: JsLibrary = {
  "id": "fastgraph",
  "name": "FastGraph",
  "packageName": "fastgraph",
  "version": "2.0.0",
  "description": "Lý thuyết đồ thị số học chính xác, hình học rời rạc, sinh đề thi THPT 2025+ và driver SVG/Canvas.",
  "stats": {
    "computeCount": 45,
    "sceneBuilderCount": 3,
    "typeCount": 131,
    "internalCount": 11,
    "visualExampleCount": 6,
    "handwrittenMweCount": 10,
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "create",
                "targetObject": "Graph"
              },
              "summary": "Tạo đồ thị có trọng số và xem hình.",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createGraph(id: Identifier, spec: GraphSpec, ctx?: ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>): GraphEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "spec",
                    "type": "GraphSpec",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "ctx",
                    "type": "ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>",
                    "required": false,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"graph\""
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
                    "directed",
                    "weighted",
                    "vertices",
                    "edges",
                    "adjacency",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph } from 'fastgraph';\nconst bridge = createGraph('BridgeNet', { vertices: ['S', 'A', 'B', 'T'], edges: ['S--A/3', 'A--B/2', 'B--T/4', 'S--B/6'] });\nreturn bridge;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphEntity."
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
              "importSource": "package",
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
                "signature": "createGraphFromPoints(id: Identifier, points: readonly (Point2D | PointInput)[], options?: PointsGraphOptions, ctx?: ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>): GraphEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "points",
                    "type": "readonly (Point2D | PointInput)[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "PointsGraphOptions",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "ctx",
                    "type": "ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>",
                    "required": false,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"graph\""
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
                    "directed",
                    "weighted",
                    "vertices",
                    "edges",
                    "adjacency",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraphFromPoints } from 'fastgraph';\n\nconst pts = [\n  { id: 'P1', x: 0, y: 0 },\n  { id: 'P2', x: 3, y: 0 },\n  { id: 'P3', x: 3, y: 4 },\n  { id: 'P4', x: 0, y: 4 },\n];\nconst g = createGraphFromPoints('RectKnn', pts, { connect: 'knn', k: 2, metric: 'euclidean' });\nreturn { id: g.id, vertexCount: g.vertexCount, edgeCount: g.edgeCount };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphEntity."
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
              "importSource": "package",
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
                "signature": "createGraphFromPrufer(id: Identifier, code: readonly number[], options?: PruferOptions, ctx?: ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>): GraphEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "code",
                    "type": "readonly number[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "PruferOptions",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "ctx",
                    "type": "ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>",
                    "required": false,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"graph\""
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
                    "directed",
                    "weighted",
                    "vertices",
                    "edges",
                    "adjacency",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraphFromPrufer } from 'fastgraph';\n\nconst tree = createGraphFromPrufer('PruferTree6', [1, 1, 2, 4]);\nreturn { id: tree.id, vertexCount: tree.vertexCount, edgeCount: tree.edgeCount, vertices: tree.vertices.map((v) => v.id) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphEntity."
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
              "importSource": "package",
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
                "signature": "toPruferCode(graph: GraphEntity): PruferCodeResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PruferCodeResult"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "PruferCodeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"prufer-code\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "code",
                    "labels"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, toPruferCode } from 'fastgraph';\n\nconst tree = createGraph('TreeToPrufer', {\n  vertices: ['1', '2', '3', '4', '5', '6'],\n  edges: ['1--2', '1--3', '2--4', '2--5', '4--6'],\n});\nconst res = toPruferCode(tree);\nreturn { code: res.code, length: res.code.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PruferCodeResult."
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
              "importSource": "package",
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
                "signature": "transformGraph(id: Identifier, graph: GraphEntity, op: GraphTransformOp, options?: GraphTransformOptions, ctx?: ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>): GraphEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "op",
                    "type": "GraphTransformOp",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "GraphTransformOptions",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "ctx",
                    "type": "ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>",
                    "required": false,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"graph\""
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
                    "directed",
                    "weighted",
                    "vertices",
                    "edges",
                    "adjacency",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, transformGraph } from 'fastgraph';\n\nconst c4 = createGraph('Cycle4', {\n  vertices: ['U1', 'U2', 'U3', 'U4'],\n  edges: ['U1--U2', 'U2--U3', 'U3--U4', 'U4--U1'],\n});\nconst comp = transformGraph('Cycle4Comp', c4, 'complement');\nreturn { originalEdges: c4.edgeCount, complementEdges: comp.edgeCount, id: comp.id };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphEntity."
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
              "importSource": "package",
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
                "signature": "new LinkCutTree(vertices?: readonly string[], values?: Readonly<Record<string, number>>)",
                "parameters": [
                  {
                    "name": "vertices",
                    "type": "readonly string[]",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "values",
                    "type": "Readonly<Record<string, number>>",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "LinkCutTree"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LinkCutTree",
                "fields": [
                  {
                    "name": "addVertex",
                    "type": "(id: string, value?: number | undefined) => void"
                  },
                  {
                    "name": "makeRoot",
                    "type": "(id: string) => void"
                  },
                  {
                    "name": "findRoot",
                    "type": "(id: string) => string"
                  },
                  {
                    "name": "connected",
                    "type": "(u: string, v: string) => boolean"
                  },
                  {
                    "name": "link",
                    "type": "(u: string, v: string) => boolean"
                  },
                  {
                    "name": "cut",
                    "type": "(u: string, v: string) => boolean"
                  },
                  {
                    "name": "setValue",
                    "type": "(id: string, value: number) => void"
                  },
                  {
                    "name": "pathSum",
                    "type": "(u: string, v: string) => number | null"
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
              "exampleCode": "import { LinkCutTree } from 'fastgraph';\n\nconst lct = new LinkCutTree(['v1', 'v2', 'v3', 'v4'], { v1: 10, v2: 20, v3: 30, v4: 40 });\nlct.link('v1', 'v2');\nlct.link('v2', 'v3');\nlct.link('v3', 'v4');\nconst sumBefore = lct.pathSum('v1', 'v4');\nlct.cut('v2', 'v3');\nreturn { sumBefore, connectedAfterCut: lct.connected('v1', 'v4') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LinkCutTree."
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
              "importSource": "package",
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
                "signature": "readProp(obj: unknown, key: string, defaultValue?: T): T",
                "parameters": [
                  {
                    "name": "obj",
                    "type": "unknown",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "key",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "defaultValue",
                    "type": "T",
                    "required": false,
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
              "exampleCode": "import { createGraph, readProp } from 'fastgraph';\n\nconst k3 = createGraph('TriangleK3', {\n  vertices: ['X', 'Y', 'Z'],\n  edges: ['X--Y', 'Y--Z', 'Z--X'],\n});\nconst id = readProp(k3, 'id');\nconst weighted = readProp(k3, 'weighted');\nreturn { id, weighted, vertices: readProp(k3, 'vertices').length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "package",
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
                "signature": "getValue(target: unknown, path: string, defaultValue?: T): T | undefined",
                "parameters": [
                  {
                    "name": "target",
                    "type": "unknown",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "path",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "defaultValue",
                    "type": "T",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "T | undefined"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "T | undefined",
                "fields": [],
                "runtime": {
                  "types": [
                    "any",
                    "undefined"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { getValue } from 'fastgraph';\n\nconst payload = { graph: { metrics: { diameter: 3, girth: 4 } } };\nconst diameter = getValue(payload, 'graph.metrics.diameter', 0);\nconst missing = getValue(payload, 'graph.metrics.radius', -1);\nreturn { diameter, missing };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T | undefined."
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
              "importSource": "package",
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
                "signature": "verifyResultGraph(graph: GraphEntity, expected?: GraphVerificationExpected): GraphVerificationResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "expected",
                    "type": "GraphVerificationExpected",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GraphVerificationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphVerificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-verification\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "{ readonly vertices: number; readonly edges: number; readonly directed: boolean; }"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "valid",
                    "errors",
                    "summary"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, verifyResultGraph } from 'fastgraph';\n\nconst tree = createGraph('VerifyTree', {\n  vertices: ['N1', 'N2', 'N3', 'N4'],\n  edges: ['N1--N2', 'N2--N3', 'N3--N4'],\n});\nconst check = verifyResultGraph(tree, { directed: false, connected: true, tree: true, vertexCount: 4, edgeCount: 3 });\nreturn { passed: check.passed, mismatches: check.mismatches };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphVerificationResult."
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
              "importSource": "package",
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
                "signature": "traverseGraph(graph: GraphEntity, start: string, options?: TraversalOptions): TraversalResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "start",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "TraversalOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "TraversalResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TraversalResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"traversal\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "order",
                    "type": "\"bfs\" | \"dfs\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "order",
                    "start",
                    "visited",
                    "parent",
                    "depth"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, traverseGraph } from 'fastgraph';\n\nconst g = createGraph('BfsTree', {\n  vertices: ['R', 'A', 'B', 'C', 'D'],\n  edges: ['R--A', 'R--B', 'A--C', 'B--D'],\n});\nconst res = traverseGraph(g, 'R', { order: 'bfs' });\nreturn { order: res.order, visited: res.visited, depthD: res.depth.D };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TraversalResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "compute",
                "targetObject": "dijkstra"
              },
              "summary": "Đường đi ngắn nhất trên mạng đường.",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "dijkstra(graph: GraphEntity, source: string, targetOrOptions?: string | DijkstraOptions): DijkstraResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "source",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "targetOrOptions",
                    "type": "string | DijkstraOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "DijkstraResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DijkstraResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"shortest-path\""
                  },
                  {
                    "name": "algorithm",
                    "type": "\"dijkstra\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "algorithm",
                    "graphId",
                    "source",
                    "target",
                    "distances",
                    "predecessors",
                    "path",
                    "distance"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, dijkstra } from 'fastgraph';\nconst road = createGraph('CityRoutes', { vertices: ['Start', 'Mid1', 'Mid2', 'Goal'], edges: ['Start--Mid1/2', 'Mid1--Goal/5', 'Start--Mid2/4', 'Mid2--Goal/1', 'Mid1--Mid2/1'] });\nreturn dijkstra(road, 'Start', 'Goal');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DijkstraResult."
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
              "importSource": "package",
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
                "signature": "bellmanFord(graph: GraphEntity, source: string, options?: BellmanFordOptions): BellmanFordResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "source",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "BellmanFordOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "BellmanFordResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BellmanFordResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"shortest-path\""
                  },
                  {
                    "name": "algorithm",
                    "type": "\"bellman-ford\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "algorithm",
                    "graphId",
                    "source",
                    "target",
                    "distances",
                    "predecessors",
                    "path",
                    "distance",
                    "hasNegativeCycle",
                    "negativeCycle"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, bellmanFord } from 'fastgraph';\n\nconst g = createGraph('NegWeightNet', {\n  directed: true,\n  vertices: ['S', 'A', 'B', 'T'],\n  edges: ['S->A/5', 'S->B/2', 'A->T/1', 'B->A/-4', 'B->T/6'],\n});\nconst res = bellmanFord(g, 'S', { target: 'T' });\nreturn {\n  distance: res.distance,\n  path: res.path,\n  hasNegativeCycle: res.hasNegativeCycle,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả BellmanFordResult."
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
              "importSource": "package",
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
                "signature": "floydWarshall(graph: GraphEntity): FloydWarshallResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "FloydWarshallResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FloydWarshallResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"all-pairs-shortest-path\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "vertices",
                    "matrix",
                    "next",
                    "hasNegativeCycle"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, floydWarshall } from 'fastgraph';\n\nconst net = createGraph('AllPairsNet', {\n  directed: true,\n  vertices: ['P', 'Q', 'R'],\n  edges: ['P->Q/3', 'Q->R/2', 'P->R/7', 'R->P/1'],\n});\nconst fw = floydWarshall(net);\nreturn { vertices: fw.vertices, hasNegativeCycle: fw.hasNegativeCycle, distPR: fw.matrix[0][2] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FloydWarshallResult."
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
              "importSource": "package",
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
                "signature": "solveMST(graph: GraphEntity, options?: MstOptions): MstResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "MstOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MstResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MstResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"mst-solution\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "algorithm",
                    "type": "\"kruskal\" | \"prim\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "algorithm",
                    "totalWeight",
                    "edges",
                    "isSpanningTree",
                    "componentCount"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, solveMST } from 'fastgraph';\n\nconst net = createGraph('FiberGrid', {\n  vertices: ['S1', 'S2', 'S3', 'S4'],\n  edges: ['S1--S2/4', 'S1--S3/1', 'S2--S3/2', 'S2--S4/5', 'S3--S4/3'],\n});\nconst mst = solveMST(net, { algorithm: 'kruskal' });\nreturn { totalWeight: mst.totalWeight, edgeCount: mst.edges.length, connected: mst.connected };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MstResult."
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
              "importSource": "package",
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
                "signature": "solveArborescence(graph: GraphEntity, root: string): ArborescenceResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "root",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ArborescenceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ArborescenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"arborescence-solution\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "root",
                    "exists",
                    "totalWeight",
                    "edges"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, solveArborescence } from 'fastgraph';\n\nconst g = createGraph('ArbNet', {\n  directed: true,\n  vertices: ['R', 'A', 'B', 'C'],\n  edges: ['R->A/4', 'R->B/7', 'A->B/2', 'B->C/3', 'A->C/8'],\n});\nconst res = solveArborescence(g, 'R');\nreturn {\n  exists: res.exists,\n  totalWeight: res.totalWeight,\n  edgeCount: res.edges.length,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ArborescenceResult."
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
              "importSource": "package",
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
                "signature": "computeMaxFlow(graph: GraphEntity, source: string, sink: string, options?: MaxFlowOptions): MaxFlowResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "source",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "sink",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "MaxFlowOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MaxFlowResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MaxFlowResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"max-flow\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "{ readonly sourceSide: readonly string[]; readonly sinkSide: readonly string[]; readonly cutEdges: readonly { readonly from: string; readonly to: string; readonly capacity: number; }[]; }"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "source",
                    "sink",
                    "maxFlow",
                    "feasible",
                    "totalCost",
                    "flows",
                    "residualGraph",
                    "minCut"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, computeMaxFlow } from 'fastgraph';\n\nconst net = createGraph('FlowNet', {\n  directed: true,\n  vertices: ['Src', 'U', 'V', 'Snk'],\n  edges: ['Src->U/10', 'Src->V/5', 'U->V/4', 'U->Snk/8', 'V->Snk/10'],\n});\nconst flow = computeMaxFlow(net, 'Src', 'Snk');\nreturn { maxFlow: flow.maxFlow, minCutEdges: flow.minCut.cutEdges.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MaxFlowResult."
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
              "importSource": "package",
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
                "signature": "solveEuler(graph: GraphEntity, options?: EulerOptions): EulerResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "EulerOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "EulerResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EulerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"euler-solution\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "type",
                    "type": "\"circuit\" | \"trail\" | \"none\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "exists",
                    "type",
                    "trail",
                    "edgeIds",
                    "reason"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, solveEuler } from 'fastgraph';\n\nconst house = createGraph('EulerTriangleChain', {\n  vertices: ['E1', 'E2', 'E3', 'E4'],\n  edges: ['E1--E2', 'E2--E3', 'E3--E1', 'E3--E4'],\n});\nconst res = solveEuler(house, { start: 'E3' });\nreturn { hasCircuit: res.hasCircuit, hasTrail: res.hasTrail, trailLength: res.trail.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EulerResult."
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
              "importSource": "/serialization",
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
                "signature": "explainEuler(graph: GraphEntity): string",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { explainEuler } from 'fastgraph/serialization';\n\nconst g = createGraph('EulerCheck', {\n  vertices: ['V1', 'V2', 'V3', 'V4'],\n  edges: ['V1--V2', 'V2--V3', 'V3--V4', 'V4--V1'],\n});\nconst explanation = explainEuler(g);\nreturn { length: explanation.length, explanation };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "package",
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
                "signature": "solveHamilton(graph: GraphEntity, options?: HamiltonOptions): HamiltonResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "HamiltonOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "HamiltonResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HamiltonResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"hamilton-solution\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "type",
                    "type": "\"none\" | \"cycle\" | \"path\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "exists",
                    "type",
                    "path",
                    "closed"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, solveHamilton } from 'fastgraph';\n\nconst k4 = createGraph('HamK4', {\n  vertices: ['H1', 'H2', 'H3', 'H4'],\n  edges: ['H1--H2', 'H2--H3', 'H3--H4', 'H4--H1', 'H1--H3', 'H2--H4'],\n});\nconst res = solveHamilton(k4, { cycle: true, start: 'H1' });\nreturn { found: res.found, isCycle: res.isCycle, path: res.path };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HamiltonResult."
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
              "importSource": "package",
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
                "signature": "colorGraph(graph: GraphEntity, options?: GraphColoringOptions): GraphColoringResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "GraphColoringOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GraphColoringResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphColoringResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-coloring\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "algorithm",
                    "type": "\"dsatur\" | \"welsh-powell\" | \"greedy\" | \"exact\""
                  },
                  {
                    "name": "target",
                    "type": "\"vertices\" | \"edges\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "algorithm",
                    "target",
                    "chromaticNumber",
                    "chromaticIndex",
                    "colors",
                    "colorClasses",
                    "valid"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, colorGraph } from 'fastgraph';\n\nconst g = createGraph('Wheel4', {\n  vertices: ['H', 'R1', 'R2', 'R3', 'R4'],\n  edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'],\n});\nconst res = colorGraph(g, { algorithm: 'dsatur' });\nreturn { chromaticNumber: res.chromaticNumber, colors: res.colors };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphColoringResult.",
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
                  "code": "import { createGraph, colorGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { renderSvg } from 'fastgraph/svg';\nconst wheel = createGraph('Wheel4', { vertices: ['H', 'R1', 'R2', 'R3', 'R4'], edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'] });\nconst coloring = colorGraph(wheel);\nconst place = { H: [0, 0], R1: [1, 0], R2: [0, 1], R3: [-1, 0], R4: [0, -1] };\nconst palette = ['#fca5a5', '#93c5fd', '#86efac', '#fde047'];\nconst builder = createSceneBuilder({ width: 400, height: 400, showAxes: false }).setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of wheel.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to] });\nfor (const v of wheel.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 14, fill: palette[coloring.colors[v]] });\nreturn { svg: renderSvg(builder.build()), coloring };",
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
              "importSource": "package",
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
                "signature": "solveBipartiteMatching(graph: GraphEntity, options?: BipartiteMatchingOptions): BipartiteMatchingResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "BipartiteMatchingOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "BipartiteMatchingResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BipartiteMatchingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"bipartite-matching\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "size",
                    "pairs",
                    "left",
                    "right",
                    "isPerfect",
                    "totalWeight"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, solveBipartiteMatching } from 'fastgraph';\n\nconst bg = createGraph('JobMatch', {\n  vertices: ['L1', 'L2', 'L3', 'R1', 'R2', 'R3'],\n  edges: ['L1--R1', 'L1--R2', 'L2--R2', 'L3--R1', 'L3--R3'],\n});\nconst res = solveBipartiteMatching(bg, { left: ['L1', 'L2', 'L3'], right: ['R1', 'R2', 'R3'] });\nreturn { size: res.size, perfect: res.perfect, matching: res.matching };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả BipartiteMatchingResult."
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
              "importSource": "package",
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
                "signature": "solveGeneralMatching(graph: GraphEntity): GeneralMatchingResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "GeneralMatchingResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GeneralMatchingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"general-matching\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "size",
                    "pairs",
                    "isPerfect"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, solveGeneralMatching } from 'fastgraph';\n\nconst g = createGraph('BlossomNet', {\n  vertices: ['A', 'B', 'C', 'D', 'E', 'F'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--E', 'E--A', 'C--F'],\n});\nconst res = solveGeneralMatching(g);\nreturn {\n  size: res.size,\n  isPerfect: res.isPerfect,\n  pairs: res.pairs,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GeneralMatchingResult."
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
              "importSource": "package",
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
                "signature": "solveGraphCover(graph: GraphEntity): GraphCoverResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "GraphCoverResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphCoverResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-cover\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "isBipartite",
                    "isDag",
                    "minimumVertexCover",
                    "maximumIndependentSet",
                    "maximumClique",
                    "cliqueNumber",
                    "hasEdgeCover",
                    "minimumEdgeCover",
                    "dagPathCover"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, solveGraphCover } from 'fastgraph';\n\nconst g = createGraph('CoverNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--D', 'A--C'],\n});\nconst res = solveGraphCover(g);\nreturn {\n  vertexCoverSize: res.minimumVertexCover.length,\n  maxIndepSetSize: res.maximumIndependentSet.length,\n  cliqueNumber: res.cliqueNumber,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphCoverResult."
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
              "importSource": "package",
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
                "signature": "checkGraphIsomorphism(graphA: GraphEntity, graphB: GraphEntity, options?: GraphIsomorphismOptions): GraphIsomorphismResult",
                "parameters": [
                  {
                    "name": "graphA",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "graphB",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "GraphIsomorphismOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GraphIsomorphismResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GraphIsomorphismResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-isomorphism\""
                  },
                  {
                    "name": "graphAId",
                    "type": "string"
                  },
                  {
                    "name": "graphBId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphAId",
                    "graphBId",
                    "isomorphic",
                    "mapping",
                    "automorphismCount",
                    "isVertexTransitive"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, checkGraphIsomorphism } from 'fastgraph';\n\nconst g1 = createGraph('Iso1', { vertices: ['1', '2', '3', '4'], edges: ['1--2', '2--3', '3--4', '4--1'] });\nconst g2 = createGraph('Iso2', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--C', 'C--B', 'B--D', 'D--A'] });\nconst res = checkGraphIsomorphism(g1, g2, { countAutomorphisms: true });\nreturn {\n  isomorphic: res.isomorphic,\n  automorphismCount: res.automorphismCount,\n  isVertexTransitive: res.isVertexTransitive,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphIsomorphismResult."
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
              "importSource": "package",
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
                "signature": "checkDegreeSequence(sequence: readonly number[]): DegreeSequenceCheckResult",
                "parameters": [
                  {
                    "name": "sequence",
                    "type": "readonly number[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "DegreeSequenceCheckResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DegreeSequenceCheckResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"degree-sequence-check\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphical",
                    "sequence",
                    "steps",
                    "reason"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { checkDegreeSequence } from 'fastgraph';\n\nconst res = checkDegreeSequence([3, 2, 2, 1]);\nreturn { graphical: res.graphical, sum: res.sum, steps: res.steps.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DegreeSequenceCheckResult."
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
              "importSource": "package",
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
                "signature": "checkLandauSequence(scores: readonly number[]): LandauSequenceCheckResult",
                "parameters": [
                  {
                    "name": "scores",
                    "type": "readonly number[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "LandauSequenceCheckResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LandauSequenceCheckResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"landau-sequence-check\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "valid",
                    "sortedScores",
                    "prefixSums",
                    "requiredBounds",
                    "failingIndex",
                    "reason"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { checkLandauSequence } from 'fastgraph';\n\nconst res = checkLandauSequence([2, 2, 1, 1]);\nreturn { valid: res.valid, sum: res.sum, expectedSum: res.expectedSum };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LandauSequenceCheckResult."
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
              "importSource": "package",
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
                "signature": "computeGraphAlgebra(graph: GraphEntity, options?: GraphAlgebraOptions): GraphAlgebraResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "GraphAlgebraOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GraphAlgebraResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphAlgebraResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-algebra\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "vertices",
                    "edgeIds",
                    "adjacencyMatrix",
                    "degreeMatrix",
                    "laplacianMatrix",
                    "incidenceMatrix",
                    "walkLength",
                    "walkMatrix",
                    "chromaticPolynomialCoefficients",
                    "chromaticPolynomialExpression",
                    "adjacencySpectrum",
                    "laplacianSpectrum",
                    "algebraicConnectivity",
                    "spectralGap",
                    "cheegerConstant",
                    "triangleCount",
                    "spanningTreeCount"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, computeGraphAlgebra } from 'fastgraph';\n\nconst g = createGraph('AlgebraTree', {\n  vertices: ['A1', 'A2', 'A3', 'A4'],\n  edges: ['A1--A2', 'A2--A3', 'A3--A4', 'A1--A3'],\n});\nconst alg = computeGraphAlgebra(g);\nreturn { spanningTreeCount: Number(alg.spanningTreeCount), triangleCount: alg.triangleCount, laplacianRows: alg.laplacianMatrix.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphAlgebraResult."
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
              "importSource": "package",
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
                "signature": "analyzeGraph(graph: GraphEntity): GraphAnalysisResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "GraphAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "vertexCount",
                    "edgeCount",
                    "directed",
                    "weighted",
                    "degrees",
                    "inDegrees",
                    "outDegrees",
                    "degreeSequence",
                    "minDegree",
                    "maxDegree",
                    "averageDegree",
                    "density",
                    "components",
                    "componentCount",
                    "isConnected",
                    "isTree",
                    "isForest",
                    "isBipartite",
                    "bipartition",
                    "hasCycle",
                    "girth",
                    "diameter",
                    "radius",
                    "isSimple",
                    "selfLoopCount",
                    "selfLoopVertices",
                    "parallelEdgeCount",
                    "evenDegreeVertices",
                    "oddDegreeVertices",
                    "isolatedVertices",
                    "leafVertices",
                    "bridges",
                    "isPlanar",
                    "faceCount",
                    "isDag",
                    "isRegular",
                    "regularityDegree"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, analyzeGraph } from 'fastgraph';\n\nconst g = createGraph('PetersenSample', {\n  vertices: ['V1', 'V2', 'V3', 'V4', 'V5', 'V6'],\n  edges: ['V1--V2', 'V2--V3', 'V3--V1', 'V4--V5', 'V5--V6', 'V6--V4', 'V1--V4'],\n});\nconst res = analyzeGraph(g);\nreturn { connected: res.connected, components: res.components.length, isBipartite: res.bipartite, isTree: res.tree, isEulerian: res.eulerian };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphAnalysisResult."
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
              "importSource": "package",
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
                "signature": "analyzeConnectivity(graph: GraphEntity, options?: ConnectivityAnalysisOptions): ConnectivityAnalysisResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ConnectivityAnalysisOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ConnectivityAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ConnectivityAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"connectivity-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "readonly { readonly vertices: readonly string[]; readonly edges: readonly GraphEdge[]; }[]"
                  },
                  {
                    "name": "twoEdgeConnectedComponents",
                    "type": "readonly (readonly string[])[]"
                  },
                  {
                    "name": "bridgeTree",
                    "type": "{ readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; readonly bridgeEdgeId: string; }[]; }"
                  },
                  {
                    "name": "stronglyConnectedComponents",
                    "type": "readonly (readonly string[])[]"
                  },
                  {
                    "name": "isStronglyConnected",
                    "type": "boolean"
                  },
                  {
                    "name": "condensationDag",
                    "type": "{ readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; }[]; }"
                  },
                  {
                    "name": "dfsRoot",
                    "type": "string | null"
                  },
                  {
                    "name": "dfsOrder",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "dfsParent",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "tin",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "articulationPoints",
                    "bridges",
                    "biconnectedComponents",
                    "twoEdgeConnectedComponents",
                    "bridgeTree",
                    "stronglyConnectedComponents",
                    "isStronglyConnected",
                    "condensationDag",
                    "dfsRoot",
                    "dfsOrder",
                    "dfsParent",
                    "tin",
                    "tout",
                    "edgeClassification"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, analyzeConnectivity } from 'fastgraph';\n\nconst g = createGraph('ConnNet', {\n  vertices: ['A', 'B', 'C', 'D', 'E'],\n  edges: ['A--B', 'B--C', 'C--A', 'C--D', 'D--E'],\n});\nconst res = analyzeConnectivity(g);\nreturn {\n  articulationPoints: res.articulationPoints,\n  bridgeCount: res.bridges.length,\n  biconnectedCount: res.biconnectedComponents.length,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ConnectivityAnalysisResult."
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
              "importSource": "package",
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
                "signature": "analyzeDag(graph: GraphEntity): DagAnalysisResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "DagAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DagAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"dag-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "isDag",
                    "topologicalOrder",
                    "longestPathLength",
                    "longestPath",
                    "sources",
                    "sinks"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, analyzeDag } from 'fastgraph';\n\nconst g = createGraph('CourseDag', {\n  directed: true,\n  vertices: ['T1', 'T2', 'T3', 'T4'],\n  edges: ['T1->T2/3', 'T1->T3/2', 'T2->T4/4', 'T3->T4/1'],\n});\nconst res = analyzeDag(g);\nreturn {\n  isDag: res.isDag,\n  topologicalOrder: res.topologicalOrder,\n  longestPathLength: res.longestPathLength,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DagAnalysisResult."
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
              "importSource": "package",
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
                "signature": "analyzeTree(graph: GraphEntity, options?: TreeAnalysisOptions): TreeAnalysisResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "TreeAnalysisOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "TreeAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TreeAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"tree-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "isTree",
                    "root",
                    "height",
                    "diameter",
                    "diameterPath",
                    "centers",
                    "centroids",
                    "maxBranchingFactor",
                    "isBinaryTree",
                    "isFullBinaryTree",
                    "arityChecked",
                    "fitsArity",
                    "parent",
                    "children",
                    "depth",
                    "subtreeSize",
                    "tin",
                    "tout",
                    "eulerTour",
                    "leaves",
                    "preorder",
                    "postorder",
                    "levelOrder",
                    "lcaResults"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, analyzeTree } from 'fastgraph';\n\nconst g = createGraph('TreeStats', {\n  vertices: ['R', 'L1', 'L2', 'C1', 'C2'],\n  edges: ['R--L1', 'R--L2', 'L1--C1', 'L1--C2'],\n});\nconst res = analyzeTree(g, { root: 'R', arity: 2, lcaQueries: [['C1', 'C2'], ['C1', 'L2']] });\nreturn {\n  isTree: res.isTree,\n  height: res.height,\n  diameter: res.diameter,\n  centers: res.centers,\n  lcaResults: res.lcaResults,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TreeAnalysisResult."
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
              "importSource": "package",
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
                "signature": "analyzeTreeDecomposition(graph: GraphEntity, options?: TreeDecompositionOptions): TreeDecompositionResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "TreeDecompositionOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "TreeDecompositionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TreeDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"tree-decomposition-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "{ readonly heavyChild: Readonly<Record<string, string | null>>; readonly head: Readonly<Record<string, string>>; readonly pos: Readonly<Record<string, number>>; readonly order: readonly string[]; readonly pathIntervals: (u: string, v: string) => readonly (readonly [number, number])[]; } | null"
                  },
                  {
                    "name": "centroidTree",
                    "type": "{ readonly root: string | null; readonly parent: Readonly<Record<string, string | null>>; readonly children: Readonly<Record<string, readonly string[]>>; readonly depth: Readonly<Record<string, number>>; } | null"
                  },
                  {
                    "name": "virtualTree",
                    "type": "{ readonly root: string | null; readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; }[]; } | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "isTree",
                    "root",
                    "hld",
                    "centroidTree",
                    "virtualTree"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, analyzeTreeDecomposition } from 'fastgraph';\n\nconst g = createGraph('TreeDecomp', {\n  vertices: ['R', 'A', 'B', 'C', 'D'],\n  edges: ['R--A', 'R--B', 'A--C', 'A--D'],\n});\nconst res = analyzeTreeDecomposition(g, { root: 'R', virtualVertices: ['C', 'D', 'B'] });\nreturn {\n  isTree: res.isTree,\n  root: res.root,\n  hldIntervals: res.hld.pathIntervals.length,\n  hasCentroidTree: Boolean(res.centroidTree),\n  hasVirtualTree: Boolean(res.virtualTree),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TreeDecompositionResult."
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
              "importSource": "package",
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
                "signature": "analyzeGraphDecomposition(graph: GraphEntity, options?: GraphDecompositionOptions): GraphDecompositionResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "GraphDecompositionOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GraphDecompositionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-decomposition-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "blockCutTree",
                    "type": "{ readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; }[]; }"
                  },
                  {
                    "name": "dominatorTree",
                    "type": "{ readonly root: string | null; readonly idom: Readonly<Record<string, string | null>>; readonly treeEdges: readonly { readonly from: string; readonly to: string; }[]; }"
                  },
                  {
                    "name": "gomoryHuTree",
                    "type": "{ readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; readonly minCut: number; }[]; } | null"
                  },
                  {
                    "name": "treewidthDecomposition",
                    "type": "{ readonly treewidth: number; readonly bags: readonly { readonly id: string; readonly vertices: readonly string[]; }[]; readonly treeEdges: readonly (readonly [string, string])[]; } | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "blockCutTree",
                    "dominatorTree",
                    "gomoryHuTree",
                    "treewidthDecomposition"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, analyzeGraphDecomposition } from 'fastgraph';\n\nconst g = createGraph('DecompNet', {\n  vertices: ['S', 'U', 'V', 'T'],\n  edges: ['S--U/4', 'S--V/2', 'U--V/1', 'U--T/3', 'V--T/5'],\n});\nconst res = analyzeGraphDecomposition(g, { root: 'S', includeGomoryHu: true, includeTreewidth: true });\nreturn {\n  hasBlockCutTree: Boolean(res.blockCutTree),\n  hasDominatorTree: Boolean(res.dominatorTree),\n  hasGomoryHu: Boolean(res.gomoryHuTree),\n  hasTreewidth: Boolean(res.treewidthDecomposition),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphDecompositionResult."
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
              "importSource": "package",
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
                "signature": "analyzeGraphClass(graph: GraphEntity): GraphClassAnalysisResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "GraphClassAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphClassAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-class-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "isChordal",
                    "perfectEliminationOrder",
                    "isIntervalGraph",
                    "intervals",
                    "isPerfect"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, analyzeGraphClass } from 'fastgraph';\n\nconst g = createGraph('ChordalNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--D', 'D--A', 'A--C'],\n});\nconst res = analyzeGraphClass(g);\nreturn {\n  isChordal: res.isChordal,\n  isIntervalGraph: res.isIntervalGraph,\n  isPerfect: res.isPerfect,\n  peo: res.perfectEliminationOrder,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphClassAnalysisResult."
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
              "importSource": "package",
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
                "signature": "analyzeTournament(graph: GraphEntity): TournamentAnalysisResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "TournamentAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TournamentAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"tournament-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "vertexCount",
                    "isTournament",
                    "scores",
                    "sortedScores",
                    "landauValid",
                    "kings",
                    "condorcetWinner",
                    "isTransitive",
                    "threeCycleCount",
                    "hamiltonianPath"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, analyzeTournament } from 'fastgraph';\n\nconst t4 = createGraph('Tourney4', {\n  directed: true,\n  vertices: ['T1', 'T2', 'T3', 'T4'],\n  edges: ['T1->T2', 'T1->T3', 'T2->T3', 'T2->T4', 'T3->T4', 'T4->T1'],\n});\nconst res = analyzeTournament(t4);\nreturn { isTournament: res.isTournament, scores: res.scores, transitive: res.transitive, hamiltonianPath: res.hamiltonianPath };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TournamentAnalysisResult."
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
              "importSource": "package",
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
                "signature": "analyzeExtremal(graphOrN: GraphEntity | number, options?: ExtremalOptions): ExtremalAnalysisResult",
                "parameters": [
                  {
                    "name": "graphOrN",
                    "type": "GraphEntity | number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ExtremalOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ExtremalAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ExtremalAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"extremal-analysis\""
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
                    "type": "{ readonly s: number; readonly t: number; readonly exact: number | null; readonly lowerBound: number; readonly upperBound: number; readonly isRamseyWitness: boolean | null; } | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "vertices",
                    "forbiddenClique",
                    "turanEdges",
                    "partitionSizes",
                    "actualEdges",
                    "exceedsTuran",
                    "densityBound",
                    "ramseyResult"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeExtremal } from 'fastgraph';\n\nconst res = analyzeExtremal(7, { forbiddenClique: 3 });\nreturn { n: res.n, forbiddenClique: res.forbiddenClique, turanEdges: res.turanEdges };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ExtremalAnalysisResult."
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
              "importSource": "package",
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
                "signature": "analyzeGraphicMatroid(graph: GraphEntity, options?: GraphicMatroidOptions): GraphicMatroidResult",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "GraphicMatroidOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GraphicMatroidResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GraphicMatroidResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graphic-matroid\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "readonly { readonly chordEdgeId: string; readonly cycleEdgeIds: readonly string[]; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "graphId",
                    "rank",
                    "nullity",
                    "isIndependent",
                    "basisEdgeIds",
                    "fundamentalCycles"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGraph, analyzeGraphicMatroid } from 'fastgraph';\n\nconst g = createGraph('MatroidNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'B--C', 'C--A', 'C--D'],\n});\nconst res = analyzeGraphicMatroid(g);\nreturn {\n  rank: res.rank,\n  nullity: res.nullity,\n  basisSize: res.basisEdgeIds.length,\n  cycleCount: res.fundamentalCycles.length,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GraphicMatroidResult."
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
              "importSource": "package",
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
                "signature": "computeConvexHull(points: readonly (Point2D | PointInput)[], options?: ConvexHullOptions): ConvexHullResult",
                "parameters": [
                  {
                    "name": "points",
                    "type": "readonly (Point2D | PointInput)[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ConvexHullOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ConvexHullResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ConvexHullResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"convex-hull\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "hull",
                    "vertexCount",
                    "area",
                    "perimeter",
                    "interiorCount"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeConvexHull } from 'fastgraph';\n\nconst pts = [\n  { x: 0, y: 0 },\n  { x: 4, y: 0 },\n  { x: 2, y: 1 },\n  { x: 4, y: 4 },\n  { x: 0, y: 4 },\n  { x: 1, y: 2 },\n];\nconst hull = computeConvexHull(pts);\nreturn { hullCount: hull.hull.length, area: hull.area, perimeter: Number(hull.perimeter.toFixed(4)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ConvexHullResult."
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
              "importSource": "package",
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
                "signature": "analyzeLatticePolygon(vertices: readonly (Point2D | PointInput)[], options?: LatticePolygonOptions): LatticePolygonAnalysisResult",
                "parameters": [
                  {
                    "name": "vertices",
                    "type": "readonly (Point2D | PointInput)[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "LatticePolygonOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "LatticePolygonAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LatticePolygonAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lattice-polygon-analysis\""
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
                    "type": "\"ccw\" | \"cw\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "vertices",
                    "vertexCount",
                    "doubleArea",
                    "area",
                    "boundaryPoints",
                    "interiorPoints",
                    "perimeter",
                    "orientation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeLatticePolygon } from 'fastgraph';\n\nconst poly = analyzeLatticePolygon([\n  { x: 0, y: 0 },\n  { x: 4, y: 0 },\n  { x: 4, y: 3 },\n  { x: 0, y: 3 },\n]);\nreturn { area: poly.area, boundaryPoints: poly.boundaryPoints, interiorPoints: poly.interiorPoints };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LatticePolygonAnalysisResult."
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
              "importSource": "package",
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
                "signature": "computeFarey(n: number): FareySequenceResult",
                "parameters": [
                  {
                    "name": "n",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "FareySequenceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FareySequenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"farey-sequence\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "n",
                    "length",
                    "terms",
                    "strings"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeFarey } from 'fastgraph';\n\nconst f5 = computeFarey(5);\nreturn { order: f5.order, count: f5.terms.length, labels: f5.terms.map((t) => t.label) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FareySequenceResult."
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
              "importSource": "package",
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
                "signature": "computeCyclotomic(n: number): CyclotomicResult",
                "parameters": [
                  {
                    "name": "n",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CyclotomicResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CyclotomicResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"cyclotomic\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "n",
                    "degree",
                    "coefficients",
                    "bigCoefficients",
                    "expression"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeCyclotomic } from 'fastgraph';\n\nconst phi6 = computeCyclotomic(6);\nreturn { n: phi6.n, degree: phi6.degree, polynomial: phi6.polynomial, coefficients: phi6.coefficients.map(Number) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CyclotomicResult."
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
              "importSource": "package",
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
                "signature": "computeDeterminant(matrix: readonly (readonly (number | string | bigint | BigRat)[])[]): DeterminantResult",
                "parameters": [
                  {
                    "name": "matrix",
                    "type": "readonly (readonly (number | string | bigint | BigRat)[])[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "DeterminantResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DeterminantResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"determinant\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "size",
                    "exact",
                    "value",
                    "display"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeDeterminant, BigRatMath } from 'fastgraph';\n\nconst res = computeDeterminant([\n  [2, 1, 0],\n  [1, 3, 1],\n  [0, 1, 2],\n]);\nreturn { determinant: BigRatMath.toString(res.exact), value: res.value, size: res.size };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DeterminantResult."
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
              "importSource": "package",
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
                "signature": "solveGridTiling(rows: number, cols: number, options?: GridTilingOptions): GridTilingResult",
                "parameters": [
                  {
                    "name": "rows",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "cols",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "GridTilingOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GridTilingResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GridTilingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"grid-tiling\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "rows",
                    "cols",
                    "solvable",
                    "tilings",
                    "count"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveGridTiling } from 'fastgraph';\n\nconst res = solveGridTiling(2, 4, { maxSolutions: 5 });\nreturn { rows: res.rows, cols: res.cols, solvable: res.solvable, solutionCount: res.count, tilings: res.tilings.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GridTilingResult."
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
              "importSource": "package",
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
                "signature": "solveTwoSat(clauses: readonly TwoSatClause[], options?: TwoSatOptions): TwoSatResult",
                "parameters": [
                  {
                    "name": "clauses",
                    "type": "readonly TwoSatClause[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "TwoSatOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "TwoSatResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TwoSatResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"two-sat-solution\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "satisfiable",
                    "variables",
                    "assignment",
                    "implicationGraph",
                    "stronglyConnectedComponents"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveTwoSat } from 'fastgraph';\n\nconst res = solveTwoSat([['x', 'y'], ['!x', 'z'], ['!y', '!z'], ['x', '!z']]);\nreturn {\n  satisfiable: res.satisfiable,\n  assignment: res.assignment,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TwoSatResult."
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
              "importSource": "package",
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
                "signature": "const BigRatMath: Readonly<{ zero: BigRat; one: BigRat; parse: (input: string | number | bigint | BigRat) => BigRat; normalize: (num: bigint, den: bigint) => BigRat; add: (a: BigRat, b: BigRat) => BigRat; sub: (a: BigRat, b: BigRat) => BigRat; mul: (a: BigRat, b: BigRat) => BigRat; div: (a: BigRat, b: BigRat) => BigRat; neg: (r: BigRat) => BigRat; abs: (r: BigRat) => BigRat; compare: (a: BigRat, b: BigRat) => 0 | 1 | -1; equals: (a: BigRat, b: BigRat) => boolean; toNumber: (r: BigRat) => number; toString: (r: BigRat) => string; pow: (r: BigRat, exp: number) => BigRat; gcd: (a: bigint, b: bigint) => bigint; lcm: (a: bigint, b: bigint) => bigint; }>",
                "parameters": [],
                "returnType": "Readonly<{ zero: BigRat; one: BigRat; parse: (input: string | number | bigint | BigRat) => BigRat; normalize: (num: bigint, den: bigint) => BigRat; add: (a: BigRat, b: BigRat) => BigRat; sub: (a: BigRat, b: BigRat) => BigRat; mul: (a: BigRat, b: BigRat) => BigRat; div: (a: BigRat, b: BigRat) => BigRat; neg: (r: BigRat) => BigRat; abs: (r: BigRat) => BigRat; compare: (a: BigRat, b: BigRat) => 0 | 1 | -1; equals: (a: BigRat, b: BigRat) => boolean; toNumber: (r: BigRat) => number; toString: (r: BigRat) => string; pow: (r: BigRat, exp: number) => BigRat; gcd: (a: bigint, b: bigint) => bigint; lcm: (a: bigint, b: bigint) => bigint; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ zero: BigRat; one: BigRat; parse: (input: string | number | bigint | BigRat) => BigRat; normalize: (num: bigint, den: bigint) => BigRat; add: (a: BigRat, b: BigRat) => BigRat; sub: (a: BigRat, b: BigRat) => BigRat; mul: (a: BigRat, b: BigRat) => BigRat; div: (a: BigRat, b: BigRat) => BigRat; neg: (r: BigRat) => BigRat; abs: (r: BigRat) => BigRat; compare: (a: BigRat, b: BigRat) => 0 | 1 | -1; equals: (a: BigRat, b: BigRat) => boolean; toNumber: (r: BigRat) => number; toString: (r: BigRat) => string; pow: (r: BigRat, exp: number) => BigRat; gcd: (a: bigint, b: bigint) => bigint; lcm: (a: bigint, b: bigint) => bigint; }>",
                "fields": [
                  {
                    "name": "zero",
                    "type": "BigRat"
                  },
                  {
                    "name": "one",
                    "type": "BigRat"
                  },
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
                    "name": "neg",
                    "type": "(r: BigRat) => BigRat"
                  },
                  {
                    "name": "abs",
                    "type": "(r: BigRat) => BigRat"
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
                    "name": "toNumber",
                    "type": "(r: BigRat) => number"
                  },
                  {
                    "name": "toString",
                    "type": "(r: BigRat) => string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "zero",
                    "one",
                    "parse",
                    "normalize",
                    "add",
                    "sub",
                    "mul",
                    "div",
                    "neg",
                    "abs",
                    "compare",
                    "equals",
                    "toNumber",
                    "toString",
                    "pow",
                    "gcd",
                    "lcm"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { BigRatMath } from 'fastgraph';\n\nconst a = BigRatMath.parse('3/4');\nconst b = BigRatMath.parse('2/5');\nconst sum = BigRatMath.add(a, b);\nconst prod = BigRatMath.mul(a, b);\nreturn { sum: BigRatMath.toString(sum), product: BigRatMath.toString(prod), decimal: BigRatMath.toNumber(sum) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ zero: BigRat; one: BigRat; parse: (input: string | number | bigint | BigRat) => BigRat; normalize: (num: bigint, den: bigint) => BigRat; add: (a: BigRat, b: BigRat) => BigRat; sub: (a: BigRat, b: BigRat) => BigRat; mul: (a: BigRat, b: BigRat) => BigRat; div: (a: BigRat, b: BigRat) => BigRat; neg: (r: BigRat) => BigRat; abs: (r: BigRat) => BigRat; compare: (a: BigRat, b: BigRat) => 0 | 1 | -1; equals: (a: BigRat, b: BigRat) => boolean; toNumber: (r: BigRat) => number; toString: (r: BigRat) => string; pow: (r: BigRat, exp: number) => BigRat; gcd: (a: bigint, b: bigint) => bigint; lcm: (a: bigint, b: bigint) => bigint; }>."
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
              "importSource": "/ir",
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
              "exampleCode": "import { fitViewport, axesLayer, buildScene } from 'fastgraph/ir';\n\nconst vp = fitViewport({ x: [-4, 4], y: [-3, 3] }, { width: 520, height: 360 });\nconst layer = axesLayer(vp, 'nordic-textbook');\nconst scene = buildScene([layer], { width: 520, height: 360 });\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length, totalLayers: scene.layers.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Layer."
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
              "importSource": "/ir",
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
              "exampleCode": "import { fitViewport, legendLayer } from 'fastgraph/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 500, height: 350 });\nconst layer = legendLayer(\n  [\n    { label: 'Tree Edge', color: '#2563eb' },\n    { label: 'Cut Edge', color: '#dc2626', dash: [4, 3] },\n  ],\n  vp,\n  'sgk-vietnam',\n);\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Layer."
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
              "importSource": "/ir",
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
                    "type": "\"fastgraph\""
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
              "exampleCode": "import { buildScene } from 'fastgraph/ir';\nconst ring = { kind: 'layer', id: 'ring', primitives: Array.from({ length: 5 }, (_, i) => {\n  const at = (k) => [3 * Math.cos((2 * Math.PI * k) / 5), 3 * Math.sin((2 * Math.PI * k) / 5)];\n  return { kind: 'line', id: 'e' + i, from: at(i), to: at(i + 1) };\n}) };\nreturn buildScene(ring, { theme: 'ams-classic', title: 'Chu trình C5', showAxes: false });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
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
                    "type": "(boundsOrPoints: readonly Point2D[] | Bounds, options?: ViewportOptions | undefined) => SceneBuilder"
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
              "exampleCode": "import { createSceneBuilder } from 'fastgraph/ir';\nreturn createSceneBuilder({ title: 'Tam giác', width: 480, height: 320 })\n  .setViewport({ x: [-1, 5], y: [-1, 5] })\n  .addPolyline({ id: 'triangle', points: [[0, 0], [4, 0], [2, 3.5], [0, 0]], stroke: '#1d4ed8' })\n  .addText({ id: 'apex', at: [2, 3.9], text: 'Đỉnh' })\n  .build();",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Vẽ SceneIR lên Canvas 2D.",
              "definition": "Thuộc hợp đồng công khai (fastgraph/canvas) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export fastgraph/canvas"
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { renderCanvas } from 'fastgraph/canvas';\nconst graph = createGraph('Delta', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--B', 'B--C', 'C--A', 'C--D'] });\nconst place = Object.fromEntries(graph.vertices.map((v, i) => [v, [Math.cos((2 * Math.PI * i) / graph.vertices.length), Math.sin((2 * Math.PI * i) / graph.vertices.length)]]));\nconst builder = createSceneBuilder({ title: 'Đồ thị Delta', width: 420, height: 420, showAxes: false })\n  .setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of graph.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to], stroke: '#475569' });\nfor (const v of graph.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 12, fill: '#dbeafe', stroke: '#1d4ed8' });\nconst scene = builder.build();\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nreturn { summary: renderCanvas(scene, ctx, { themeId: 'nordic-textbook' }), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Dùng CanvasDriver vẽ SceneIR.",
              "definition": "Thuộc hợp đồng công khai (fastgraph/canvas) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/canvas",
                  "purpose": "Subpath export fastgraph/canvas"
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
                    "type": "(scene: SceneIR, target: Canvas2DContextLike | CanvasLike, options?: CanvasRenderOptions | undefined) => CanvasRenderSummary"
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { CanvasDriver } from 'fastgraph/canvas';\nconst graph = createGraph('Delta', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--B', 'B--C', 'C--A', 'C--D'] });\nconst place = Object.fromEntries(graph.vertices.map((v, i) => [v, [Math.cos((2 * Math.PI * i) / graph.vertices.length), Math.sin((2 * Math.PI * i) / graph.vertices.length)]]));\nconst builder = createSceneBuilder({ title: 'Đồ thị Delta', width: 420, height: 420, showAxes: false })\n  .setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of graph.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to], stroke: '#475569' });\nfor (const v of graph.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 12, fill: '#dbeafe', stroke: '#1d4ed8' });\nconst scene = builder.build();\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst driver = new CanvasDriver({ scale: 2 });\nreturn { summary: driver.render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/ir",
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
              "exampleCode": "import { niceTicks } from 'fastgraph/ir';\n\nconst ticks = niceTicks([-3.2, 7.8], 5);\nreturn { min: ticks.min, max: ticks.max, step: ticks.step, values: ticks.values };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TickSet."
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
              "importSource": "/ir",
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
              "exampleCode": "import { fitViewport } from 'fastgraph/ir';\n\nconst vp = fitViewport(\n  [\n    [-2, -1],\n    [6, 5],\n  ],\n  { width: 640, height: 400, padding: 24 },\n);\nreturn { width: vp.width, height: vp.height, bounds: vp.bounds };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport."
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
              "importSource": "/ir",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastgraph/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 500, height: 500, padding: 50 });\nconst [px, py] = toViewportPoint(vp, [5, 5]);\nreturn { pixelX: Number(px.toFixed(1)), pixelY: Number(py.toFixed(1)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Point2D."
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
              "importSource": "/ir",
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
                    "type": "\"line\" | \"text\" | \"polyline\" | \"circle\" | \"rect\" | undefined",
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { buildScene, hitTestScene } from 'fastgraph/ir';\n\nconst g = createGraph('HitTestK3', {\n  vertices: ['P', 'Q', 'R'],\n  edges: ['P--Q', 'Q--R', 'R--P'],\n});\nconst scene = buildScene(g, { width: 400, height: 300 });\nconst hit = hitTestScene(scene, { x: 200, y: 150 }, 200);\nreturn { hit: hit.hit, layerId: hit.layerId ?? null, distance: hit.distance ?? null };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HitTestResult."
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
              "importSource": "/ir",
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
              "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'fastgraph/ir';\n\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .addText([0, 0], '$v_0$', { latex: true })\n  .addText([2, 2], '$e_1$', { latex: true })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { count: labels.length, texts: labels.map((l) => l.text) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly LatexLabel[]."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Dựng SceneIR rồi xuất SVG bằng renderSvg.",
              "definition": "Thuộc hợp đồng công khai (fastgraph/svg) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/svg",
                  "purpose": "Subpath export fastgraph/svg"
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { renderSvg } from 'fastgraph/svg';\nconst graph = createGraph('Delta', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--B', 'B--C', 'C--A', 'C--D'] });\nconst place = Object.fromEntries(graph.vertices.map((v, i) => [v, [Math.cos((2 * Math.PI * i) / graph.vertices.length), Math.sin((2 * Math.PI * i) / graph.vertices.length)]]));\nconst builder = createSceneBuilder({ title: 'Đồ thị Delta', width: 420, height: 420, showAxes: false })\n  .setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of graph.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to], stroke: '#475569' });\nfor (const v of graph.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 12, fill: '#dbeafe', stroke: '#1d4ed8' });\nconst scene = builder.build();\nreturn renderSvg(scene, { themeId: 'swiss-editorial' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Dùng SvgDriver với tùy chọn mặc định cho SceneIR.",
              "definition": "Thuộc hợp đồng công khai (fastgraph/svg) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph/svg",
                  "purpose": "Subpath export fastgraph/svg"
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { SvgDriver } from 'fastgraph/svg';\nconst graph = createGraph('Delta', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--B', 'B--C', 'C--A', 'C--D'] });\nconst place = Object.fromEntries(graph.vertices.map((v, i) => [v, [Math.cos((2 * Math.PI * i) / graph.vertices.length), Math.sin((2 * Math.PI * i) / graph.vertices.length)]]));\nconst builder = createSceneBuilder({ title: 'Đồ thị Delta', width: 420, height: 420, showAxes: false })\n  .setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of graph.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to], stroke: '#475569' });\nfor (const v of graph.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 12, fill: '#dbeafe', stroke: '#1d4ed8' });\nconst scene = builder.build();\nconst driver = new SvgDriver({ background: '#ffffff' });\nreturn driver.renderToString(scene, { description: 'Kết xuất từ SvgDriver' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/serialization",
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { encodeJson } from 'fastgraph/serialization';\n\nconst g = createGraph('JsonGraph', { vertices: ['A', 'B', 'C'], edges: ['A--B/2', 'B--C/3'] });\nconst json = encodeJson({ id: g.id, vertices: g.vertexCount, edges: g.edgeCount });\nreturn { jsonLength: json.length, containsId: json.includes('JsonGraph') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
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
              "exampleCode": "import { decodeJson } from 'fastgraph/serialization';\n\nconst parsed = decodeJson('{\"schemaVersion\":\"2.0\",\"package\":\"fastgraph\",\"data\":{\"graph\":\"K3\",\"vertices\":3,\"eulerian\":true}}');\nreturn { graph: parsed.graph, vertices: parsed.vertices, eulerian: parsed.eulerian };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<T>."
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
              "importSource": "/serialization",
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
              "exampleCode": "import { exportTable } from 'fastgraph/serialization';\n\nconst table = exportTable(\n  [\n    { vertex: 'A', degree: 2 },\n    { vertex: 'B', degree: 3 },\n    { vertex: 'C', degree: 1 },\n  ],\n  { columns: ['vertex', 'degree'], headers: ['Vertex', 'Degree'] },\n);\nreturn { columns: table.columns, rowCount: table.rows.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Table."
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
              "importSource": "/serialization",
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
              "exampleCode": "import { exportDelimited } from 'fastgraph/serialization';\n\nconst csv = exportDelimited(\n  [\n    { edge: 'A-B', weight: 4 },\n    { edge: 'B-C', weight: 7 },\n  ],\n  { delimiter: ',', includeHeader: true },\n);\nreturn { lines: csv.split('\\n').length, csv };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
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
                "signature": "renderDegreeTable(graph: GraphEntity, options?: RenderTableOptions): string",
                "parameters": [
                  {
                    "name": "graph",
                    "type": "GraphEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "RenderTableOptions",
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
              "exampleCode": "import { createGraph } from 'fastgraph';\nimport { renderDegreeTable } from 'fastgraph/serialization';\n\nconst g = createGraph('DegNet', {\n  vertices: ['A', 'B', 'C', 'D'],\n  edges: ['A--B', 'A--C', 'B--C', 'C--D'],\n});\nconst md = renderDegreeTable(g, { format: 'markdown' });\nreturn { lineCount: md.split('\\n').length, markdown: md };",
              "exampleOutput": "table",
              "exampleCaption": "Kết quả ví dụ: bảng dữ liệu (tab Bảng biểu)."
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
              "importSource": "/serialization",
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
                "signature": "renderMatrix(matrix: readonly (readonly (number | string | bigint | BigRat)[])[], options?: RenderMatrixOptions): string",
                "parameters": [
                  {
                    "name": "matrix",
                    "type": "readonly (readonly (number | string | bigint | BigRat)[])[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "RenderMatrixOptions",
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
              "exampleCode": "import { renderMatrix } from 'fastgraph/serialization';\n\nconst txt = renderMatrix(\n  [\n    [0, 1, 1],\n    [1, 0, 0],\n    [1, 0, 0],\n  ],\n  { rowLabels: ['u', 'v', 'w'], colLabels: ['u', 'v', 'w'], brackets: true },\n);\nreturn { lineCount: txt.split('\\n').length, matrixText: txt };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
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
                "signature": "renderTraceTable(steps: readonly Record<string, unknown>[], options?: RenderTraceOptions): string",
                "parameters": [
                  {
                    "name": "steps",
                    "type": "readonly Record<string, unknown>[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "RenderTraceOptions",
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
              "exampleCode": "import { renderTraceTable } from 'fastgraph/serialization';\n\nconst trace = renderTraceTable(\n  [\n    { step: 1, node: 'A', dist: 0 },\n    { step: 2, node: 'B', dist: 3 },\n    { step: 3, node: 'C', dist: 5 },\n  ],\n  { columns: ['step', 'node', 'dist'], format: 'markdown' },\n);\nreturn { lineCount: trace.split('\\n').length, trace };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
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
                "signature": "renderProofBox(title: string, lines: readonly string[], options?: RenderProofBoxOptions): string",
                "parameters": [
                  {
                    "name": "title",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "lines",
                    "type": "readonly string[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "RenderProofBoxOptions",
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
              "exampleCode": "import { renderProofBox } from 'fastgraph/serialization';\n\nconst box = renderProofBox(\n  'Handshaking Lemma',\n  ['Sum of vertex degrees equals 2|E|.', 'In K4, 4 * 3 = 12 = 2 * 6.'],\n  { width: 48, style: 'ascii' },\n);\nreturn { lineCount: box.split('\\n').length, box };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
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
                "signature": "buildTrueFalseItems(items: readonly TrueFalseItemInput[]): readonly TrueFalseItem[]",
                "parameters": [
                  {
                    "name": "items",
                    "type": "readonly TrueFalseItemInput[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "readonly TrueFalseItem[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly TrueFalseItem[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { buildTrueFalseItems } from 'fastgraph/serialization';\n\nconst items = buildTrueFalseItems([\n  { id: 'tf1', statement: 'Every tree with n vertices has n - 1 edges.', answer: true, explanation: 'By induction on n >= 1.' },\n  { id: 'tf2', statement: 'Every connected graph has an Euler circuit.', answer: false, explanation: 'Requires all vertices to have even degree.' },\n]);\nreturn { count: items.length, firstId: items[0].id, firstAnswer: items[0].answer };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly TrueFalseItem[]."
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
              "importSource": "package",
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
                "signature": "formatProp(value: unknown, options?: FormatPropOptions): string",
                "parameters": [
                  {
                    "name": "value",
                    "type": "unknown",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "FormatPropOptions",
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
              "exampleCode": "import { formatProp } from 'fastgraph';\n\nconst numFormatted = formatProp(Math.PI, { precision: 4 });\nconst fallbackFormatted = formatProp(undefined, { fallback: 'N/A' });\nreturn { numFormatted, fallbackFormatted };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION } from 'fastgraph';\n\nreturn { package: 'fastgraph', version: VERSION, major: Number(VERSION.split('.')[0]) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION_DATE } from 'fastgraph';\n\nreturn { releaseDate: VERSION_DATE, year: Number(VERSION_DATE.slice(0, 4)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-05\"."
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
              "importSource": "package",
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
              "exampleCode": "import { requireVersion, VERSION } from 'fastgraph';\n\nrequireVersion('2.0.0');\nreturn { requiredMin: '2.0.0', activeVersion: VERSION, compatible: true };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả void."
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
              "importSource": "package",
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
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "locale",
                    "theme",
                    "tolerance"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastgraph';\n\nconst updated = configureGlobal({ locale: 'vi', tolerance: 1e-6, theme: 'nordic-textbook' });\nreturn { locale: updated.locale, tolerance: getGlobalSetup().tolerance, theme: updated.theme };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContextSettings."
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
              "importSource": "package",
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
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "locale",
                    "theme",
                    "tolerance"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { getGlobalSetup } from 'fastgraph';\n\nconst setup = getGlobalSetup();\nreturn { locale: setup.locale, theme: setup.theme, tolerance: setup.tolerance };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContextSettings."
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
              "importSource": "package",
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
                "signature": "new FastGraphContext(options?: ContextOptions)",
                "parameters": [
                  {
                    "name": "options",
                    "type": "ContextOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastGraphContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastGraphContext",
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
                    "type": "() => FastGraphContext<T>"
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
              "exampleCode": "import { FastGraphContext, createGraph } from 'fastgraph';\n\nconst ctx = new FastGraphContext({ locale: 'en' });\nconst g = createGraph('CycleFive', { vertices: ['C1', 'C2', 'C3', 'C4', 'C5'], edges: ['C1--C2', 'C2--C3', 'C3--C4', 'C4--C5', 'C5--C1'] }, ctx);\nreturn { storedIds: ctx.list(), hasCycleFive: ctx.has('CycleFive'), vertices: g.vertexCount };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastGraphContext."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Đăng ký đồ thị vào context riêng và vẽ lại.",
              "definition": "Thuộc hợp đồng công khai (fastgraph) của fastgraph v2.0.0.",
              "modules": [
                {
                  "name": "fastgraph",
                  "purpose": "Subpath export fastgraph"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createContext(options?: ContextOptions): FastGraphContext<T>",
                "parameters": [
                  {
                    "name": "options",
                    "type": "ContextOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastGraphContext<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastGraphContext<T>",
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
                    "type": "() => FastGraphContext<T>"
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
              "exampleCode": "import { createContext, createGraph } from 'fastgraph';\nconst workspace = createContext({ locale: 'vi' });\ncreateGraph('Diamond', { vertices: ['N1', 'N2', 'N3', 'N4'], edges: ['N1--N2/2', 'N2--N3/3', 'N3--N4/1', 'N1--N4/4'] }, workspace);\nreturn { registered: workspace.list() };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastGraphContext<T>."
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
              "importSource": "package",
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
                "signature": "const defaultContext: FastGraphContext<BaseEntity<CoreEntityKind>>",
                "parameters": [],
                "returnType": "FastGraphContext<BaseEntity<CoreEntityKind>>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastGraphContext<BaseEntity<CoreEntityKind>>",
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
                    "type": "() => FastGraphContext<BaseEntity<CoreEntityKind>>"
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
              "exampleCode": "import { defaultContext, createGraph } from 'fastgraph';\n\nconst g = createGraph('DefaultCtxStar', {\n  vertices: ['Hub', 'Leaf1', 'Leaf2', 'Leaf3'],\n  edges: ['Hub--Leaf1', 'Hub--Leaf2', 'Hub--Leaf3'],\n}, defaultContext);\nreturn { inDefault: defaultContext.has(g.id), vertexCount: g.vertexCount, edgeCount: g.edgeCount };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastGraphContext<BaseEntity<CoreEntityKind>>."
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
              "importSource": "package",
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
                "signature": "const RESERVED_KEYWORDS: readonly string[]",
                "parameters": [],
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
              "exampleCode": "import { RESERVED_KEYWORDS } from 'fastgraph';\n\nreturn { count: RESERVED_KEYWORDS.length, hasComplete: RESERVED_KEYWORDS.includes('complete'), sample: RESERVED_KEYWORDS.slice(0, 5) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly string[]."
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
              "importSource": "package",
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
                "signature": "new DisjointSet(items?: Iterable<T>)",
                "parameters": [
                  {
                    "name": "items",
                    "type": "Iterable<T>",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "DisjointSet"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DisjointSet",
                "fields": [
                  {
                    "name": "makeSet",
                    "type": "(x: T) => boolean"
                  },
                  {
                    "name": "find",
                    "type": "(x: T) => T"
                  },
                  {
                    "name": "union",
                    "type": "(a: T, b: T) => boolean"
                  },
                  {
                    "name": "connected",
                    "type": "(a: T, b: T) => boolean"
                  },
                  {
                    "name": "size",
                    "type": "(x: T) => number"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  },
                  {
                    "name": "groups",
                    "type": "() => readonly (readonly T[])[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "count"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { DisjointSet } from 'fastgraph';\n\nconst dsu = new DisjointSet(['A', 'B', 'C', 'D', 'E']);\ndsu.union('A', 'B');\ndsu.union('B', 'C');\ndsu.union('D', 'E');\nreturn { acConnected: dsu.connected('A', 'C'), adConnected: dsu.connected('A', 'D'), groupCount: dsu.groups().length, sizeOfA: dsu.size('A') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DisjointSet."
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
              "importSource": "package",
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
                "signature": "new MinHeap(compare?: (a: T, b: T) => number)",
                "parameters": [
                  {
                    "name": "compare",
                    "type": "(a: T, b: T) => number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MinHeap"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MinHeap",
                "fields": [
                  {
                    "name": "size",
                    "type": "number"
                  },
                  {
                    "name": "isEmpty",
                    "type": "() => boolean"
                  },
                  {
                    "name": "peek",
                    "type": "() => T | undefined"
                  },
                  {
                    "name": "push",
                    "type": "(item: T) => void"
                  },
                  {
                    "name": "pop",
                    "type": "() => T | undefined"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "size"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { MinHeap } from 'fastgraph';\n\nconst heap = new MinHeap((a, b) => a.weight - b.weight);\nheap.push({ edge: 'X-Y', weight: 7 });\nheap.push({ edge: 'P-Q', weight: 2 });\nheap.push({ edge: 'M-N', weight: 5 });\nconst first = heap.pop();\nreturn { minEdge: first.edge, minWeight: first.weight, nextWeight: heap.peek().weight };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MinHeap."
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
              "importSource": "package",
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
                "signature": "new MinstdPrng(seed?: number)",
                "parameters": [
                  {
                    "name": "seed",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MinstdPrng"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MinstdPrng",
                "fields": [
                  {
                    "name": "seed",
                    "type": "number"
                  },
                  {
                    "name": "nextInt",
                    "type": "() => number"
                  },
                  {
                    "name": "next",
                    "type": "() => number"
                  },
                  {
                    "name": "nextRange",
                    "type": "(min: number, max: number) => number"
                  },
                  {
                    "name": "nextIntRange",
                    "type": "(min: number, max: number) => number"
                  },
                  {
                    "name": "shuffle",
                    "type": "<T>(items: readonly T[]) => readonly T[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "seed"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { MinstdPrng } from 'fastgraph';\n\nconst rng = new MinstdPrng(42);\nconst ints = [rng.nextIntRange(1, 10), rng.nextIntRange(1, 10), rng.nextIntRange(1, 10)];\nconst unit = Number(rng.next().toFixed(4));\nreturn { seed: 42, ints, unit };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MinstdPrng."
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
              "importSource": "/themes",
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
              "exampleCode": "import { relativeLuminance } from 'fastgraph/themes';\n\nreturn {\n  white: Number(relativeLuminance('#ffffff').toFixed(4)),\n  black: Number(relativeLuminance('#000000').toFixed(4)),\n  navy: Number(relativeLuminance('#1e3a8a').toFixed(4)),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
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
              "exampleCode": "import { contrastRatio } from 'fastgraph/themes';\n\nconst ratio = contrastRatio('#0f172a', '#ffffff');\nreturn { ratio: Number(ratio.toFixed(2)), meetsAA: ratio >= 4.5, meetsAAA: ratio >= 7 };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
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
              "exampleCode": "import { resolveContrastSafeColor } from 'fastgraph/themes';\n\nconst safe = resolveContrastSafeColor('#94a3b8', '#0f172a', '#ffffff', 4.5);\nreturn { chosenColor: safe, fellBackToDark: safe === '#0f172a' };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/themes",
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
              "exampleCode": "import { getTheme } from 'fastgraph/themes';\n\nconst theme = getTheme('nordic-textbook');\nreturn { id: theme.id, canvas: theme.slots.canvas, ink: theme.slots.ink, accent: theme.slots.accent };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
              "exampleCode": "import { defineTheme, getTheme } from 'fastgraph/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('custom-emerald', {\n  ...base,\n  id: 'custom-emerald',\n  slots: { ...base.slots, accent: '#047857' },\n});\nreturn { id: custom.id, accent: custom.slots.accent, stored: getTheme('custom-emerald').id === 'custom-emerald' };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
              "exampleCode": "import { resolveTheme } from 'fastgraph/themes';\n\nconst resolved = resolveTheme('ams-classic', { slots: { accent: '#b91c1c' } });\nreturn { id: resolved.id, accent: resolved.slots.accent, canvas: resolved.slots.canvas };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
              "exampleCode": "import { withTheme } from 'fastgraph/themes';\n\nconst result = withTheme('cinema-dark', (active) => ({\n  id: active.id,\n  canvas: active.slots.canvas,\n  ink: active.slots.ink,\n}));\nreturn result;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "/themes",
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
              "exampleCode": "import { toThemeCssVars } from 'fastgraph/themes';\n\nconst vars = toThemeCssVars('blueprint-cad');\nreturn { keys: Object.keys(vars).slice(0, 5), canvasVar: vars['--fg-canvas'] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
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
              "importSource": "/themes",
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
              "exampleCode": "import { THEME_IDS } from 'fastgraph/themes';\n\nreturn { count: THEME_IDS.length, ids: [...THEME_IDS] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeId[]."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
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
              "exampleCode": "import { THEMES } from 'fastgraph/themes';\n\nconst ids = Object.keys(THEMES);\nreturn { count: ids.length, firstTheme: ids[0], sgkCanvas: THEMES['sgk-vietnam'].slots.canvas };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastGraphError(value: unknown): boolean",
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
              "exampleCode": "import { FastGraphError, FASTGRAPH_ERROR_CODES, isFastGraphError } from 'fastgraph/errors';\n\nconst fgErr = new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'lookup', 'Missing node');\nconst stdErr = new Error('plain');\nreturn { isFg: isFastGraphError(fgErr), isStd: isFastGraphError(stdErr) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "graph",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastGraphErrorCode(value: unknown): boolean",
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
              "exampleCode": "import { isFastGraphErrorCode } from 'fastgraph/errors';\n\nreturn {\n  validCode: isFastGraphErrorCode('PARSE_ERROR'),\n  invalidCode: isFastGraphErrorCode('UNKNOWN_XYZ'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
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
                "signature": "const FASTGRAPH_ERROR_CODES: Readonly<Record<ErrorCode, ErrorCode>>",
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
              "exampleCode": "import { FASTGRAPH_ERROR_CODES } from 'fastgraph/errors';\n\nconst codes = Object.keys(FASTGRAPH_ERROR_CODES);\nreturn { count: codes.length, hasInvalidInput: codes.includes('INVALID_INPUT'), sample: codes.slice(0, 6) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ErrorCode, ErrorCode>>."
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
              "importSource": "/errors",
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
                "signature": "new FastGraphError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
                "returnType": "FastGraphError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastGraphError",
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
              "exampleCode": "import { FastGraphError, FASTGRAPH_ERROR_CODES } from 'fastgraph/errors';\n\nconst err = new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'demoOp', 'Sample validation failure', { field: 'order' });\nreturn { name: err.name, code: err.code, operation: err.operation, message: err.message };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastGraphError."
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
              "importSource": "package",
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
                "signature": "import type { CanvasRenderOptions } from 'fastgraph';",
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
              "exampleCode": "import type { CanvasRenderOptions } from 'fastgraph/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CanvasRenderSummary } from 'fastgraph';",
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
              "exampleCode": "import type { CanvasRenderSummary } from 'fastgraph/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CanvasLike } from 'fastgraph';",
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
              "exampleCode": "import type { CanvasLike } from 'fastgraph/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Canvas2DContextLike } from 'fastgraph';",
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
              "exampleCode": "import type { Canvas2DContextLike } from 'fastgraph/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RenderOptions } from 'fastgraph';",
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
              "exampleCode": "import type { RenderOptions } from 'fastgraph/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PackageId } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'fastgraph/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneIR } from 'fastgraph';",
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
                    "type": "\"fastgraph\""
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
              "exampleCode": "import type { SceneIR } from 'fastgraph/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneViewport } from 'fastgraph';",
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
              "exampleCode": "import type { SceneViewport } from 'fastgraph/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneLayer } from 'fastgraph';",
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
              "exampleCode": "import type { SceneLayer } from 'fastgraph/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneLayerBase } from 'fastgraph';",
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
              "exampleCode": "import type { SceneLayerBase } from 'fastgraph/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneMetadataValue } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'fastgraph/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { BuildSceneInput } from 'fastgraph/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BuildSceneInput",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BuildSceneInput } from 'fastgraph/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneBuilder } from 'fastgraph/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "setViewport",
                    "type": "(boundsOrPoints: readonly Point2D[] | Bounds, options?: ViewportOptions | undefined) => SceneBuilder"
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
              "exampleCode": "import type { SceneBuilder } from 'fastgraph/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SvgRenderOptions } from 'fastgraph';",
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
              "exampleCode": "import type { SvgRenderOptions } from 'fastgraph/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Identifier } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CoreEntityKind } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CoreEntityKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CoreEntityKind } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BaseEntity } from 'fastgraph';",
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
              "exampleCode": "import type { BaseEntity } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Payload } from 'fastgraph';",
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
              "exampleCode": "import type { Payload } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MathValue } from 'fastgraph';",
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
              "exampleCode": "import type { MathValue } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BigRat } from 'fastgraph';",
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
              "exampleCode": "import type { BigRat } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { AbortSignalLike } from 'fastgraph';",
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
              "exampleCode": "import type { AbortSignalLike } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ErrorCode } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorCode } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ErrorDetails } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorDetails",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorDetails } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GlobalSetupOptions } from 'fastgraph';",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GlobalSetupOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContextOptions } from 'fastgraph';",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContextOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContextSettings } from 'fastgraph';",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContextSettings } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContextStore } from 'fastgraph';",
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
              "exampleCode": "import type { ContextStore } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Stroke } from 'fastgraph';",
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
              "exampleCode": "import type { Stroke } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeSlot } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeSlot",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeSlot } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeMeta } from 'fastgraph';",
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
              "exampleCode": "import type { ThemeMeta } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeSlots } from 'fastgraph';",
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
              "exampleCode": "import type { ThemeSlots } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeSpec } from 'fastgraph';",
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
              "exampleCode": "import type { ThemeSpec } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeId } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Point2D } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Point2D } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Bounds } from 'fastgraph';",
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
              "exampleCode": "import type { Bounds } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TickSet } from 'fastgraph';",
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
              "exampleCode": "import type { TickSet } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ViewportOptions } from 'fastgraph';",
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
              "exampleCode": "import type { ViewportOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Viewport } from 'fastgraph';",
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
              "exampleCode": "import type { Viewport } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LinePrimitive } from 'fastgraph';",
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
              "exampleCode": "import type { LinePrimitive } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PolylinePrimitive } from 'fastgraph';",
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
              "exampleCode": "import type { PolylinePrimitive } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CirclePrimitive } from 'fastgraph';",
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
              "exampleCode": "import type { CirclePrimitive } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RectPrimitive } from 'fastgraph';",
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
              "exampleCode": "import type { RectPrimitive } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TextPrimitive } from 'fastgraph';",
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
              "exampleCode": "import type { TextPrimitive } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ScenePrimitive } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ScenePrimitive } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Layer } from 'fastgraph';",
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
              "exampleCode": "import type { Layer } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LegendItem } from 'fastgraph';",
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
              "exampleCode": "import type { LegendItem } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneOptions } from 'fastgraph';",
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
              "exampleCode": "import type { SceneOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { HitTestResult } from 'fastgraph';",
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
                    "type": "\"line\" | \"text\" | \"polyline\" | \"circle\" | \"rect\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HitTestResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LatexLabel } from 'fastgraph';",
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
              "exampleCode": "import type { LatexLabel } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Table } from 'fastgraph';",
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
              "exampleCode": "import type { Table } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TableOptions } from 'fastgraph';",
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
              "exampleCode": "import type { TableOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DelimitedOptions } from 'fastgraph';",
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
              "exampleCode": "import type { DelimitedOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphEdgeInput } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphEdgeInput",
                "fields": [
                  {
                    "name": "id",
                    "type": "string | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphEdgeInput } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphEdge } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphEdge",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphEdge } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphSpecObject } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphSpecObject } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphSpec } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphSpec",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphSpec } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphEntity } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"graph\""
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
              "exampleCode": "import type { GraphEntity } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PointInput } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PointInput } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PointsGraphOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PointsGraphOptions",
                "fields": [
                  {
                    "name": "connect",
                    "type": "\"none\" | \"cycle\" | \"complete\" | \"chain\" | \"knn\" | \"radius\" | undefined",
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
                    "type": "\"euclidean\" | \"manhattan\" | \"chebyshev\" | undefined",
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
              "exampleCode": "import type { PointsGraphOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PruferOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PruferOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PruferCodeResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PruferCodeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"prufer-code\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PruferCodeResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphTransformOp } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphTransformOp",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphTransformOp } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphTransformOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "string | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphTransformOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DeterminantResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DeterminantResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"determinant\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DeterminantResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CyclotomicResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CyclotomicResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"cyclotomic\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CyclotomicResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { FormatPropOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FormatPropOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphAnalysisResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphAnalysisResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DagAnalysisResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DagAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"dag-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DagAnalysisResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ConnectivityAnalysisOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ConnectivityAnalysisOptions",
                "fields": [
                  {
                    "name": "start",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ConnectivityAnalysisOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ConnectivityAnalysisResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ConnectivityAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"connectivity-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "readonly { readonly vertices: readonly string[]; readonly edges: readonly GraphEdge[]; }[]"
                  },
                  {
                    "name": "twoEdgeConnectedComponents",
                    "type": "readonly (readonly string[])[]"
                  },
                  {
                    "name": "bridgeTree",
                    "type": "{ readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; readonly bridgeEdgeId: string; }[]; }"
                  },
                  {
                    "name": "stronglyConnectedComponents",
                    "type": "readonly (readonly string[])[]"
                  },
                  {
                    "name": "isStronglyConnected",
                    "type": "boolean"
                  },
                  {
                    "name": "condensationDag",
                    "type": "{ readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; }[]; }"
                  },
                  {
                    "name": "dfsRoot",
                    "type": "string | null"
                  },
                  {
                    "name": "dfsOrder",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "dfsParent",
                    "type": "Readonly<Record<string, string | null>>"
                  },
                  {
                    "name": "tin",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ConnectivityAnalysisResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TwoSatLiteral } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TwoSatLiteral",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TwoSatLiteral } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TwoSatClause } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TwoSatClause",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TwoSatClause } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TwoSatOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TwoSatOptions",
                "fields": [
                  {
                    "name": "id",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "variables",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TwoSatOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TwoSatResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TwoSatResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"two-sat-solution\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TwoSatResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TreeAnalysisOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TreeAnalysisOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TreeAnalysisResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TreeAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"tree-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TreeAnalysisResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ExtremalOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ExtremalOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ExtremalAnalysisResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ExtremalAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"extremal-analysis\""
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
                    "type": "{ readonly s: number; readonly t: number; readonly exact: number | null; readonly lowerBound: number; readonly upperBound: number; readonly isRamseyWitness: boolean | null; } | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ExtremalAnalysisResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphClassAnalysisResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphClassAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-class-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphClassAnalysisResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TournamentAnalysisResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TournamentAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"tournament-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TournamentAnalysisResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LatticePolygonOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LatticePolygonOptions",
                "fields": [
                  {
                    "name": "id",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LatticePolygonOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LatticePolygonAnalysisResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LatticePolygonAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lattice-polygon-analysis\""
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
                    "type": "\"ccw\" | \"cw\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LatticePolygonAnalysisResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphAlgebraOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphAlgebraOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphAlgebraResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphAlgebraResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-algebra\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphAlgebraResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphIsomorphismOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphIsomorphismOptions",
                "fields": [
                  {
                    "name": "countAutomorphisms",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphIsomorphismOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphIsomorphismResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphIsomorphismResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-isomorphism\""
                  },
                  {
                    "name": "graphAId",
                    "type": "string"
                  },
                  {
                    "name": "graphBId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphIsomorphismResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ArborescenceResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ArborescenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"arborescence-solution\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ArborescenceResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TreeDecompositionOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TreeDecompositionOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TreeDecompositionResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TreeDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"tree-decomposition-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "{ readonly heavyChild: Readonly<Record<string, string | null>>; readonly head: Readonly<Record<string, string>>; readonly pos: Readonly<Record<string, number>>; readonly order: readonly string[]; readonly pathIntervals: (u: string, v: string) => readonly (readonly [number, number])[]; } | null"
                  },
                  {
                    "name": "centroidTree",
                    "type": "{ readonly root: string | null; readonly parent: Readonly<Record<string, string | null>>; readonly children: Readonly<Record<string, readonly string[]>>; readonly depth: Readonly<Record<string, number>>; } | null"
                  },
                  {
                    "name": "virtualTree",
                    "type": "{ readonly root: string | null; readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; }[]; } | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TreeDecompositionResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphDecompositionOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphDecompositionOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphDecompositionResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-decomposition-analysis\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "blockCutTree",
                    "type": "{ readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; }[]; }"
                  },
                  {
                    "name": "dominatorTree",
                    "type": "{ readonly root: string | null; readonly idom: Readonly<Record<string, string | null>>; readonly treeEdges: readonly { readonly from: string; readonly to: string; }[]; }"
                  },
                  {
                    "name": "gomoryHuTree",
                    "type": "{ readonly vertices: readonly string[]; readonly edges: readonly { readonly from: string; readonly to: string; readonly minCut: number; }[]; } | null"
                  },
                  {
                    "name": "treewidthDecomposition",
                    "type": "{ readonly treewidth: number; readonly bags: readonly { readonly id: string; readonly vertices: readonly string[]; }[]; readonly treeEdges: readonly (readonly [string, string])[]; } | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphDecompositionResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ConvexHullOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ConvexHullOptions",
                "fields": [
                  {
                    "name": "includeCollinear",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ConvexHullOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ConvexHullResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ConvexHullResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"convex-hull\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ConvexHullResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { FareySequenceResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FareySequenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"farey-sequence\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FareySequenceResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MaxFlowEdgeResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MaxFlowEdgeResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MaxFlowOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MaxFlowOptions",
                "fields": [
                  {
                    "name": "mode",
                    "type": "\"max-flow\" | \"min-cost-max-flow\" | \"lower-bound\" | \"circulation\" | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MaxFlowOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MaxFlowResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MaxFlowResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"max-flow\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "{ readonly sourceSide: readonly string[]; readonly sinkSide: readonly string[]; readonly cutEdges: readonly { readonly from: string; readonly to: string; readonly capacity: number; }[]; }"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MaxFlowResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GeneralMatchingResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GeneralMatchingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"general-matching\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GeneralMatchingResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphicMatroidOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphicMatroidOptions",
                "fields": [
                  {
                    "name": "edgeSubset",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphicMatroidOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphicMatroidResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphicMatroidResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graphic-matroid\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "readonly { readonly chordEdgeId: string; readonly cycleEdgeIds: readonly string[]; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphicMatroidResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphColoringOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphColoringOptions",
                "fields": [
                  {
                    "name": "algorithm",
                    "type": "\"dsatur\" | \"welsh-powell\" | \"greedy\" | \"exact\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "maxColors",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "target",
                    "type": "\"vertices\" | \"edges\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphColoringOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphColoringResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphColoringResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-coloring\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "algorithm",
                    "type": "\"dsatur\" | \"welsh-powell\" | \"greedy\" | \"exact\""
                  },
                  {
                    "name": "target",
                    "type": "\"vertices\" | \"edges\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphColoringResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DijkstraOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DijkstraOptions",
                "fields": [
                  {
                    "name": "target",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DijkstraOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DijkstraResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DijkstraResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"shortest-path\""
                  },
                  {
                    "name": "algorithm",
                    "type": "\"dijkstra\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DijkstraResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { FloydWarshallResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FloydWarshallResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"all-pairs-shortest-path\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FloydWarshallResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BellmanFordOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BellmanFordOptions",
                "fields": [
                  {
                    "name": "target",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BellmanFordOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BellmanFordResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BellmanFordResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"shortest-path\""
                  },
                  {
                    "name": "algorithm",
                    "type": "\"bellman-ford\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BellmanFordResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BipartiteMatchingOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"max\" | \"min\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BipartiteMatchingOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BipartiteMatchingResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BipartiteMatchingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"bipartite-matching\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BipartiteMatchingResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphCoverResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphCoverResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-cover\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphCoverResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { EulerOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EulerOptions",
                "fields": [
                  {
                    "name": "start",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EulerOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { EulerResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EulerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"euler-solution\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "type",
                    "type": "\"circuit\" | \"trail\" | \"none\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EulerResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GridTilingOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GridTilingOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DominoPlacement } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DominoPlacement",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DominoPlacement } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GridTilingResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GridTilingResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"grid-tiling\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GridTilingResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { HamiltonOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HamiltonOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { HamiltonResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HamiltonResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"hamilton-solution\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "type",
                    "type": "\"none\" | \"cycle\" | \"path\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HamiltonResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MstOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MstOptions",
                "fields": [
                  {
                    "name": "algorithm",
                    "type": "\"kruskal\" | \"prim\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MstOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MstResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MstResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"mst-solution\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "algorithm",
                    "type": "\"kruskal\" | \"prim\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MstResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TraversalOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TraversalOptions",
                "fields": [
                  {
                    "name": "order",
                    "type": "\"bfs\" | \"dfs\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TraversalOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TraversalResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TraversalResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"traversal\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
                  },
                  {
                    "name": "order",
                    "type": "\"bfs\" | \"dfs\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TraversalResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DegreeSequenceCheckResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DegreeSequenceCheckResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"degree-sequence-check\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DegreeSequenceCheckResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LandauSequenceCheckResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LandauSequenceCheckResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"landau-sequence-check\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LandauSequenceCheckResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphVerificationExpected } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphVerificationExpected } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GraphVerificationResult } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GraphVerificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"graph-verification\""
                  },
                  {
                    "name": "graphId",
                    "type": "string"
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
                    "type": "{ readonly vertices: number; readonly edges: number; readonly directed: boolean; }"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GraphVerificationResult } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RenderTableOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RenderTableOptions",
                "fields": [
                  {
                    "name": "format",
                    "type": "\"markdown\" | \"ascii\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RenderTableOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RenderMatrixOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RenderMatrixOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RenderTraceOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RenderTraceOptions",
                "fields": [
                  {
                    "name": "columns",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "format",
                    "type": "\"markdown\" | \"ascii\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RenderTraceOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RenderProofBoxOptions } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RenderProofBoxOptions",
                "fields": [
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "style",
                    "type": "\"ascii\" | \"unicode\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RenderProofBoxOptions } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TrueFalseItemInput } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TrueFalseItemInput } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TrueFalseItem } from 'fastgraph';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TrueFalseItem } from 'fastgraph/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
