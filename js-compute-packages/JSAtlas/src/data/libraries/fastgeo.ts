import type { JsLibrary } from '../../types/atlas';

export const fastgeoLibrary: JsLibrary = {
  "id": "fastgeo",
  "name": "FastGeo",
  "packageName": "fastgeo",
  "version": "2.0.0",
  "description": "Engine hình học giải tích 2D/3D (@fastgeo/core) và tầng vẽ vector đa driver (SVG, Canvas).",
  "stats": {
    "computeCount": 113,
    "sceneBuilderCount": 21,
    "typeCount": 132,
    "internalCount": 4,
    "visualExampleCount": 62,
    "handwrittenMweCount": 100,
    "exampleCount": 1
  },
  "capabilities": {
    "supported": [
      {
        "id": "geo-2d",
        "title": "Hình học phẳng 2D & Tâm tam giác",
        "summary": "Điểm, đường thẳng, đường tròn, tam giác, giao điểm, tiếp tuyến, 12+ tâm đặc biệt & đường tròn Olympic.",
        "apiIds": [
          "fastgeo-createpoint",
          "fastgeo-createtriangle",
          "fastgeo-createtrianglecenter",
          "fastgeo-intersectlinecircle"
        ],
        "outputs": [
          "number",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "geo-conic",
        "title": "Đường Conic & Phép biến hình",
        "summary": "Elip, Hypebol, Parabol, tiêu điểm, tiệm cận, đường chuẩn và phép dời hình / vị tự / nghịch đảo.",
        "apiIds": [
          "fastgeo-createconic",
          "fastgeo-computeconicfoci",
          "fastgeo-reflect",
          "fastgeo-rotate"
        ],
        "outputs": [
          "number",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "geo-3d",
        "title": "Hình học không gian Oxyz",
        "summary": "Đường thẳng 3D, mặt phẳng, mặt cầu, khoảng cách và góc trong không gian chiếu 2D.",
        "apiIds": [
          "fastgeo-createline3d",
          "fastgeo-createplane",
          "fastgeo-createsphere",
          "fastgeo-intersectplanes"
        ],
        "outputs": [
          "number",
          "svg",
          "scene-ir"
        ]
      }
    ],
    "constraints": [
      "Hình không gian Oxyz xuất ra hình chiếu trục đo 2D trên SceneIR (không phải WebGL tương tác xoay tự do)."
    ],
    "gaps": [
      "Chưa hỗ trợ đa diện tổng quát (mesh STL/OBJ) hay hình học vi phân đường cong tham số 3D."
    ],
    "roadmap": [
      "Chuẩn hóa thêm các scene minh họa mặt cầu/khối đa diện cắt bởi mặt phẳng cho Slide & Video."
    ]
  },
  "examples": [
    {
      "id": "imo-2025-problem-2",
      "title": "Bài toán Hình học IMO 2025 (Bài 2)",
      "summary": "Dựng cấu hình hai đường tròn Omega(M), Gamma(N) cắt nhau tại A, B; đường thẳng MN cắt tại C, D; P là tâm ngoại tiếp ACD; AP cắt lại tại E, F; H là trực tâm PMN. Kiểm chứng đường thẳng qua H song song AP tiếp xúc với đường tròn ngoại tiếp tam giác BEF.",
      "expectedOutput": "isTangent = true (khoảng cách từ tâm (BEF) tới đường thẳng qua H song song AP bằng đúng bán kính R_BEF), kèm bản vẽ SVG đầy đủ các điểm và đường tròn.",
      "tags": [
        "IMO 2025",
        "Hình học phẳng",
        "Đường tròn",
        "Tiếp tuyến"
      ],
      "relatedApiIds": [
        "fastgeo-createCircle",
        "fastgeo-intersectCircles",
        "fastgeo-intersectLineCircle",
        "fastgeo-createTriangleCenter",
        "fastgeo-createParallelLine",
        "fastgeo-createCircleFromPoints",
        "fastgeo-isTangent"
      ],
      "sections": {
        "importsLib": "import {\n  createCircle,\n  createCircleFromPoints,\n  createLine,\n  createParallelLine,\n  createPoint,\n  createTriangle,\n  createTriangleCenter,\n  intersectCircles,\n  intersectLineCircle,\n  isTangent,\n} from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';",
        "computeWithLib": "// Cấu hình hình học IMO 2025 Bài 2 (Trần Quang Hùng):\n// Hai đường tròn Omega(M, 2.2) và Gamma(N, 3.0) cắt nhau tại A, B (r_Omega < r_Gamma).\nconst M = createPoint('M', 0, 0);\nconst N = createPoint('N', 3.2, 0);\nconst Omega = createCircle('Omega', M, 2.2);\nconst Gamma = createCircle('Gamma', N, 3.0);\n\nconst [A] = intersectCircles(Omega, Gamma, { id: 'A', which: 'top' });\nconst [B] = intersectCircles(Omega, Gamma, { id: 'B', otherThan: A });\n\n// Đường thẳng MN cắt Omega tại C và Gamma tại D theo thứ tự C, M, N, D\nconst lineMN = createLine('MN', M, N);\nconst [C] = intersectLineCircle(lineMN, Omega, { id: 'C', which: 'left' });\nconst [D] = intersectLineCircle(lineMN, Gamma, { id: 'D', which: 'right' });\n\n// P là tâm đường tròn ngoại tiếp tam giác ACD\nconst triACD = createTriangle('triACD', A, C, D);\nconst P = createTriangleCenter('P', triACD, 'circumcenter');\n\n// Đường thẳng AP cắt lại Omega tại E và Gamma tại F\nconst lineAP = createLine('AP', A, P);\nconst [E] = intersectLineCircle(lineAP, Omega, { id: 'E', otherThan: A });\nconst [F] = intersectLineCircle(lineAP, Gamma, { id: 'F', otherThan: A });\n\n// H là trực tâm tam giác PMN; đường thẳng qua H song song AP\nconst triPMN = createTriangle('triPMN', P, M, N);\nconst H = createTriangleCenter('H', triPMN, 'orthocenter');\nconst lineTangent = createParallelLine('h', lineAP, H);\n\n// Đường tròn ngoại tiếp tam giác BEF và kiểm chứng tiếp xúc\nconst circleBEF = createCircleFromPoints('circleBEF', B, E, F);\nconst tangentVerified = isTangent(lineTangent, circleBEF);\n\nreturn {\n  P: [Number(P.x.toFixed(6)), Number(P.y.toFixed(6))],\n  E: [Number(E.x.toFixed(6)), Number(E.y.toFixed(6))],\n  F: [Number(F.x.toFixed(6)), Number(F.y.toFixed(6))],\n  H: [Number(H.x.toFixed(6)), Number(H.y.toFixed(6))],\n  circleBEF_center: [Number(circleBEF.center.x.toFixed(6)), Number(circleBEF.center.y.toFixed(6))],\n  circleBEF_radius: Number(circleBEF.radius.toFixed(6)),\n  isTangent: tangentVerified,\n};",
        "computeWithoutLib": "// Giải bài Hình học IMO 2025 Bài 2 bằng JavaScript thuần (0 import)\nfunction dist(p, q) {\n  return Math.hypot(p[0] - q[0], p[1] - q[1]);\n}\n\nfunction intersectCirclePair(c1, r1, c2, r2) {\n  const dx = c2[0] - c1[0];\n  const dy = c2[1] - c1[1];\n  const d = Math.hypot(dx, dy);\n  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);\n  const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));\n  const xm = c1[0] + (a * dx) / d;\n  const ym = c1[1] + (a * dy) / d;\n  const rx = (-dy * h) / d;\n  const ry = (dx * h) / d;\n  const p1 = [xm + rx, ym + ry];\n  const p2 = [xm - rx, ym - ry];\n  return p1[1] >= p2[1] ? [p1, p2] : [p2, p1];\n}\n\nfunction intersectLineWithCircle(p1, p2, center, r) {\n  const dx = p2[0] - p1[0];\n  const dy = p2[1] - p1[1];\n  const fx = p1[0] - center[0];\n  const fy = p1[1] - center[1];\n  const a = dx * dx + dy * dy;\n  const b = 2 * (fx * dx + fy * dy);\n  const c = fx * fx + fy * fy - r * r;\n  const disc = Math.sqrt(Math.max(0, b * b - 4 * a * c));\n  const t1 = (-b - disc) / (2 * a);\n  const t2 = (-b + disc) / (2 * a);\n  return [\n    [p1[0] + t1 * dx, p1[1] + t1 * dy],\n    [p1[0] + t2 * dx, p1[1] + t2 * dy],\n  ];\n}\n\nfunction circumcircle(p1, p2, p3) {\n  const [x1, y1] = p1;\n  const [x2, y2] = p2;\n  const [x3, y3] = p3;\n  const d = 2 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));\n  const s1 = x1 * x1 + y1 * y1;\n  const s2 = x2 * x2 + y2 * y2;\n  const s3 = x3 * x3 + y3 * y3;\n  const cx = (s1 * (y2 - y3) + s2 * (y3 - y1) + s3 * (y1 - y2)) / d;\n  const cy = (s1 * (x3 - x2) + s2 * (x1 - x3) + s3 * (x2 - x1)) / d;\n  return { center: [cx, cy], radius: dist([cx, cy], p1) };\n}\n\nfunction orthocenter(p1, p2, p3) {\n  const cc = circumcircle(p1, p2, p3).center;\n  return [\n    p1[0] + p2[0] + p3[0] - 2 * cc[0],\n    p1[1] + p2[1] + p3[1] - 2 * cc[1],\n  ];\n}\n\nconst M = [0, 0];\nconst N = [3.2, 0];\nconst rOmega = 2.2;\nconst rGamma = 3.0;\n\nconst [A, B] = intersectCirclePair(M, rOmega, N, rGamma);\nconst C = [M[0] - rOmega, 0];\nconst D = [N[0] + rGamma, 0];\nconst P = circumcircle(A, C, D).center;\n\nconst hitsOmega = intersectLineWithCircle(A, P, M, rOmega);\nconst E = dist(hitsOmega[0], A) > 1e-7 ? hitsOmega[0] : hitsOmega[1];\n\nconst hitsGamma = intersectLineWithCircle(A, P, N, rGamma);\nconst F = dist(hitsGamma[0], A) > 1e-7 ? hitsGamma[0] : hitsGamma[1];\n\nconst H = orthocenter(P, M, N);\nconst circleBEF = circumcircle(B, E, F);\n\n// Khoảng cách từ tâm (BEF) đến đường thẳng qua H song song AP\nconst ux = P[0] - A[0];\nconst uy = P[1] - A[1];\nconst lenAP = Math.hypot(ux, uy);\nconst distCenterToLine =\n  Math.abs((circleBEF.center[0] - H[0]) * uy - (circleBEF.center[1] - H[1]) * ux) / lenAP;\nconst isTangent = Math.abs(distCenterToLine - circleBEF.radius) < 1e-9;\n\nreturn {\n  P: [Number(P[0].toFixed(6)), Number(P[1].toFixed(6))],\n  E: [Number(E[0].toFixed(6)), Number(E[1].toFixed(6))],\n  F: [Number(F[0].toFixed(6)), Number(F[1].toFixed(6))],\n  H: [Number(H[0].toFixed(6)), Number(H[1].toFixed(6))],\n  circleBEF_center: [\n    Number(circleBEF.center[0].toFixed(6)),\n    Number(circleBEF.center[1].toFixed(6)),\n  ],\n  circleBEF_radius: Number(circleBEF.radius.toFixed(6)),\n  isTangent,\n};",
        "renderBrowser": "// Kết xuất toàn bộ cấu hình IMO 2025 Bài 2 ra SVG trên trình duyệt\nconst svg = renderSvg(\n  [\n    Omega,\n    Gamma,\n    circleBEF,\n    lineMN,\n    lineAP,\n    lineTangent,\n    M,\n    N,\n    A,\n    B,\n    C,\n    D,\n    P,\n    E,\n    F,\n    H,\n  ],\n  {\n    theme: 'sgk-vietnam',\n    includeBackground: true,\n  }\n);\n\nreturn {\n  isTangent: tangentVerified,\n  P: [Number(P.x.toFixed(4)), Number(P.y.toFixed(4))],\n  H: [Number(H.x.toFixed(4)), Number(H.y.toFixed(4))],\n  circleBEF_radius: Number(circleBEF.radius.toFixed(4)),\n  svg,\n};",
        "fullCode": "import {\n  createCircle,\n  createCircleFromPoints,\n  createLine,\n  createParallelLine,\n  createPoint,\n  createTriangle,\n  createTriangleCenter,\n  intersectCircles,\n  intersectLineCircle,\n  isTangent,\n} from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\n// Cấu hình hình học IMO 2025 Bài 2 (Trần Quang Hùng):\n// Hai đường tròn Omega(M, 2.2) và Gamma(N, 3.0) cắt nhau tại A, B (r_Omega < r_Gamma).\nconst M = createPoint('M', 0, 0);\nconst N = createPoint('N', 3.2, 0);\nconst Omega = createCircle('Omega', M, 2.2);\nconst Gamma = createCircle('Gamma', N, 3.0);\n\nconst [A] = intersectCircles(Omega, Gamma, { id: 'A', which: 'top' });\nconst [B] = intersectCircles(Omega, Gamma, { id: 'B', otherThan: A });\n\n// Đường thẳng MN cắt Omega tại C và Gamma tại D theo thứ tự C, M, N, D\nconst lineMN = createLine('MN', M, N);\nconst [C] = intersectLineCircle(lineMN, Omega, { id: 'C', which: 'left' });\nconst [D] = intersectLineCircle(lineMN, Gamma, { id: 'D', which: 'right' });\n\n// P là tâm đường tròn ngoại tiếp tam giác ACD\nconst triACD = createTriangle('triACD', A, C, D);\nconst P = createTriangleCenter('P', triACD, 'circumcenter');\n\n// Đường thẳng AP cắt lại Omega tại E và Gamma tại F\nconst lineAP = createLine('AP', A, P);\nconst [E] = intersectLineCircle(lineAP, Omega, { id: 'E', otherThan: A });\nconst [F] = intersectLineCircle(lineAP, Gamma, { id: 'F', otherThan: A });\n\n// H là trực tâm tam giác PMN; đường thẳng qua H song song AP\nconst triPMN = createTriangle('triPMN', P, M, N);\nconst H = createTriangleCenter('H', triPMN, 'orthocenter');\nconst lineTangent = createParallelLine('h', lineAP, H);\n\n// Đường tròn ngoại tiếp tam giác BEF và kiểm chứng tiếp xúc\nconst circleBEF = createCircleFromPoints('circleBEF', B, E, F);\nconst tangentVerified = isTangent(lineTangent, circleBEF);\n\n// Kết xuất toàn bộ cấu hình IMO 2025 Bài 2 ra SVG trên trình duyệt\nconst svg = renderSvg(\n  [\n    Omega,\n    Gamma,\n    circleBEF,\n    lineMN,\n    lineAP,\n    lineTangent,\n    M,\n    N,\n    A,\n    B,\n    C,\n    D,\n    P,\n    E,\n    F,\n    H,\n  ],\n  {\n    theme: 'sgk-vietnam',\n    includeBackground: true,\n  }\n);\n\nreturn {\n  isTangent: tangentVerified,\n  P: [Number(P.x.toFixed(4)), Number(P.y.toFixed(4))],\n  H: [Number(H.x.toFixed(4)), Number(H.y.toFixed(4))],\n  circleBEF_radius: Number(circleBEF.radius.toFixed(4)),\n  svg,\n};"
      }
    }
  ],
  "majorGroups": [
    {
      "id": "fastgeo-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastgeo-geo-points-vectors",
          "name": "Điểm, Vector & Hệ tọa độ",
          "description": "Điểm, trung điểm, vector, tích vô hướng/có hướng và tọa độ tỷ cự.",
          "items": [
            {
              "id": "fastgeo-createpoint",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "createPoint",
              "title": "Khởi tạo Điểm 2D/3D, Hình bình hành, Tâm thấu xạ, Poncelet, Johnson & Điểm ngẫu nhiên",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Point"
              },
              "summary": "Tạo điểm từ tọa độ (x, y, z?), hoàn thành hình bình hành ABCD (parallelogram), tâm phối cảnh Desargues (perspectiveCenter), điểm Euler–Poncelet của 4 điểm (poncelet), điểm đồng quy 3 đường tròn Johnson (johnson), hoặc sinh điểm ngẫu nhiên có hạt giống (random).",
              "definition": "Hỗ trợ cả chữ ký truyền tham số createPoint(id, x, y, z?) lẫn object options { id, parallelogram | perspectiveCenter | poncelet | johnson | random }.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPoint(idOrOpts: Identifier | CreatePointOptions, x?, y?, zOrOpts?, opts?): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircle, createPoint, createTriangle, homothety } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst P = createPoint('P', 1, 2);\nconst paraD = createPoint({ id: 'D', parallelogram: [[0, 0], [4, 1], [5, 4]] });\nconst t1 = createTriangle('T1', [0, 0], [4, 0], [1, 3]);\nconst t2 = homothety(t1, [-2, 1], 1.5);\nconst persp = createPoint({ id: 'S', perspectiveCenter: { t1, t2 } });\nconst ponc = createPoint({ id: 'Ponc', poncelet: [[0, 0], [6, 0], [5, 4], [1, 3.5]] });\nconst randPt = createPoint({ id: 'R0', random: { circle: createCircle('C', [0, 0], 5), seed: 42 } });\nreturn {\n  pointP: [P.x, P.y],\n  parallelogramD: [paraD.x, paraD.y],\n  perspectiveCenter: [persp.x, persp.y],\n  poncelet: [ponc.x, ponc.y],\n  randomOnCircle: [randPt.x, randPt.y],\n  svg: renderSvg([t1, t2, persp, ponc, randPt]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createPoint → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createpointcoordinates",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "createPointCoordinates",
              "title": "createPointCoordinates (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "PointCoordinates"
              },
              "summary": "Biểu tượng function thuộc nhóm Điểm, Vector & Hệ tọa độ, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createPointCoordinates } from 'fastgeo';",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPointCoordinates, createTriangle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [6, 0], [2, 4]);\nconst P = createPointCoordinates('P', tri, [1, 2, 1], 'barycentric');\nreturn { coords: [P.x, P.y], svg: renderSvg([tri, P]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createPointCoordinates → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createmidpoint",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "createMidpoint",
              "title": "createMidpoint (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Midpoint"
              },
              "summary": "Biểu tượng function thuộc nhóm Điểm, Vector & Hệ tọa độ, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createMidpoint } from 'fastgeo';",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createMidpoint, createPoint } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst A = createPoint('A', -2, 0);\nconst B = createPoint('B', 6, 4);\nconst M = createMidpoint('M', A, B);\nreturn { midpoint: [M.x, M.y], svg: renderSvg([A, B, M]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createMidpoint → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createdividesegment",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "createDivideSegment",
              "title": "createDivideSegment (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "DivideSegment"
              },
              "summary": "Biểu tượng function thuộc nhóm Điểm, Vector & Hệ tọa độ, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createDivideSegment } from 'fastgeo';",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createDivideSegment, createPoint } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst P = createPoint('P', 0, 0);\nconst Q = createPoint('Q', 9, 3);\nconst D = createDivideSegment('D', P, Q, 1 / 3);\nreturn { point: [D.x, D.y], svg: renderSvg([P, Q, D]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createDivideSegment → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createconjugatepoint",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "createConjugatePoint",
              "title": "Điểm liên hợp & điểm cực (đẳng giác, đẳng cự, điều hòa, cực cô-nic/mặt cầu, Terquem)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "ConjugatePoint"
              },
              "summary": "Tính điểm liên hợp đẳng giác, đẳng cự, liên hợp điều hòa, điểm cực của đường thẳng qua đường tròn/cô-nic, cực của mặt phẳng qua mặt cầu và điểm Terquem.",
              "definition": "Hỗ trợ isogonal, isotomic, cyclocevian / terquem-point đối với tam giác; harmonic đối với 3 điểm; pole đối với đường tròn, cô-nic (2D) và mặt cầu + mặt phẳng (3D).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createConjugatePoint(id: Identifier, target: ConjugateTarget, conjugateType: ConjugateKind, options?: { meta? }): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createConic, createConjugatePoint, createLine, createPlane, createSphere, createTriangle, createTriangleCenter } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [6, 0], [2, 4]);\nconst G = createTriangleCenter('G', tri, 'centroid');\nconst K = createConjugatePoint('K', { triangle: tri, point: G }, 'isogonal');\nconst ell = createConic({ id: 'E', conicType: 'ellipse', semiMajor: 5, semiMinor: 3 });\nconst polarLine = createLine('d', [2.5, -3], [2.5, 3]);\nconst conicPole = createConjugatePoint('P_conic', { conic: ell, line: polarLine }, 'pole');\nconst sph = createSphere('S', [1, 2, 3], 4);\nconst pl = createPlane({ id: 'Pl', polarOf: { sphere: sph, point: [1, 2, 11] } });\nconst spherePole = createConjugatePoint('P_sph', { sphere: sph, plane: pl }, 'pole');\nreturn {\n  isogonalOfG: [K.x, K.y],\n  conicPole: [conicPole.x, conicPole.y],\n  spherePole: [spherePole.x, spherePole.y, spherePole.z],\n  svg: renderSvg([tri, G, K, ell, polarLine, conicPole]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createConjugatePoint → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createvector",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "createVector",
              "title": "createVector (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Vector"
              },
              "summary": "Biểu tượng function thuộc nhóm Điểm, Vector & Hệ tọa độ, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createVector } from 'fastgeo';",
                "parameters": [],
                "returnType": "VectorEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createVector } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst v = createVector('v1', 3, 4, { origin: [1, 1] });\nreturn { dx: v.dx, dy: v.dy, magnitude: v.magnitude, svg: renderSvg([v]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createVector → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computedotproduct",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "computeDotProduct",
              "title": "Tích vô hướng hai vectơ (Oxy / Oxyz)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "DotProduct"
              },
              "summary": "Tính tích vô hướng u . v = dx1*dx2 + dy1*dy2 (+ dz1*dz2) từ hai VectorEntity hoặc bộ tọa độ 2D/3D.",
              "definition": "Hỗ trợ cả vectơ 2D trong Oxy và vectơ 3D trong Oxyz.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeDotProduct(u: VectorInput, v: VectorInput): MathValue",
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
              "exampleCode": "import { computeDotProduct, createVector } from 'fastgeo';\n\nconst u = createVector('u', 1, 2, -1);\nconst v = createVector('v', 3, -1, 4);\nreturn {\n  dot3D: computeDotProduct(u, v).value,\n  dotOrthogonal2D: computeDotProduct([3, 4], [-4, 3]).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computecrossproduct",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "computeCrossProduct",
              "title": "Tích có hướng hai vectơ trong không gian Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "CrossProduct"
              },
              "summary": "Tính tích có hướng [u, v] = u x v trả về VectorEntity 3D trực giao với cả hai vectơ.",
              "definition": "Dùng để tìm vectơ pháp tuyến mặt phẳng, diện tích hình bình hành/tam giác trong Oxyz.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeCrossProduct(u: VectorInput, v: VectorInput, options?: CrossProductOptions): VectorEntity",
                "parameters": [],
                "returnType": "VectorEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeCrossProduct, createVector, getValue } from 'fastgeo';\n\nconst u = createVector('u', 1, 2, -1);\nconst v = createVector('v', 3, -1, 4);\nconst w = computeCrossProduct(u, v, { id: 'uxv' });\nreturn {\n  dx: w.dx,\n  dy: w.dy,\n  dz: w.dz,\n  magnitude: getValue(w, 'length').value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: VectorEntity (metrics) bất biến."
            },
            {
              "id": "fastgeo-computetripleproduct",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "computeTripleProduct",
              "title": "Tích hỗn tạp ba vectơ [u, v] . w trong Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TripleProduct"
              },
              "summary": "Tính định thức cấp ba [u, v] . w để kiểm tra đồng phẳng và tính thể tích khối không gian.",
              "definition": "Trả về MathValue có dấu; bằng 0 khi và chỉ khi ba vectơ đồng phẳng.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTripleProduct(u: VectorInput, v: VectorInput, w: VectorInput): MathValue",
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
              "exampleCode": "import { computeTripleProduct, createVector } from 'fastgeo';\n\nconst u = createVector('u', 1, 2, -1);\nconst v = createVector('v', 3, -1, 4);\nconst w = [2, 1, 5];\nreturn {\n  tripleProduct: computeTripleProduct(u, v, w).value,\n  coplanarCheck: computeTripleProduct([1, 0, 0], [0, 1, 0], [2, 3, 0]).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-frombarycentric",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "fromBarycentric",
              "title": "Dựng điểm từ tọa độ tỷ cự (u : v : w)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "fromBarycentric"
              },
              "summary": "Hàm ngược của toBarycentric: tạo điểm từ tọa độ tỷ cự đối với tam giác (chuẩn hóa theo u+v+w).",
              "definition": "P = (uA + vB + wC) / (u + v + w). Báo lỗi nếu u+v+w = 0 (điểm vô cực).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fromBarycentric(id: Identifier, triangle: TriangleEntity, u: number, v: number, w: number, options?: { meta? }): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPoint, createTriangle, fromBarycentric, toBarycentric } from 'fastgeo';\n\nconst tri = createTriangle('T', createPoint('A', 0, 0), createPoint('B', 6, 0), createPoint('C', 0, 3));\nconst G = fromBarycentric('G', tri, 1, 1, 1);\nreturn { centroid: [G.x, G.y], back: toBarycentric(tri, G) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PointEntity (metrics) bất biến."
            },
            {
              "id": "fastgeo-tobarycentric",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "toBarycentric",
              "title": "toBarycentric (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "toBarycentric"
              },
              "summary": "Biểu tượng function thuộc nhóm Điểm, Vector & Hệ tọa độ, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toBarycentric } from 'fastgeo';",
                "parameters": [],
                "returnType": "readonly [number, number, number]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly [number, number, number]",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createTriangle, toBarycentric } from 'fastgeo';\n\nconst tri = createTriangle('ABC', [0, 0], [6, 0], [0, 6]);\nconst bary = toBarycentric(tri, [2, 2]);\nreturn { barycentric: bary };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly [number, number, number] (metrics) bất biến."
            },
            {
              "id": "fastgeo-projectpointonline",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "projectPointOnLine",
              "title": "Hình chiếu vuông góc của điểm lên đường thẳng",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "projectPointOnLine"
              },
              "summary": "Trả về PointEntity là chân đường vuông góc hạ từ một điểm xuống đường thẳng (giữ nguyên z).",
              "definition": "Chiếu trực giao điểm P lên đường thẳng d trong mặt phẳng XY; chuẩn hóa theo a²+b² nên dùng được với đường thẳng chưa chuẩn hóa.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "projectPointOnLine(id: Identifier, point: PointInput, line: LineEntity, options?: { meta? }): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, createPoint, projectPointOnLine } from 'fastgeo';\n\nconst line = createLine('d', createPoint('A', 0, 0), createPoint('B', 4, 0));\nconst H = projectPointOnLine('H', [1.5, 3], line);\nreturn { x: H.x, y: H.y };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PointEntity (metrics) bất biến."
            },
            {
              "id": "fastgeo-ispointonsegment",
              "groupId": "fastgeo-geo-points-vectors",
              "name": "isPointOnSegment",
              "title": "Kiểm tra điểm thuộc đoạn thẳng (hỗ trợ strict & segmentLine)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "PointOnSegment"
              },
              "summary": "Trả về true nếu điểm nằm trên đoạn thẳng ab (2D/3D); hỗ trợ { strict: true } để loại trừ 2 đầu mút hoặc nhận segmentLine.",
              "definition": "Điểm thuộc đoạn khi khoảng cách tới đoạn ≤ tolerance; với strict = true yêu cầu điểm nằm thực sự ở phần trong đoạn (cách hai đầu mút > tolerance).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isPointOnSegment(point: PointInput, aOrSegment: PointInput | LineEntity, bOrOptions?: PointInput | number | InsideOptions, toleranceOrOptions?: number | InsideOptions): boolean",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createLine, isPointOnSegment } from 'fastgeo';\n\nconst seg = createLine('AB', [0, 0], [4, 0], { segment: true });\nreturn {\n  onEndpoint: isPointOnSegment([0, 0], [0, 0], [4, 0]),\n  strictInterior: isPointOnSegment([0, 0], [0, 0], [4, 0], { strict: true }),\n  onSegEntity: isPointOnSegment([2, 0], seg, { strict: true }),\n  pastEnd: isPointOnSegment([5, 0], [0, 0], [4, 0]),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            }
          ]
        },
        {
          "id": "fastgeo-geo-lines",
          "name": "Đường thẳng, Quan hệ & Giao điểm",
          "description": "Đường thẳng, song song, vuông góc, trung trực, phân giác và giao điểm.",
          "items": [
            {
              "id": "fastgeo-createline",
              "groupId": "fastgeo-geo-lines",
              "name": "createLine",
              "title": "Khởi tạo đường thẳng 2D/3D (hệ số góc, đoạn chắn, góc, pháp tuyến, song song/vuông góc)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Line"
              },
              "summary": "Tạo LineEntity theo 2 điểm, phương trình tổng quát, slope+intercept, intercepts, horizontal/vertical, angle, normal, parallelTo hoặc perpTo (2D & 3D).",
              "definition": "Hỗ trợ cả đường thẳng Oxy và đoạn/đường thẳng Oxyz khi đầu vào có tọa độ z hoặc tham chiếu đường 3D.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createLine(options: CreateLineOptions) | createLine(id, p1, p2, options?)",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, isPerpendicular } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst lSlope = createLine({ id: 'd1', slope: 1, intercept: 1 });\nconst lInt = createLine({ id: 'd2', intercepts: [4, 4] });\nconst lVert = createLine({ id: 'd3', vertical: 2 });\nconst lHoriz = createLine({ id: 'd4', horizontal: 3 });\nreturn {\n  slopeEq: [lSlope.a, lSlope.b, lSlope.c],\n  interceptEq: [lInt.a, lInt.b, lInt.c],\n  orthogonalAxes: isPerpendicular(lVert, lHoriz),\n  svg: renderSvg([lSlope, lInt, lVert, lHoriz]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createLine → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createparallelline",
              "groupId": "fastgeo-geo-lines",
              "name": "createParallelLine",
              "title": "Đường thẳng song song qua một điểm",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "ParallelLine"
              },
              "summary": "Dựng đường thẳng đi qua điểm P và song song với đường thẳng cho trước.",
              "definition": "Lấy vectơ chỉ phương (-b, a) của đường thẳng ax + by + c = 0 để dựng đường thẳng song song đi qua P.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createParallelLine(id: Identifier, line: LineEntity, throughPoint: PointInput, options?: { meta? }): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, createParallelLine, createPoint, isParallel } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst d = createLine('d', [-2, -1], [4, 2]);\nconst P = createPoint('P', 0, 3);\nconst par = createParallelLine('par', d, P);\nreturn {\n  parallel: isParallel(d, par),\n  equation: [par.a, par.b, par.c],\n  svg: renderSvg([d, P, par]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createParallelLine → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createperpendicularline",
              "groupId": "fastgeo-geo-lines",
              "name": "createPerpendicularLine",
              "title": "Đường vuông góc qua điểm (2D) & Đường vuông góc chung của hai đường chéo nhau (3D)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "PerpendicularLine"
              },
              "summary": "Dựng đường thẳng đi qua P vuông góc với đường thẳng d, hoặc dựng đoạn/đường vuông góc chung H1H2 cho hai đường thẳng chéo nhau trong không gian Oxyz.",
              "definition": "Khi truyền hai LineEntity (l1, l2), tự động tìm hai chân vuông góc chung H1 ∈ l1, H2 ∈ l2 (với p1 = H1, p2 = H2, mặc định segment = true).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPerpendicularLine(id: Identifier, line1: LineEntity, throughPointOrLine2: PointInput | LineEntity, options?): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { computeDistance, createLine, createLine3D, createPerpendicularLine, isPerpendicular } from 'fastgeo';\n\nconst d = createLine('d', [0, 0], [4, 2]);\nconst perp2d = createPerpendicularLine('p2d', d, [1, 4]);\nconst l1 = createLine3D('l1', [0, 0, 0], [1, 0, 0]);\nconst l2 = createLine3D('l2', [0, 0, 5], [0, 1, 0]);\nconst commonPerp = createPerpendicularLine('H1H2', l1, l2);\nreturn {\n  perp2d: [perp2d.a, perp2d.b, perp2d.c],\n  footH1: [commonPerp.p1.x, commonPerp.p1.y, commonPerp.p1.z],\n  footH2: [commonPerp.p2.x, commonPerp.p2.y, commonPerp.p2.z],\n  commonPerpLength: computeDistance(commonPerp.p1, commonPerp.p2).value,\n  skewDistance: computeDistance(l1, l2).value,\n  orthogonalToBoth: isPerpendicular(commonPerp, l1) && isPerpendicular(commonPerp, l2),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LineEntity (json) bất biến."
            },
            {
              "id": "fastgeo-createperpendicularbisector",
              "groupId": "fastgeo-geo-lines",
              "name": "createPerpendicularBisector",
              "title": "Đường trung trực của đoạn thẳng",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "PerpendicularBisector"
              },
              "summary": "Dựng đường thẳng vuông góc với đoạn AB tại trung điểm của nó (hỗ trợ LineEntity hoặc 2 điểm).",
              "definition": "Hỗ trợ cả hai dạng gọi: createPerpendicularBisector(id, line) và createPerpendicularBisector(id, p1, p2).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPerpendicularBisector(id: Identifier, p1OrLine: PointInput | LineEntity, p2OrOpts?: PointInput | { meta? }, options?: { meta? }): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, createPerpendicularBisector, isPerpendicular } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst AB = createLine('AB', [-3, 0], [3, 2], { segment: true });\nconst bis = createPerpendicularBisector('d', AB);\nreturn {\n  perpendicular: isPerpendicular(AB, bis),\n  midpoint: [bis.p1.x, bis.p1.y],\n  svg: renderSvg([AB, bis]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createPerpendicularBisector → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createanglebisector",
              "groupId": "fastgeo-geo-lines",
              "name": "createAngleBisector",
              "title": "Phân giác góc 3 điểm hoặc 2 đường thẳng cắt nhau",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "AngleBisector"
              },
              "summary": "Dựng đường phân giác trong/ngoài qua 3 điểm (hoặc góc ở đỉnh) và dựng phân giác góc tạo bởi 2 đường thẳng cắt nhau (2D hoặc 3D đồng phẳng).",
              "definition": "Với 2 đường thẳng cắt nhau, hỗ trợ chọn nhánh which (\"first\" | \"second\" | 1 | 2 | \"acute\" | \"obtuse\") và external.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createAngleBisector(id, p1OrL1, vOrL2, p2OrOpts?, options?): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createAngleBisector, createLine } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst l1 = createLine('l1', [0, 0], [4, 1]);\nconst l2 = createLine('l2', [0, 0], [1, 4]);\nconst bisAcute = createAngleBisector('bAcute', l1, l2, { which: 'acute' });\nconst bisObtuse = createAngleBisector('bObtuse', l1, l2, { which: 'obtuse' });\nreturn {\n  acuteSlope: bisAcute.slope,\n  obtuseSlope: bisObtuse.slope,\n  svg: renderSvg([l1, l2, bisAcute, bisObtuse]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createAngleBisector → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createanglebisectorfoot",
              "groupId": "fastgeo-geo-lines",
              "name": "createAngleBisectorFoot",
              "title": "Chân đường phân giác trong và ngoài",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "AngleBisectorFoot"
              },
              "summary": "Xác định chân đường phân giác trong hoặc ngoài kẻ từ một đỉnh xuống đường thẳng cạnh đối diện.",
              "definition": "Hỗ trợ truyền TriangleEntity với { vertex, external } hoặc 3 điểm (A, B, C) với B là đỉnh góc và chân đường phân giác nằm trên đường thẳng AC.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createAngleBisectorFoot(id: Identifier, triangle: TriangleEntity, options?: { vertex?: \"A\"|\"B\"|\"C\"; external?: boolean; meta? }): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createAngleBisectorFoot, createLine, createTriangle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [4, 0], [0, 3]);\nconst [A] = tri.vertices;\nconst Da = createAngleBisectorFoot('Da', tri, { vertex: 'A' });\nconst DaExt = createAngleBisectorFoot('Da_ext', tri, { vertex: 'A', external: true });\nconst segIn = createLine('ADa', A, Da, { segment: true });\nreturn {\n  internal: [Da.x, Da.y],\n  external: [DaExt.x, DaExt.y],\n  svg: renderSvg([tri, segIn, Da, DaExt]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createAngleBisectorFoot → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-intersectlines",
              "groupId": "fastgeo-geo-lines",
              "name": "intersectLines",
              "title": "Giao điểm của hai đường thẳng / đoạn thẳng / tia (2D & 3D)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "intersectLines"
              },
              "summary": "Tìm giao điểm duy nhất của hai đường thẳng, đoạn thẳng hoặc tia 2D/3D theo domain = \"line\" | \"segment\" | \"ray\".",
              "definition": "Giải hệ phương trình 2D hoặc giao đồng phẳng 3D; báo lỗi COMPUTATION_FAILED nếu song song, chéo nhau hoặc ngoài miền đoạn/tia.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "intersectLines(id: Identifier, l1: LineEntity, l2: LineEntity, options?: { domain?; domain1?; domain2?; tolerance?; meta? }): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, intersectLines } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst l1 = createLine('d1', [0, 0], [4, 4], { segment: true });\nconst l2 = createLine('d2', [0, 4], [4, 0], { segment: true });\nconst M = intersectLines('M', l1, l2, { domain: 'segment' });\nreturn { intersection: [M.x, M.y], svg: renderSvg([l1, l2, M]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của intersectLines → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-isparallel",
              "groupId": "fastgeo-geo-lines",
              "name": "isParallel",
              "title": "isParallel (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Parallel"
              },
              "summary": "Biểu tượng function thuộc nhóm Đường thẳng, Quan hệ & Giao điểm, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isParallel } from 'fastgeo';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createLine, isParallel } from 'fastgeo';\n\nconst l1 = createLine('L1', [0, 1], [3, 3]);\nconst l2 = createLine('L2', [0, -2], [6, 2]);\nreturn { parallel: isParallel(l1, l2) };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-isperpendicular",
              "groupId": "fastgeo-geo-lines",
              "name": "isPerpendicular",
              "title": "isPerpendicular (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Perpendicular"
              },
              "summary": "Biểu tượng function thuộc nhóm Đường thẳng, Quan hệ & Giao điểm, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isPerpendicular } from 'fastgeo';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createLine, isPerpendicular } from 'fastgeo';\n\nconst l1 = createLine('L1', [0, 0], [2, 4]);\nconst l2 = createLine('L2', [0, 0], [-4, 2]);\nreturn { perpendicular: isPerpendicular(l1, l2) };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-iscollinear",
              "groupId": "fastgeo-geo-lines",
              "name": "isCollinear",
              "title": "Kiểm tra ≥ 3 điểm thẳng hàng (2D & 3D)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Collinear"
              },
              "summary": "Kiểm tra bộ 3 điểm trở lên (truyền rời rạc hoặc dạng mảng PointInput[]) có thẳng hàng trong sai số tolerance hay không.",
              "definition": "Tính khoảng cách trực giao lớn nhất từ các điểm tới đường thẳng nối cặp điểm xa nhất trong không gian 2D/3D.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isCollinear(points: readonly PointInput[], tolerance?: number): boolean | isCollinear(p1, p2, p3, ...rest): boolean",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isCollinear } from 'fastgeo';\n\nreturn {\n  fourPoints2D: isCollinear([0, 0], [1, 1], [2, 2], [5, 5]),\n  points3D: isCollinear([[0, 0, 0], [1, 2, 3], [2, 4, 6], [-1, -2, -3]]),\n  nonCollinear: isCollinear([0, 0], [2, 0], [4, 0.2]),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-isconcurrent",
              "groupId": "fastgeo-geo-lines",
              "name": "isConcurrent",
              "title": "Kiểm tra ≥ 3 đường thẳng đồng quy (2D & 3D)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Concurrent"
              },
              "summary": "Kiểm tra 3 đường thẳng trở lên có cùng đi qua một điểm chung trong 2D hoặc Oxyz (bao gồm xử lý đường trùng nhau và đường chéo nhau).",
              "definition": "Xác định giao điểm từ cặp đường thẳng có góc xen lớn nhất rồi đo khoảng cách cực đại tới các đường còn lại.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isConcurrent(lines: readonly LineEntity[], tolerance?: number): boolean | isConcurrent(l1, l2, l3, ...rest): boolean",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createLine, createLine3D, isConcurrent } from 'fastgeo';\n\nconst l1 = createLine('l1', [0, 0], [2, 2]);\nconst l2 = createLine('l2', [0, 2], [2, 0]);\nconst l3 = createLine('l3', [1, 0], [1, 5]);\nconst l4 = createLine('l4', [0, 1], [5, 1]);\nconst d3a = createLine3D('a', [1, 1, 1], [1, 0, 0]);\nconst d3b = createLine3D('b', [1, 1, 1], [0, 1, 0]);\nconst d3c = createLine3D('c', [1, 1, 1], [0, 0, 1]);\nreturn {\n  fourLines2D: isConcurrent(l1, l2, l3, l4),\n  threeLines3D: isConcurrent(d3a, d3b, d3c),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-isinside",
              "groupId": "fastgeo-geo-lines",
              "name": "isInside",
              "title": "Kiểm tra điểm nằm trong miền hình học (hỗ trợ strict & đa giác 2D/3D)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Inside"
              },
              "summary": "Kiểm tra điểm nằm trong hình tròn, tam giác, mặt cầu, hình elip hoặc đa giác; hỗ trợ { strict: true } để loại trừ biên.",
              "definition": "Mặc định tính cả biên (khoảng cách ra ngoài ≤ tolerance); khi bật strict = true yêu cầu điểm nằm chặt bên trong miền.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isInside(point: PointInput, region: CircleEntity | TriangleEntity | SphereEntity | ConicEntity | readonly PointInput[], toleranceOrOptions?: number | InsideOptions): boolean",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createCircle, createSphere, isInside } from 'fastgeo';\n\nconst disk = createCircle('D', [0, 0], 5);\nconst sph = createSphere('S', [0, 0, 0], 5);\nconst square = [[0, 0], [4, 0], [4, 4], [0, 4]];\nreturn {\n  onCircleBoundary: isInside([5, 0], disk),\n  strictCircleBoundary: isInside([5, 0], disk, { strict: true }),\n  strictSphereInside: isInside([3, 0, 0], sph, { strict: true }),\n  strictSquareInside: isInside([2, 2], square, { strict: true }),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-computesweep",
              "groupId": "fastgeo-geo-lines",
              "name": "computeSweep",
              "title": "computeSweep (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "Sweep"
              },
              "summary": "Biểu tượng function thuộc nhóm Đường thẳng, Quan hệ & Giao điểm, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSweep } from 'fastgeo';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeSweep } from 'fastgeo';\n\nconst rows = computeSweep((t) => ({ radius: t, area: Math.PI * t * t }), [1, 4], 4);\nreturn { steps: rows.length, lastArea: rows[rows.length - 1].value.area };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastgeo-geo-triangles",
          "name": "Tam giác & Điểm/Đường Đặc biệt",
          "description": "Tâm tam giác, đường cao, trung tuyến, đường thẳng Euler/Simson và điểm đặc biệt.",
          "items": [
            {
              "id": "fastgeo-createtriangle",
              "groupId": "fastgeo-geo-triangles",
              "name": "createTriangle",
              "title": "Khởi tạo tam giác & Tam giác đối cực (polarOf)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Triangle"
              },
              "summary": "Tạo TriangleEntity từ 3 điểm 2D/3D hoặc dựng tam giác đối cực (polar triangle) của tam giác cho trước qua đường tròn hoặc cô-nic.",
              "definition": "Với { polarOf: { triangle, wrt } }, ba đỉnh của tam giác mới lần lượt là điểm cực của 3 đường thẳng cạnh BC, CA, AB qua đường tròn hoặc cô-nic.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createTriangle(id, A, B, C, opts?) | createTriangle({ id, vertices?, polarOf?, meta? }): TriangleEntity",
                "parameters": [],
                "returnType": "TriangleEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "TriangleEntity",
                "fields": [
                  {
                    "name": "vertices",
                    "type": "readonly [PointEntity, PointEntity, PointEntity]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircle, createTriangle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [2, 1], [-1, 3], [0, -2]);\nconst c = createCircle('O', [0, 0], 2);\nconst polarTri = createTriangle({ id: 'Polar', polarOf: { triangle: tri, wrt: c } });\nreturn {\n  vertices: polarTri.vertices.map((v) => [Number(v.x.toFixed(3)), Number(v.y.toFixed(3))]),\n  svg: renderSvg([c, tri, polarTri]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createTriangle → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createrealizedtriangle",
              "groupId": "fastgeo-geo-triangles",
              "name": "createRealizedTriangle",
              "title": "Hiện thực hóa tam giác từ các ràng buộc cạnh & góc (SSS, SAS, ASA/AAS)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "RealizedTriangle"
              },
              "summary": "Dựng TriangleEntity từ độ dài 3 cạnh (a, b, c) hoặc object cấu hình hỗ trợ SAS, ASA/AAS, tam giác đều, anchor, góc xoay (rad/deg) và hướng đỉnh (ccw/cw).",
              "definition": "Hỗ trợ cả signature cổ điển createRealizedTriangle(id, a, b, c) và overload RealizeTriangleSpec với { sides | equilateral | b, c, angleA | a, angleB, angleC, unit, anchor, rotation, orientation }.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createRealizedTriangle(id, a, b, c, opts?) | createRealizedTriangle(options: Omit<RealizeTriangleSpec, \"kind\" | \"register\">): TriangleEntity",
                "parameters": [],
                "returnType": "TriangleEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TriangleEntity",
                "fields": [
                  {
                    "name": "vertices",
                    "type": "readonly [PointEntity, PointEntity, PointEntity]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { computeArea, computeTriangleSides, createRealizedTriangle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tSAS = createRealizedTriangle({ id: 'TSAS', b: 4, c: 3, angleA: 90, unit: 'deg' });\nconst tASA = createRealizedTriangle({\n  id: 'TASA',\n  a: 5,\n  angleB: 60,\n  angleC: 60,\n  unit: 'deg',\n  anchor: [5, 0],\n});\nreturn {\n  sasArea: computeArea(tSAS).value,\n  asaSides: computeTriangleSides(tASA).map((s) => Number(s.value.toFixed(3))),\n  svg: renderSvg([tSAS, tASA]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createRealizedTriangle → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-solverighttriangle",
              "groupId": "fastgeo-geo-triangles",
              "name": "solveRightTriangle",
              "title": "Giải hệ thức lượng trong tam giác vuông",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "solve",
                "targetObject": "RightTriangle"
              },
              "summary": "Giải toàn bộ cạnh huyền a, hai cạnh góc vuông b, c, đường cao h, hình chiếu b', c', góc nhọn, diện tích và chu vi.",
              "definition": "Nhận vào TriangleEntity vuông hoặc bất kỳ cặp thông số độc lập nào (b, c), (a, h), (h, bPrime), (a, angleB), v.v.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveRightTriangle(input: TriangleEntity | RightTriangleInput): RightTriangleMetrics",
                "parameters": [],
                "returnType": "RightTriangleMetrics"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RightTriangleMetrics",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'right-triangle-metrics'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveRightTriangle } from 'fastgeo';\n\nconst sol = solveRightTriangle({ h: 4.8, bPrime: 3.6 });\nreturn {\n  a: sol.a.value,\n  b: sol.b.value,\n  c: sol.c.value,\n  cPrime: sol.cPrime.value,\n  area: sol.area.value,\n  perimeter: sol.perimeter.value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RightTriangleMetrics (metrics) bất biến."
            },
            {
              "id": "fastgeo-createtrianglecenter",
              "groupId": "fastgeo-geo-triangles",
              "name": "createTriangleCenter",
              "title": "Các tâm đặc biệt của tam giác (cơ bản & HSG/Olympic)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "TriangleCenter"
              },
              "summary": "Dựng trọng tâm, tâm ngoại tiếp, nội tiếp, trực tâm, tâm 9 điểm, Lemoine, Gergonne, Nagel, Feuerbach, Fermat, Spieker, Bevan, Brocard, Schiffler, Kosnita, Steiner, Tarry, Taylor, Isodynamic 1/2, Terquem, Musselman và Johnson.",
              "definition": "Hỗ trợ đầy đủ bộ TriangleCenterKind chuẩn hình học phẳng và Olympic Toán (bao gồm X(15)/X(16), X(495), X(1157), Terquem, Taylor).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createTriangleCenter(id: Identifier, triangle: TriangleEntity, centerType: TriangleCenterKind, options?: { vertex?: TriangleVertexKind; point?: PointInput; meta? }): PointEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createTriangle, createTriangleCenter } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [8, 0], [2.5, 5.5]);\nconst S1 = createTriangleCenter('S1', tri, 'isodynamic-1');\nconst S2 = createTriangleCenter('S2', tri, 'isodynamic-2');\nconst Tay = createTriangleCenter('Tay', tri, 'taylor');\nconst Ter = createTriangleCenter('Ter', tri, 'terquem');\nconst Mus = createTriangleCenter('Mus', tri, 'musselman');\nconst Jon = createTriangleCenter('Jon', tri, 'johnson');\nreturn {\n  isodynamic1: [S1.x, S1.y],\n  isodynamic2: [S2.x, S2.y],\n  taylor: [Tay.x, Tay.y],\n  terquemOfG: [Ter.x, Ter.y],\n  musselman: [Mus.x, Mus.y],\n  johnsonMidpoint: [Jon.x, Jon.y],\n  svg: renderSvg([tri, S1, Tay, Mus, Jon]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createTriangleCenter → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createmedian",
              "groupId": "fastgeo-geo-triangles",
              "name": "createMedian",
              "title": "Đường trung tuyến của tam giác",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Median"
              },
              "summary": "Dựng đoạn/đường trung tuyến nối một đỉnh của tam giác với trung điểm cạnh đối diện.",
              "definition": "Mặc định chọn đỉnh A và segment = true; có thể truyền { vertex: \"A\"|\"B\"|\"C\", segment?: boolean }.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createMedian(id: Identifier, triangle: TriangleEntity, options?: { vertex?: \"A\"|\"B\"|\"C\"; segment?: boolean; meta? }): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMedian, createTriangle, createTriangleCenter, getValue, isConcurrent } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [6, 0], [2, 4]);\nconst mA = createMedian('mA', tri, { vertex: 'A' });\nconst mB = createMedian('mB', tri, { vertex: 'B' });\nconst mC = createMedian('mC', tri, { vertex: 'C' });\nconst G = createTriangleCenter('G', tri, 'centroid');\nreturn {\n  lengthA: getValue(mA, 'length').value,\n  concurrent: isConcurrent(mA, mB, mC),\n  svg: renderSvg([tri, mA, mB, mC, G]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createMedian → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createaltitude",
              "groupId": "fastgeo-geo-triangles",
              "name": "createAltitude",
              "title": "Đường cao của tam giác",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Altitude"
              },
              "summary": "Dựng đoạn/đường cao hạ từ một đỉnh vuông góc xuống đường thẳng cạnh đối diện.",
              "definition": "Tính chân đường cao bằng phép chiếu vuông góc và nối với đỉnh; ba đường cao đồng quy tại trực tâm H.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createAltitude(id: Identifier, triangle: TriangleEntity, options?: { vertex?: \"A\"|\"B\"|\"C\"; segment?: boolean; meta? }): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createAltitude, createTriangle, createTriangleCenter, getValue, isConcurrent } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [6, 0], [2, 4]);\nconst hA = createAltitude('hA', tri, { vertex: 'A' });\nconst hB = createAltitude('hB', tri, { vertex: 'B' });\nconst hC = createAltitude('hC', tri, { vertex: 'C' });\nconst H = createTriangleCenter('H', tri, 'orthocenter');\nreturn {\n  ha: getValue(hA, 'length').value,\n  concurrent: isConcurrent(hA, hB, hC),\n  svg: renderSvg([tri, hA, hB, hC, H]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createAltitude → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createmidsegment",
              "groupId": "fastgeo-geo-triangles",
              "name": "createMidsegment",
              "title": "Đường trung bình tam giác và hình thang",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Midsegment"
              },
              "summary": "Dựng đoạn nối trung điểm hai cạnh bên của tam giác (đối diện vertex) hoặc của hình thang ABCD (đáy AB, CD).",
              "definition": "Với tam giác: createMidsegment(id, tri, { vertex }). Với hình thang/tứ giác ABCD: createMidsegment(id, A, B, C, D) nối trung điểm AD và BC.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createMidsegment(id: Identifier, triangleOrA: TriangleEntity | PointInput, ...): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, createMidsegment, createTriangle, getValue, isParallel } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [6, 0], [2, 4]);\nconst mn = createMidsegment('MN', tri, { vertex: 'C' });\nconst trapMid = createMidsegment('EF', [-4, 2], [-2, 2], [-1, 0], [-5, 0]);\nreturn {\n  parallelToAB: isParallel(mn, createLine('AB', [0, 0], [6, 0])),\n  triangleMidLength: getValue(mn, 'length').value,\n  trapezoidMidLength: getValue(trapMid, 'length').value,\n  svg: renderSvg([tri, mn, trapMid]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createMidsegment → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createsymmedianfoot",
              "groupId": "fastgeo-geo-triangles",
              "name": "createSymmedianFoot",
              "title": "Chân đường đối trung của tam giác",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "SymmedianFoot"
              },
              "summary": "Xác định chân đường đối trung kẻ từ một đỉnh xuống cạnh đối diện theo tọa độ tỷ cự (b² : c²).",
              "definition": "Đường đối trung là ảnh đối xứng đẳng giác của đường trung tuyến; chân đường đối trung từ A lên BC có tọa độ tỷ cự (0 : b² : c²).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createSymmedianFoot(id: Identifier, triangle: TriangleEntity, options?: { vertex?: \"A\"|\"B\"|\"C\"; meta? }): PointEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, createSymmedianFoot, createTriangle, createTriangleCenter } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [5, 0], [1.5, 4]);\nconst [A] = tri.vertices;\nconst Ka = createSymmedianFoot('Ka', tri, { vertex: 'A' });\nconst K = createTriangleCenter('K', tri, 'symmedian');\nconst sym = createLine('AKa', A, Ka, { segment: true });\nreturn {\n  symmedianFoot: [Ka.x, Ka.y],\n  lemoinePoint: [K.x, K.y],\n  svg: renderSvg([tri, sym, K, Ka]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createSymmedianFoot → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createtriangletouchpoint",
              "groupId": "fastgeo-geo-triangles",
              "name": "createTriangleTouchpoint",
              "title": "Tiếp điểm đường tròn nội tiếp và bàng tiếp",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "TriangleTouchpoint"
              },
              "summary": "Tìm tiếp điểm của đường tròn nội tiếp hoặc đường tròn bàng tiếp với một cạnh (hoặc đường thẳng kéo dài cạnh) của tam giác.",
              "definition": "Với circleType = \"incircle\" chọn cạnh qua { side: \"BC\"|\"CA\"|\"AB\" }; với \"excircle\" chọn thêm góc { vertex: \"A\"|\"B\"|\"C\" } và cạnh tiếp xúc.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createTriangleTouchpoint(id: Identifier, triangle: TriangleEntity, circleType: \"incircle\"|\"excircle\", options?: { vertex?: \"A\"|\"B\"|\"C\"; side?: \"BC\"|\"CA\"|\"AB\"; meta? }): PointEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createSpecialCircle, createTriangle, createTriangleTouchpoint } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [4, 0], [0, 3]);\nconst inc = createSpecialCircle('inc', tri, 'incircle');\nconst exA = createSpecialCircle('exA', tri, 'excircle', { vertex: 'A' });\nconst Ta = createTriangleTouchpoint('Ta', tri, 'incircle', { side: 'BC' });\nconst Xa = createTriangleTouchpoint('Xa', tri, 'excircle', { vertex: 'A', side: 'BC' });\nconst Xab = createTriangleTouchpoint('Xab', tri, 'excircle', { vertex: 'A', side: 'AB' });\nreturn {\n  incircleBC: [Ta.x, Ta.y],\n  excircleBC: [Xa.x, Xa.y],\n  excircleAB: [Xab.x, Xab.y],\n  svg: renderSvg([tri, inc, exA, Ta, Xa, Xab]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createTriangleTouchpoint → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createmiquelpoint",
              "groupId": "fastgeo-geo-triangles",
              "name": "createMiquelPoint",
              "title": "Điểm Miquel của tứ giác hoặc tứ giác toàn phần",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "MiquelPoint"
              },
              "summary": "Tìm điểm đồng quy chung của 4 đường tròn ngoại tiếp 4 tam giác tạo bởi tứ giác ABCD hoặc 4 đường thẳng l1, l2, l3, l4.",
              "definition": "Tính qua phép đối xứng đỉnh qua đường nối tâm hai đường tròn ngoại tiếp; hỗ trợ truyền 4 điểm, 4 đường thẳng hoặc object options.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createMiquelPoint(id: Identifier, aOrL1, bOrL2, cOrL3, dOrL4, options?): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createMiquelPoint, createPoint } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst A = createPoint('A', 0, 0);\nconst B = createPoint('B', 5, 0);\nconst C = createPoint('C', 4, 3);\nconst D = createPoint('D', 1, 2);\nconst M = createMiquelPoint('M', A, B, C, D);\nreturn {\n  miquel: [M.x, M.y],\n  svg: renderSvg([A, B, C, D, M]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createMiquelPoint → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createorthopole",
              "groupId": "fastgeo-geo-triangles",
              "name": "createOrthopole",
              "title": "Điểm trực cực (Orthopole) của đường thẳng đối với tam giác",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Orthopole"
              },
              "summary": "Tìm điểm đồng quy của 3 đường thẳng hạ từ hình chiếu các đỉnh lên đường thẳng d vuông góc với các cạnh tương ứng.",
              "definition": "Chiếu A, B xuống d được A', B'; lấy giao điểm đường thẳng qua A' vuông góc BC và qua B' vuông góc CA.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createOrthopole(id: Identifier, triangle: TriangleEntity, line: LineEntity, options?: { meta? }): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createLine, createOrthopole, createTriangle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [6, 0], [2, 4]);\nconst d = createLine('d', [-1, 2], [7, 3]);\nconst Op = createOrthopole('Op', tri, d);\nreturn {\n  orthopole: [Op.x, Op.y],\n  svg: renderSvg([tri, d, Op]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createOrthopole → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createtheoremline",
              "groupId": "fastgeo-geo-triangles",
              "name": "createTheoremLine",
              "title": "Đường thẳng định lý, Đường đối cực & Đường đặc biệt (HSG / Olympic & 3D)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "TheoremLine"
              },
              "summary": "Dựng Euler, Simson, Steiner, Newton–Gauss, Pascal, Pappus, trục Desargues/Lemoine/trực tâm, Droz–Farny, Monge, đường đối cực qua đường tròn/cô-nic (polar), trilinear-polar, isogonal-line, splitter, cleaver, trục phân giác ngoài, chord-of-contact, butterfly-chord và đường vuông góc chung 3D.",
              "definition": "Hỗ trợ toàn bộ TheoremLineKind cho tam giác, tứ giác, đường tròn, cô-nic (bao gồm polar và chord-of-contact) và cặp đường chéo nhau Oxyz.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createTheoremLine(id: Identifier, target: TheoremLineTarget, lineType: TheoremLineKind, options?: TheoremLineOptions): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createConic, createMedian, createSpecialCircle, createTheoremLine, createTriangle, createTriangleCenter, formatGeo } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [8, 0], [2.5, 5.5]);\nconst K = createTriangleCenter('K', tri, 'symmedian');\nconst euler = createTheoremLine('Euler', tri, 'euler');\nconst triPolar = createTheoremLine('TP', { triangle: tri, point: K }, 'trilinear-polar');\nconst medA = createMedian('mA', tri, { vertex: 'A' });\nconst symLine = createTheoremLine('Iso', { line: medA, triangle: tri, vertex: 'A' }, 'isogonal-line');\nconst spA = createTheoremLine('SpA', tri, 'splitter', { vertex: 'A' });\nconst clA = createTheoremLine('ClA', tri, 'cleaver', { vertex: 'A' });\nconst extAx = createTheoremLine('ExtAx', tri, 'external-bisector-axis');\nconst ell = createConic({ id: 'E', conicType: 'ellipse', semiMajor: 5, semiMinor: 3 });\nconst conicPolar = createTheoremLine('Epolar', { conic: ell, point: [10, 0] }, 'polar');\nreturn {\n  euler: formatGeo(euler),\n  trilinearPolarOfK: formatGeo(triPolar),\n  symmedianLine: formatGeo(symLine),\n  splitter: formatGeo(spA),\n  cleaver: formatGeo(clA),\n  externalBisectorAxis: formatGeo(extAx),\n  conicPolar: formatGeo(conicPolar),\n  svg: renderSvg([tri, createSpecialCircle('O', tri, 'circumcircle'), euler, spA, clA]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createTheoremLine → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computetrianglesides",
              "groupId": "fastgeo-geo-triangles",
              "name": "computeTriangleSides",
              "title": "Độ dài ba cạnh của tam giác",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TriangleSides"
              },
              "summary": "Trả về [|BC|, |CA|, |AB|] dưới dạng MathValue.",
              "definition": "Cho tam giác ABC, trả về bộ ba (a, b, c) = (|BC|, |CA|, |AB|), hỗ trợ cả z.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTriangleSides(triangle: TriangleEntity): readonly [MathValue, MathValue, MathValue]",
                "parameters": [],
                "returnType": "readonly [MathValue, MathValue, MathValue]"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "readonly [MathValue, MathValue, MathValue]",
                "fields": [
                  {
                    "name": "value",
                    "type": "number | null"
                  },
                  {
                    "name": "exact",
                    "type": "string",
                    "optional": true
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeTriangleSides, createPoint, createTriangle } from 'fastgeo';\n\nconst tri = createTriangle('T', createPoint('A', 0, 0), createPoint('B', 4, 0), createPoint('C', 0, 3));\nconst [a, b, c] = computeTriangleSides(tri);\nreturn { a: a.value, b: b.value, c: c.value };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly [MathValue, MathValue, MathValue] (math-value) bất biến."
            },
            {
              "id": "fastgeo-computetrianglelengths",
              "groupId": "fastgeo-geo-triangles",
              "name": "computeTriangleLengths",
              "title": "Độ dài đường cao, trung tuyến và phân giác tam giác",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TriangleLengths"
              },
              "summary": "Tính bộ ba [v_a, v_b, v_c] cho cạnh, đường cao (ha, hb, hc), trung tuyến (ma, mb, mc), phân giác trong và ngoài.",
              "definition": "Hỗ trợ kind = \"side\" | \"altitude\" | \"median\" | \"bisector\" | \"external-bisector\"; tương đồng getValue(tri, \"ha\" | \"ma\" | \"la\").",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTriangleLengths(triangle: TriangleEntity, kind: TriangleLengthKind): readonly [MathValue, MathValue, MathValue]",
                "parameters": [],
                "returnType": "readonly [MathValue, MathValue, MathValue]"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "readonly [MathValue, MathValue, MathValue]",
                "fields": [
                  {
                    "name": "value",
                    "type": "number | null"
                  },
                  {
                    "name": "exact",
                    "type": "string",
                    "optional": true
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeTriangleLengths, createTriangle, getValue } from 'fastgeo';\n\nconst tri = createTriangle('ABC', [0, 0], [4, 0], [0, 3]);\nconst altitudes = computeTriangleLengths(tri, 'altitude').map((x) => x.value);\nconst medians = computeTriangleLengths(tri, 'median').map((x) => x.value);\nconst bisectors = computeTriangleLengths(tri, 'bisector').map((x) => x.value);\nreturn {\n  semiperimeter: getValue(tri, 'semiperimeter').value,\n  altitudes,\n  medians,\n  bisectors,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly [MathValue, MathValue, MathValue] (math-value) bất biến."
            }
          ]
        },
        {
          "id": "fastgeo-geo-circles",
          "name": "Đường tròn, Dây cung & Phương tích",
          "description": "Đường tròn, dây cung, cát tuyến, giao điểm, phương tích và trục đẳng phương.",
          "items": [
            {
              "id": "fastgeo-createcircle",
              "groupId": "fastgeo-geo-circles",
              "name": "createCircle",
              "title": "Khởi tạo đường tròn 2D/3D (hệ số bậc 2, đường kính, 3 điểm, đồng tâm, tiếp xúc, tâm thuộc đường)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Circle"
              },
              "summary": "Dựng CircleEntity từ tâm–bán kính, điểm đi qua, hệ số x²+y²+Dx+Ey+F=0, đường kính, 3 điểm (2D/3D), đồng tâm, tiếp xúc đường thẳng hoặc tâm nằm trên đường thẳng và qua 2 điểm.",
              "definition": "Hỗ trợ cả đường tròn trong không gian Oxyz khi truyền normal hoặc 3 điểm 3D.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCircle(options: CreateCircleOptions) | createCircle(id, center, radiusOrThrough, options?)",
                "parameters": [],
                "returnType": "CircleEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircle, createLine } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst cCoeffs = createCircle({ id: 'c1', coefficients: [-4, 6, -12] });\nconst tan = createLine({ id: 't', horizontal: 5 });\nconst cTan = createCircle({ id: 'c2', concentricTo: cCoeffs, tangentTo: tan });\nreturn {\n  center: [cCoeffs.center.x, cCoeffs.center.y],\n  radiusCoeffs: cCoeffs.radius,\n  radiusTangent: cTan.radius,\n  svg: renderSvg([cCoeffs, cTan, tan]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createCircle → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createcirclediameter",
              "groupId": "fastgeo-geo-circles",
              "name": "createCircleDiameter",
              "title": "Đường tròn đường kính AB",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "CircleDiameter"
              },
              "summary": "Dựng đường tròn nhận đoạn thẳng AB hoặc LineEntity làm đường kính (tâm là trung điểm AB, bán kính AB/2).",
              "definition": "Hỗ trợ cả hai dạng gọi: createCircleDiameter(id, line) và createCircleDiameter(id, p1, p2).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCircleDiameter(id: Identifier, lineOrP1: LineEntity | PointInput, p2OrOpts?: PointInput | { meta? }, options?: { meta? }): CircleEntity",
                "parameters": [],
                "returnType": "CircleEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircleDiameter, createLine, createPoint } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst A = createPoint('A', -3, 0);\nconst B = createPoint('B', 3, 2);\nconst seg = createLine('AB', A, B, { segment: true });\nconst c = createCircleDiameter('cAB', A, B);\nreturn {\n  center: [c.center.x, c.center.y],\n  radius: c.radius,\n  svg: renderSvg([c, seg, A, B, c.center]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createCircleDiameter → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createcirclefrompoints",
              "groupId": "fastgeo-geo-circles",
              "name": "createCircleFromPoints",
              "title": "Đường tròn đi qua 3 điểm không thẳng hàng",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "CircleFromPoints"
              },
              "summary": "Dựng trực tiếp đường tròn ngoại tiếp 3 điểm (A, B, C) mà không cần tạo TriangleEntity trung gian.",
              "definition": "Tính tâm ngoại tiếp theo công thức tọa độ tương đối để giữ ổn định số; báo lỗi COMPUTATION_FAILED nếu 3 điểm thẳng hàng.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCircleFromPoints(id: Identifier, p1: PointInput, p2: PointInput, p3: PointInput, options?: { meta? }): CircleEntity",
                "parameters": [],
                "returnType": "CircleEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircleFromPoints, createPoint } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst A = createPoint('A', 0, 0);\nconst B = createPoint('B', 4, 0);\nconst C = createPoint('C', 0, 3);\nconst c = createCircleFromPoints('cABC', A, B, C);\nreturn {\n  center: [c.center.x, c.center.y],\n  radius: c.radius,\n  svg: renderSvg([c, A, B, C, c.center]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createCircleFromPoints → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createspecialcircle",
              "groupId": "fastgeo-geo-circles",
              "name": "createSpecialCircle",
              "title": "Đường tròn đặc biệt tam giác, Olympic & đường tròn tiếp xúc Apollonius",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "SpecialCircle"
              },
              "summary": "Dựng ngoại tiếp, nội tiếp, bàng tiếp, 9 điểm, Apollonius, trực giao, đồng trục (coaxial), Mixtilinear, Spieker, Fuhrmann, Brocard, Lemoine 1/2, Taylor, Tucker, Adams, Hagge, Pedal, Terquem-circle và 5 bài toán tiếp xúc.",
              "definition": "Hỗ trợ 25 loại SpecialCircleKind với tham số { vertex, ratio, t, lambda, solution, contact }.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createSpecialCircle(id: Identifier, target: SpecialCircleTarget, circleType: SpecialCircleKind, options?: SpecialCircleOptions): CircleEntity",
                "parameters": [],
                "returnType": "CircleEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircle, createSpecialCircle, createTriangle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [8, 0], [2.5, 5.5]);\nconst terqCircle = createSpecialCircle('Terq', { triangle: tri, point: [3.2, 1.9] }, 'terquem-circle');\nconst c1 = createCircle('c1', [-2, 0], 4);\nconst c2 = createCircle('c2', [4, 0], 4);\nconst coax = createSpecialCircle('Coax', { c1, c2 }, 'coaxial', { t: 0.4 });\nreturn {\n  terquemRadius: terqCircle.radius,\n  coaxialCenter: [coax.center.x, coax.center.y],\n  coaxialRadius: coax.radius,\n  svg: renderSvg([tri, terqCircle, c1, c2, coax]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createSpecialCircle → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createsecant",
              "groupId": "fastgeo-geo-circles",
              "name": "createSecant",
              "title": "Dựng cát tuyến qua điểm cắt đường tròn hoặc Cô-nic",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Secant"
              },
              "summary": "Dựng đường thẳng hoặc đoạn dây cung cát tuyến đi qua điểm P và cắt CircleEntity hoặc ConicEntity tại 2 giao điểm.",
              "definition": "Hỗ trợ định hướng theo angle/direction/line, quét tham số đối xứng param t ∈ [0, 1], hoặc ép độ dài dây cung chordLength qua P trên đường tròn.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createSecant(id: Identifier, point: PointInput, target: CircleEntity | ConicEntity, options?: CreateSecantOptions): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDistance, createCircle, createConic, createSecant } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c = createCircle('O', [0, 0], 5);\nconst secLen = createSecant('secL', [10, 0], c, { chordLength: 6, solution: 1, segment: true });\nconst ell = createConic({ id: 'E', conicType: 'ellipse', semiMajor: 5, semiMinor: 3 });\nconst secEll = createSecant('secE', [0, 0], ell, { angle: Math.PI / 6, segment: true });\nreturn {\n  circleChordLength: computeDistance(secLen.p1, secLen.p2).value,\n  ellipseChordLength: computeDistance(secEll.p1, secEll.p2).value,\n  svg: renderSvg([c, secLen]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createSecant → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createchordoflength",
              "groupId": "fastgeo-geo-circles",
              "name": "createChordOfLength",
              "title": "Dựng dây cung có độ dài L cho trước trên đường tròn",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "ChordOfLength"
              },
              "summary": "Dựng đoạn dây cung (hoặc đường thẳng chứa dây) có độ dài 0 < L ≤ 2R của đường tròn, đi qua điểm M cho trước hoặc song song với hướng cho trước.",
              "definition": "Đáp ứng đúng khoảng cách d = √(R² - (L/2)²) từ tâm O đến đường dây; hỗ trợ chọn nghiệm solution: 1 | 2 và mode segment (mặc định true).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createChordOfLength(id: Identifier, circle: CircleEntity, length: number, options?: CreateChordOfLengthOptions): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDistance, createChordOfLength, createCircle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c = createCircle('O', [0, 0], 5);\nconst chordFromPt = createChordOfLength('AB', c, 8, { point: [3, 0], solution: 1 });\nconst chordDir = createChordOfLength('CD', c, 6, { direction: [1, 0], solution: 2 });\nreturn {\n  abLength: computeDistance(chordFromPt.p1, chordFromPt.p2).value,\n  cdLength: computeDistance(chordDir.p1, chordDir.p2).value,\n  svg: renderSvg([c, chordFromPt, chordDir]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createChordOfLength → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computechordlength",
              "groupId": "fastgeo-geo-circles",
              "name": "computeChordLength",
              "title": "Độ dài dây cung đường tròn / cung tròn / hình quạt",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "ChordLength"
              },
              "summary": "Tính độ dài dây cung cắt bởi đường thẳng, theo khoảng cách tới tâm, góc ở tâm hoặc từ Arc/Sector.",
              "definition": "Công thức 2*sqrt(R^2 - d^2) hoặc 2*R*sin(theta/2); trả về 0 khi tiếp xúc và báo lỗi nếu đường thẳng không cắt đường tròn.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeChordLength(circleOrArcOrRadius, lineOrParam?, options?): MathValue",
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
              "exampleCode": "import { computeChordLength, createCircle, createLine } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c = createCircle('cO', [0, 0], 5);\nconst sec = createLine('d', [-6, 3], [6, 3]);\nreturn {\n  chordFromLine: computeChordLength(c, sec).value,\n  chordFromAngle60Deg: computeChordLength(5, Math.PI / 3, { mode: 'angle' }).value,\n  svg: renderSvg([c, sec]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeChordLength → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-intersectcircles",
              "groupId": "fastgeo-geo-circles",
              "name": "intersectCircles",
              "title": "Giao điểm của hai đường tròn",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "intersectCircles"
              },
              "summary": "Trả về mảng 0, 1 hoặc 2 giao điểm giữa hai đường tròn, hỗ trợ otherThan, which, filter và id.",
              "definition": "Tính giao điểm dựa trên trục đẳng phương của hai đường tròn; hỗ trợ lọc trực tiếp giao điểm thứ hai bằng otherThan hoặc which.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "intersectCircles(c1: CircleEntity, c2: CircleEntity, options?: IntersectQueryOptions): readonly PointEntity[]",
                "parameters": [],
                "returnType": "readonly PointEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly PointEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircle, intersectCircles } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c1 = createCircle('c1', [0, 0], 5);\nconst c2 = createCircle('c2', [6, 0], 5);\nconst [topHit] = intersectCircles(c1, c2, { id: 'K1', which: 'top' });\nconst [bottomHit] = intersectCircles(c1, c2, { id: 'K2', otherThan: topHit });\nreturn { top: [topHit.x, topHit.y], bottom: [bottomHit.x, bottomHit.y], svg: renderSvg([c1, c2, topHit, bottomHit]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của intersectCircles → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-intersectlinecircle",
              "groupId": "fastgeo-geo-circles",
              "name": "intersectLineCircle",
              "title": "Giao điểm của đường thẳng / đoạn / tia và đường tròn",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "intersectLineCircle"
              },
              "summary": "Trả về 0, 1 hoặc 2 giao điểm; hỗ trợ domain (\"segment\"|\"ray\"), otherThan, which (\"first\"|\"second\"|\"near\"|\"far\"|\"left\"|\"right\"|\"top\"|\"bottom\") và filter.",
              "definition": "Tính hình chiếu tâm đường tròn lên đường thẳng rồi áp dụng lọc theo miền đoạn/tia và bộ chọn điểm.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "intersectLineCircle(line: LineEntity, circle: CircleEntity, options?: IntersectLineQueryOptions): readonly PointEntity[]",
                "parameters": [],
                "returnType": "readonly PointEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly PointEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircle, createLine, createPoint, intersectLineCircle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c = createCircle('cO', [0, 0], 5);\nconst A = createPoint('A', -5, 0);\nconst d = createLine('d', A, [3, 4]);\nconst pts = intersectLineCircle(d, c, { idPrefix: 'P' });\nconst [B] = intersectLineCircle(d, c, { id: 'B', otherThan: A });\nreturn { count: pts.length, otherPoint: B ? [B.x, B.y] : null, svg: renderSvg([c, d, A, ...(B ? [B] : [])]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của intersectLineCircle → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-isconcyclic",
              "groupId": "fastgeo-geo-circles",
              "name": "isConcyclic",
              "title": "Kiểm tra ≥ 4 điểm đồng viên (2D & đồng phẳng 3D)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Concyclic"
              },
              "summary": "Kiểm tra 4 điểm trở lên (rời rạc hoặc mảng PointInput[]) có cùng thuộc một đường tròn trong 2D hoặc 3D.",
              "definition": "Dựng đường tròn từ bộ 3 điểm không thẳng hàng tốt nhất, kiểm tra độ đồng phẳng 3D và sai số bán kính; nhóm ≥ 3 điểm phân biệt thẳng hàng trả về false.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isConcyclic(points: readonly PointInput[], tolerance?: number): boolean | isConcyclic(p1, p2, p3, p4, ...rest): boolean",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isConcyclic } from 'fastgeo';\n\nreturn {\n  fiveOnCircle2D: isConcyclic([5, 0], [0, 5], [-5, 0], [0, -5], [3, 4]),\n  coplanar3D: isConcyclic([[5, 0, 2], [0, 5, 2], [-5, 0, 2], [3, 4, 2]]),\n  collinearFour: isConcyclic([0, 0], [1, 0], [2, 0], [3, 0]),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-computepower",
              "groupId": "fastgeo-geo-circles",
              "name": "computePower",
              "title": "computePower (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "Power"
              },
              "summary": "Biểu tượng function thuộc nhóm Đường tròn, Dây cung & Phương tích, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computePower } from 'fastgeo';",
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
              "exampleCode": "import { computePower, createCircle, createPoint } from 'fastgeo';\n\nconst c = createCircle('C', [1, 1], 3);\nconst P = createPoint('P', 5, 4);\nconst pwr = computePower(P, c);\nreturn { power: pwr.value, display: pwr.display };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computeradicalaxis",
              "groupId": "fastgeo-geo-circles",
              "name": "computeRadicalAxis",
              "title": "computeRadicalAxis (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "RadicalAxis"
              },
              "summary": "Biểu tượng function thuộc nhóm Đường tròn, Dây cung & Phương tích, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeRadicalAxis } from 'fastgeo';",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeRadicalAxis, createCircle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c1 = createCircle('C1', [-2, 0], 2.5);\nconst c2 = createCircle('C2', [2, 0], 1.5);\nconst axis = computeRadicalAxis(c1, c2);\nreturn { equation: axis.equation, svg: renderSvg([c1, c2, axis]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của computeRadicalAxis → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computeradicalcenter",
              "groupId": "fastgeo-geo-circles",
              "name": "computeRadicalCenter",
              "title": "computeRadicalCenter (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "RadicalCenter"
              },
              "summary": "Biểu tượng function thuộc nhóm Đường tròn, Dây cung & Phương tích, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeRadicalCenter } from 'fastgeo';",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeRadicalCenter, createCircle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c1 = createCircle('C1', [0, 0], 2);\nconst c2 = createCircle('C2', [4, 0], 2);\nconst c3 = createCircle('C3', [2, 3], 1.5);\nconst rc = computeRadicalCenter(c1, c2, c3);\nreturn { radicalCenter: [rc.x, rc.y], svg: renderSvg([c1, c2, c3, rc]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của computeRadicalCenter → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "fastgeo-geo-tangents",
          "name": "Tiếp tuyến Đường tròn",
          "description": "Độ dài tiếp tuyến, tiếp tuyến từ điểm, tiếp tuyến chung và đường tròn tiếp xúc.",
          "items": [
            {
              "id": "fastgeo-computetangentlength",
              "groupId": "fastgeo-geo-tangents",
              "name": "computeTangentLength",
              "title": "computeTangentLength (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TangentLength"
              },
              "summary": "Biểu tượng function thuộc nhóm Tiếp tuyến Đường tròn, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeTangentLength } from 'fastgeo';",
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
              "exampleCode": "import { computeTangentLength, createCircle, createPoint } from 'fastgeo';\n\nconst c = createCircle('C', [0, 0], 3);\nconst P = createPoint('P', 5, 0);\nconst len = computeTangentLength(P, c);\nreturn { tangentLength: len.value, display: len.display };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computetangentlines",
              "groupId": "fastgeo-geo-tangents",
              "name": "computeTangentLines",
              "title": "Tiếp tuyến của đường tròn tại điểm hoặc từ điểm ngoài",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TangentLines"
              },
              "summary": "Trả về mảng 1 tiếp tuyến (nếu điểm nằm trên đường tròn) hoặc 2 tiếp tuyến (nếu điểm nằm ngoài đường tròn).",
              "definition": "Báo lỗi COMPUTATION_FAILED nếu điểm nằm hẳn bên trong đường tròn.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTangentLines(point: PointInput, circle: CircleEntity, options?: { idPrefix?: string; tolerance?: number; meta? }): readonly LineEntity[]",
                "parameters": [],
                "returnType": "readonly LineEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly LineEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeTangentLines, createCircle, createPoint, isTangent } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c = createCircle('cO', [0, 0], 3);\nconst P = createPoint('P', 5, 0);\nconst lines = computeTangentLines(P, c, { idPrefix: 't' });\nreturn {\n  count: lines.length,\n  allTangent: lines.every((l) => isTangent(l, c)),\n  svg: renderSvg([c, P, ...lines]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeTangentLines → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computetangentpoints",
              "groupId": "fastgeo-geo-tangents",
              "name": "computeTangentPoints",
              "title": "Tiếp điểm kẻ từ một điểm tới đường tròn",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TangentPoints"
              },
              "summary": "Tìm 1 tiếp điểm (nếu điểm nằm trên đường tròn) hoặc 2 tiếp điểm (nếu điểm nằm ngoài đường tròn).",
              "definition": "Báo lỗi COMPUTATION_FAILED nếu điểm nằm hẳn bên trong đường tròn.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTangentPoints(point: PointInput, circle: CircleEntity, options?: { idPrefix?: string; tolerance?: number; meta? }): readonly PointEntity[]",
                "parameters": [],
                "returnType": "readonly PointEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly PointEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeTangentPoints, createCircle, createLine, createPoint } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c = createCircle('cO', [0, 0], 3);\nconst P = createPoint('P', 5, 0);\nconst [T1, T2] = computeTangentPoints(P, c, { idPrefix: 'T' });\nconst t1 = createLine('PT1', P, T1, { segment: true });\nconst t2 = createLine('PT2', P, T2, { segment: true });\nreturn {\n  t1: [T1.x, T1.y],\n  t2: [T2.x, T2.y],\n  svg: renderSvg([c, P, T1, T2, t1, t2]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeTangentPoints → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computebitangents",
              "groupId": "fastgeo-geo-tangents",
              "name": "computeBitangents",
              "title": "Tiếp tuyến chung ngoài & chung trong của hai đường tròn",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "Bitangents"
              },
              "summary": "Tìm tối đa 4 tiếp tuyến chung (2 tiếp tuyến chung ngoài, 2 tiếp tuyến chung trong) của hai đường tròn 2D.",
              "definition": "Hỗ trợ lọc nhánh branch (\"all\" | \"external\" | \"internal\") và chọn tiếp tuyến which (\"all\" | \"first\" | \"second\" | 1 | 2).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeBitangents(circle1: CircleEntity, circle2: CircleEntity, options?: BitangentsOptions): readonly LineEntity[]",
                "parameters": [],
                "returnType": "readonly LineEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly LineEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeBitangents, createCircle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c1 = createCircle('C1', [-4, 0], 2);\nconst c2 = createCircle('C2', [4, 0], 1);\nconst ext = computeBitangents(c1, c2, { branch: 'external', idPrefix: 'ext' });\nconst int1 = computeBitangents(c1, c2, { branch: 'internal', which: 1, idPrefix: 'int' });\nreturn {\n  externalCount: ext.length,\n  internalFirstSlope: int1[0].slope,\n  svg: renderSvg([c1, c2, ...ext, ...int1]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeBitangents → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computeparalleltangents",
              "groupId": "fastgeo-geo-tangents",
              "name": "computeParallelTangents",
              "title": "Tiếp tuyến đường tròn / Cô-nic song song với phương cho trước",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "ParallelTangents"
              },
              "summary": "Tìm các tiếp tuyến của CircleEntity hoặc ConicEntity (Elip, Hypebol, Parabol) song song với một đường thẳng, vector hoặc góc nghiêng.",
              "definition": "Hỗ trợ bộ chọn which (\"all\" | \"first\" | \"second\" | \"near\" | \"far\" | \"left\" | \"right\" | \"top\" | \"bottom\" | 0 | 1) và điểm tham chiếu nearTo.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeParallelTangents(directionOrLine: DirectionTargetInput, target: CircleEntity | ConicEntity, options?: ParallelTangentsOptions): readonly LineEntity[]",
                "parameters": [],
                "returnType": "readonly LineEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly LineEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeParallelTangents, createCircle, createConic, createLine } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst dir = createLine('d', [0, 0], [3, 4]);\nconst circle = createCircle('O', [0, 0], 5);\nconst circleTangents = computeParallelTangents(dir, circle, { idPrefix: 'tc' });\nconst ell = createConic({ id: 'E', conicType: 'ellipse', semiMajor: 5, semiMinor: 3 });\nconst topTangent = computeParallelTangents([1, 0], ell, { which: 'top', idPrefix: 'te' });\nreturn {\n  circleTangentCount: circleTangents.length,\n  topEllipseInterceptY: topTangent[0].yIntercept,\n  svg: renderSvg([circle, dir, ...circleTangents]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeParallelTangents → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computetangentcircles",
              "groupId": "fastgeo-geo-tangents",
              "name": "computeTangentCircles",
              "title": "Giải 5 bài toán đường tròn tiếp xúc & Bài toán Apollonius (PPL, PLL, PPC, LLR, CCC)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TangentCircles"
              },
              "summary": "Tìm toàn bộ đường tròn thỏa điều kiện tiếp xúc: qua 2 điểm + tiếp xúc đường (PPL), qua 1 điểm + tiếp xúc 2 đường (PLL), qua 2 điểm + tiếp xúc đường tròn (PPC), bán kính R + tiếp xúc 2 đường (LLR), và tiếp xúc 3 đường tròn (Apollonius CCC).",
              "definition": "Hỗ trợ lọc kiểu tiếp xúc contact (\"all\" | \"external\" | \"internal\" | \"enclosing\" | \"enclosed\" | [m1, m2, m3]) cho CCC và bộ chọn solution/which/nearTo/filter.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTangentCircles(spec: TangentCirclesSpec, options?: TangentCirclesOptions): readonly CircleEntity[]",
                "parameters": [],
                "returnType": "readonly CircleEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly CircleEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeTangentCircles, createCircle, createLine } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst ox = createLine('Ox', [0, 0], [1, 0]);\nconst oy = createLine('Oy', [0, 0], [0, 1]);\nconst ppl = computeTangentCircles({ kind: 'ppl', p1: [0, 1], p2: [0, 9], line: ox });\nconst pll = computeTangentCircles({ kind: 'pll', point: [1, 2], line1: ox, line2: oy });\nconst c1 = createCircle('C1', [-4, 0], 1);\nconst c2 = createCircle('C2', [4, 0], 1.5);\nconst c3 = createCircle('C3', [0, 5], 2);\nconst ccc = computeTangentCircles({ kind: 'ccc', c1, c2, c3 });\nconst cccExt = computeTangentCircles({ c1, c2, c3 }, { contact: 'external', id: 'ApExt' });\nreturn {\n  pplCount: ppl.length,\n  pllRadii: pll.map((c) => c.radius).sort((a, b) => a - b),\n  cccTotalSolutions: ccc.length,\n  externalApolloniusRadius: cccExt[0].radius,\n  svg: renderSvg([c1, c2, c3, cccExt[0]]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeTangentCircles → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-istangent",
              "groupId": "fastgeo-geo-tangents",
              "name": "isTangent",
              "title": "isTangent (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Tangent"
              },
              "summary": "Biểu tượng function thuộc nhóm Tiếp tuyến Đường tròn, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isTangent } from 'fastgeo';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createCircle, createLine, isTangent } from 'fastgeo';\n\nconst c = createCircle('C', [0, 0], 3);\nconst tangent = createLine('T', [3, -2], [3, 4]);\nreturn { tangent: isTangent(tangent, c) };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            }
          ]
        },
        {
          "id": "fastgeo-geo-conics-arcs",
          "name": "Cung, Quạt & Đường Cô-nic",
          "description": "Cung tròn, hình quạt, elip, hyperbol, parabol, tiêu điểm và tiệm cận.",
          "items": [
            {
              "id": "fastgeo-createarc",
              "groupId": "fastgeo-geo-conics-arcs",
              "name": "createArc",
              "title": "Khởi tạo cung tròn (theo 2 điểm trên đường tròn, 3 điểm, hoặc dây cung + bán kính)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Arc"
              },
              "summary": "Tạo ArcEntity theo góc đầu/cuối, theo đường tròn + 2 điểm mút (cung nhỏ/lớn hoặc chiều quay), đi qua 3 điểm, hoặc theo 2 đầu dây cung và bán kính.",
              "definition": "Tương thích trực tiếp với getValue(arc, \"angle\"|\"length\"|\"chordLength\") và renderSvg.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createArc(options: CreateArcOptions) | createArc(id, center, radius, startAngle, endAngle, options?)",
                "parameters": [],
                "returnType": "ArcEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createArc, createCircle, getValue } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c = createCircle('O', [0, 0], 4);\nconst arcMinor = createArc({ id: 'arc1', circle: c, from: [4, 0], to: [0, 4] });\nconst arc3 = createArc({ id: 'arc2', points: [[4, 0], [0, -4], [-4, 0]] });\nreturn {\n  minorLength: getValue(arcMinor, 'length').value,\n  arc3Angle: getValue(arc3, 'angle').value,\n  svg: renderSvg([c, arcMinor, arc3]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createArc → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createarcmidpoint",
              "groupId": "fastgeo-geo-conics-arcs",
              "name": "createArcMidpoint",
              "title": "Điểm chính giữa cung trên (O) hoặc trên đường tròn bất kỳ",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "ArcMidpoint"
              },
              "summary": "Tìm điểm chính giữa cung BC không chứa (hoặc chứa) đỉnh A trên (ABC), hoặc trung điểm cung nhỏ/lớn/gần điểm tham chiếu P1P2 trên đường tròn.",
              "definition": "Với tam giác, điểm chính giữa cung BC không chứa A là giao phân giác trong góc A với (O); với đường tròn hỗ trợ major, refPoint và which: 1 | 2.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createArcMidpoint(id: Identifier, triOrCircle, p1OrOpts?, p2?, circleOpts?): PointEntity",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createArcMidpoint, createCircle, createSpecialCircle, createTriangle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [6, 0], [2, 4]);\nconst circum = createSpecialCircle('O', tri, 'circumcircle');\nconst Ma = createArcMidpoint('Ma', tri, { vertex: 'A' });\nconst c = createCircle('C0', [0, 0], 5);\nconst Mnear = createArcMidpoint('Mnear', c, [5, 0], [0, 5], { refPoint: [4, 4] });\nreturn {\n  internalArcMidpoint: [Ma.x, Ma.y],\n  circleArcMidpoint: [Mnear.x, Mnear.y],\n  svg: renderSvg([tri, circum, Ma]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createArcMidpoint → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createsector",
              "groupId": "fastgeo-geo-conics-arcs",
              "name": "createSector",
              "title": "Khởi tạo hình quạt, hình viên phân và hình vành khăn",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Sector"
              },
              "summary": "Tạo SectorEntity với sectorType = \"sector\" (quạt tròn), \"segment\" (viên phân) hoặc \"annulus\" (vành khăn có innerRadius).",
              "definition": "Hỗ trợ đầy đủ computeArea và getValue(\"area\"|\"perimeter\"|\"innerRadius\") cho cả 3 loại miền tròn.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createSector(options: CreateSectorOptions) | createSector(id, center, radius, startAngle, endAngle, options?)",
                "parameters": [],
                "returnType": "SectorEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeArea, createSector, getValue } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst sec = createSector({ id: 'Q', center: [0, 0], radius: 4, startAngle: 0, endAngle: Math.PI / 2 });\nconst seg = createSector({ id: 'VP', center: [0, 0], radius: 4, startAngle: 0, endAngle: Math.PI / 2, sectorType: 'segment' });\nconst ann = createSector({ id: 'VK', center: [0, 0], radius: 5, innerRadius: 3, sectorType: 'annulus' });\nreturn {\n  sectorArea: computeArea(sec).value,\n  segmentArea: computeArea(seg).value,\n  annulusArea: computeArea(ann).value,\n  annulusPerimeter: getValue(ann, 'perimeter').value,\n  svg: renderSvg([sec]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createSector → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createconic",
              "groupId": "fastgeo-geo-conics-arcs",
              "name": "createConic",
              "title": "Khởi tạo Elip, Hypebol, Parabol (2 tiêu điểm, tiêu điểm + đường chuẩn + tâm sai, 5 điểm)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Conic"
              },
              "summary": "Tạo ConicEntity từ thông số chính tắc, phương trình bậc 2 tổng quát, cặp tiêu điểm + tổng/hiệu khoảng cách, tiêu điểm + đường chuẩn + tâm sai, hoặc khớp chính xác qua 5 điểm.",
              "definition": "Tự động nhận dạng conicType khi dùng coefficients hoặc points (5 điểm).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createConic(options: CreateConicOptions): ConicEntity",
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeArea, computeConicFoci, createConic, createLine } from 'fastgeo';\n\nconst ell = createConic({ id: 'E', foci: [[-3, 0], [3, 0]], sumDistances: 10 });\nconst par = createConic({ id: 'P', focus: [2, 0], directrix: createLine({ id: 'd', vertical: -2 }) });\nconst fit = createConic({ id: 'C5', points: [[3, 0], [-3, 0], [0, 2], [0, -2], [3 * Math.SQRT1_2, 2 * Math.SQRT1_2]] });\nreturn {\n  ellipseArea: computeArea(ell).value,\n  parabolaFocus: computeConicFoci(par).map((p) => [p.x, p.y]),\n  fittedType: fit.conicType,\n  fittedSemiMajor: fit.semiMajor,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConicEntity (entity) bất biến."
            },
            {
              "id": "fastgeo-computeconicfoci",
              "groupId": "fastgeo-geo-conics-arcs",
              "name": "computeConicFoci",
              "title": "Tiêu điểm đường cô-nic (Elip, Hypebol, Parabol)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "ConicFoci"
              },
              "summary": "Trích xuất mảng 1 hoặc 2 tiêu điểm của ConicEntity từ thông số bán trục/tiêu cự hoặc hệ số bậc hai.",
              "definition": "Hỗ trợ ellipse, hyperbola, parabola và general conic (tính cả góc xoay rotation và tọa độ tâm).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeConicFoci(conic: ConicEntity, options?: { idPrefix?: string; tolerance?: number; meta? }): readonly PointEntity[]",
                "parameters": [],
                "returnType": "readonly PointEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly PointEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeConicFoci, createConic } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst ell = createConic({ id: 'E', conicType: 'ellipse', center: [0, 0], semiMajor: 5, semiMinor: 3 });\nconst [F1, F2] = computeConicFoci(ell, { idPrefix: 'F' });\nconst hyp = createConic({ id: 'H', conicType: 'hyperbola', semiMajor: 3, semiMinor: 4 });\nconst [HF1, HF2] = computeConicFoci(hyp, { idPrefix: 'HF' });\nreturn {\n  ellipseFoci: [[F1.x, F1.y], [F2.x, F2.y]],\n  hyperbolaFoci: [[HF1.x, HF1.y], [HF2.x, HF2.y]],\n  svg: renderSvg([F1, F2]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeConicFoci → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computeconicasymptotes",
              "groupId": "fastgeo-geo-conics-arcs",
              "name": "computeConicAsymptotes",
              "title": "Hai đường tiệm cận của Hypebol",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "ConicAsymptotes"
              },
              "summary": "Tìm hai đường thẳng tiệm cận của đường hypebol từ bán trục hoặc phương trình bậc hai tổng quát.",
              "definition": "Hỗ trợ cả góc xoay rotation và hypebol nhập qua coefficients; báo lỗi COMPUTATION_FAILED nếu đường cô-nic không phải hypebol.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeConicAsymptotes(conic: ConicEntity, options?: { idPrefix?: string; tolerance?: number; meta? }): readonly LineEntity[]",
                "parameters": [],
                "returnType": "readonly LineEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly LineEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeConicAsymptotes, createConic, formatGeo } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst hyp = createConic({ id: 'H', conicType: 'hyperbola', semiMajor: 3, semiMinor: 4 });\nconst [a1, a2] = computeConicAsymptotes(hyp, { idPrefix: 'asym' });\nreturn {\n  asymptote1: formatGeo(a1),\n  asymptote2: formatGeo(a2),\n  svg: renderSvg([a1, a2, hyp.center]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeConicAsymptotes → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computeconicdirectrices",
              "groupId": "fastgeo-geo-conics-arcs",
              "name": "computeConicDirectrices",
              "title": "Đường chuẩn của đường cô-nic (Elip, Hypebol, Parabol)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "ConicDirectrices"
              },
              "summary": "Tìm 2 đường chuẩn (elip khác đường tròn, hypebol) hoặc 1 đường chuẩn (parabol) của ConicEntity.",
              "definition": "Trả về các LineEntity vuông góc trục tiêu; báo lỗi COMPUTATION_FAILED nếu là đường tròn (tâm sai e = 0).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeConicDirectrices(conic: ConicEntity, options?: { idPrefix?: string; tolerance?: number; meta? }): readonly LineEntity[]",
                "parameters": [],
                "returnType": "readonly LineEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly LineEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeConicDirectrices, computeConicFoci, computeDistance, createConic, formatGeo } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst par = createConic({ id: 'P', conicType: 'parabola', center: [1, -1], focalLength: 2 });\nconst [F] = computeConicFoci(par);\nconst [dir] = computeConicDirectrices(par);\nreturn {\n  directrix: formatGeo(dir),\n  focusToDirectrix: computeDistance(F, dir).value,\n  svg: renderSvg([dir, F]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeConicDirectrices → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computefocalradii",
              "groupId": "fastgeo-geo-conics-arcs",
              "name": "computeFocalRadii",
              "title": "Bán kính qua tiêu của điểm trên đường Cô-nic",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "FocalRadii"
              },
              "summary": "Tính các khoảng cách từ điểm M đến các tiêu điểm (MF1, MF2 cho Elip/Hypebol; MF cho Parabol).",
              "definition": "Có tùy chọn { requireOnConic: true } để kiểm tra điểm M có thực sự nằm trên Cô-nic hay không.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeFocalRadii(conic: ConicEntity, point: PointInput, options?): readonly MathValue[]",
                "parameters": [],
                "returnType": "readonly MathValue[]"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "readonly MathValue[]",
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
              "exampleCode": "import { computeFocalRadii, createConic, getValue } from 'fastgeo';\n\nconst ell = createConic({ id: 'E', conicType: 'ellipse', semiMajor: 5, semiMinor: 3 });\nconst M = [5 * Math.cos(0.7), 3 * Math.sin(0.7)];\nconst radii = computeFocalRadii(ell, M, { requireOnConic: true });\nreturn {\n  mf1: radii[0].value,\n  mf2: radii[1].value,\n  perimeter: getValue(ell, 'perimeter').value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly MathValue[] (math-value) bất biến."
            },
            {
              "id": "fastgeo-intersectlineconic",
              "groupId": "fastgeo-geo-conics-arcs",
              "name": "intersectLineConic",
              "title": "Giao điểm của đường thẳng / đoạn / tia và đường Cô-nic",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "intersectLineConic"
              },
              "summary": "Tìm 0, 1 hoặc 2 giao điểm giữa đường thẳng 2D và Elip, Hypebol hoặc Parabol (hỗ trợ cả cô-nic xoay và hệ số bậc 2), kèm domain/otherThan/which.",
              "definition": "Chuyển đường thẳng về hệ tọa độ chính tắc của ConicEntity để giải chính xác các trường hợp cắt, tiếp xúc và song song tiệm cận/trục.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "intersectLineConic(line: LineEntity, conic: ConicEntity, options?: IntersectLineQueryOptions): readonly PointEntity[]",
                "parameters": [],
                "returnType": "readonly PointEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly PointEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createConic, createLine, intersectLineConic } from 'fastgeo';\n\nconst ell = createConic({ id: 'E', conicType: 'ellipse', semiMajor: 5, semiMinor: 3 });\nconst sec = createLine('d', [0, 3], [5, 0]);\nconst hits = intersectLineConic(sec, ell, { idPrefix: 'I' });\nconst par = createConic({ id: 'P', conicType: 'parabola', focalLength: 1 });\nconst [pTop] = intersectLineConic(createLine('v', [4, -5], [4, 5]), par, { id: 'T', which: 'top' });\nreturn {\n  ellipseHits: hits.map((p) => [p.x, p.y]),\n  parabolaTop: [pTop.x, pTop.y],\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly PointEntity[] (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastgeo-geo-measurements",
          "name": "Đo đạc Phẳng, Đa giác & Lượng giác",
          "description": "Khoảng cách, góc, lượng giác, chu vi, diện tích đa giác, hình tròn và quỹ tích.",
          "items": [
            {
              "id": "fastgeo-computedistance",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeDistance",
              "title": "computeDistance (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "Distance"
              },
              "summary": "Biểu tượng function thuộc nhóm Đo đạc Phẳng, Đa giác & Lượng giác, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeDistance } from 'fastgeo';",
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
              "exampleCode": "import { computeDistance, createLine, createPoint } from 'fastgeo';\n\nconst L = createLine('L', [0, 0], [3, 4]);\nconst P = createPoint('P', 0, 5);\nconst dist = computeDistance(P, L);\nreturn { distance: dist.value, display: dist.display };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computepointtosegmentdistance",
              "groupId": "fastgeo-geo-measurements",
              "name": "computePointToSegmentDistance",
              "title": "Khoảng cách từ điểm đến đoạn thẳng",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "PointToSegmentDistance"
              },
              "summary": "Khoảng cách Euclid từ điểm tới đoạn thẳng hữu hạn ab (khác computeDistance tới đường thẳng vô hạn).",
              "definition": "Tính khoảng cách tới điểm gần nhất trên đoạn [a, b]; hỗ trợ cả z.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePointToSegmentDistance(point: PointInput, a: PointInput, b: PointInput): MathValue",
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
              "exampleCode": "import { computePointToSegmentDistance } from 'fastgeo';\n\nreturn {\n  inside: computePointToSegmentDistance([2, 3], [0, 0], [4, 0]).value,\n  beyondEnd: computePointToSegmentDistance([7, 4], [0, 0], [4, 0]).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computedistanceextrema",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeDistanceExtrema",
              "title": "Cực trị khoảng cách từ điểm đến đường tròn, mặt cầu hoặc Cô-nic",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "DistanceExtrema"
              },
              "summary": "Tìm khoảng cách ngắn nhất, dài nhất và các điểm đạt cực trị từ điểm P tới CircleEntity, SphereEntity hoặc ConicEntity.",
              "definition": "Dùng giải tích chính xác cho đường tròn/mặt cầu/parabol và tối ưu chuẩn xác cho elip/hypebol.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeDistanceExtrema(point: PointInput, target: CircleEntity | SphereEntity | ConicEntity, options?): DistanceExtremaResult",
                "parameters": [],
                "returnType": "DistanceExtremaResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DistanceExtremaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'distance-extrema'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDistanceExtrema, createCircle, createConic, createSphere } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c = createCircle('cO', [1, 2], 3);\nconst resC = computeDistanceExtrema([5, 5], c);\nconst ell = createConic({ id: 'E', conicType: 'ellipse', semiMajor: 5, semiMinor: 3 });\nconst resEll = computeDistanceExtrema([10, 0], ell);\nconst sph = createSphere('S', [0, 0, 0], 4);\nconst resSph = computeDistanceExtrema([0, 6, 8], sph);\nreturn {\n  circleMin: resC.minDistance.value,\n  circleMax: resC.maxDistance?.value,\n  ellipseMin: resEll.minDistance.value,\n  sphereMax: resSph.maxDistance?.value,\n  svg: renderSvg([c, resC.closestPoint, resC.farthestPoint]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeDistanceExtrema → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computesegmentratio",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeSegmentRatio",
              "title": "Tỉ số đoạn thẳng, Tỉ số đơn & Tỉ số kép xạ ảnh (Cross-ratio)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "SegmentRatio"
              },
              "summary": "Tính tỉ số độ dài |AB|/|CD|, tỉ số có hướng trên đoạn song song, tỉ số đơn (A, B; C) và tỉ số kép (A, B; C, D) của hàng điểm/chùm 4 đường thẳng.",
              "definition": "Hỗ trợ mode: \"ratio\" | \"signed\" | \"simple-ratio\" | \"cross-ratio\"; với 4 điểm liên hợp điều hòa (A, B; C, D) = -1.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSegmentRatio(aOrSeg1, bOrSeg2, cOrOpts?, d?, options?): MathValue",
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
              "exampleCode": "import { computeSegmentRatio, createConjugatePoint, createLine, createPoint } from 'fastgeo';\n\nconst A = createPoint('A', 0, 0);\nconst B = createPoint('B', 6, 0);\nconst C = createPoint('C', 2, 0);\nconst D = createConjugatePoint('D', { a: A, b: B, c: C }, 'harmonic');\nconst s1 = createLine('AB', A, B, { segment: true });\nconst s2 = createLine('CD', [0, 0], [0, 2], { segment: true });\nreturn {\n  ratioLines: computeSegmentRatio(s1, s2).value,\n  simpleRatio: computeSegmentRatio(A, B, C, { mode: 'simple-ratio' }).value,\n  crossRatio: computeSegmentRatio(A, B, C, D, { mode: 'cross-ratio' }).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computeangle",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeAngle",
              "title": "Tính góc không dấu và góc định hướng (Radian / Độ) cho 2D & 3D",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "Angle"
              },
              "summary": "Đo góc giữa 3 điểm, 2 vectơ, 2 đường thẳng, 2 mặt phẳng hoặc đường–mặt; hỗ trợ đổi đơn vị { unit: \"deg\" | \"rad\" } và góc định hướng { directed: true, normal? }.",
              "definition": "Với 3 điểm (A, B, C), góc định hướng đo từ tia BA sang tia BC trong (-π, π] (hoặc (-180°, 180°]); với 2 đường thẳng 2D trả về trong (-π/2, π/2].",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeAngle(a, b, cOrOptions?, maybeOptions?): MathValue",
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
              "exampleCode": "import { computeAngle, createVector } from 'fastgeo';\n\nconst u = createVector('u', 1, 0);\nconst v = createVector('v', -1, 1);\nreturn {\n  rightDeg: computeAngle([1, 0], [0, 0], [0, 1], { unit: 'deg' }).value,\n  directedCW: computeAngle([0, 1], [0, 0], [1, 0], { directed: true, unit: 'deg' }).value,\n  vecAngleDeg: computeAngle(u, v, { directed: true, unit: 'deg' }).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computetrigratios",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeTrigRatios",
              "title": "Tỉ số lượng giác sin, cos, tan, cot của góc",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TrigRatios"
              },
              "summary": "Tính đồng thời 4 tỉ số lượng giác sin, cos, tan, cot từ số đo góc (radian) hoặc từ 3 điểm A-B-C.",
              "definition": "Trả về MathValue với display = \"undefined\" (value = null) tại các điểm không xác định của tan hoặc cot.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTrigRatios(angleOrA: number | MathValue | PointInput, vertex?: PointInput, c?: PointInput): TrigRatiosResult",
                "parameters": [],
                "returnType": "TrigRatiosResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TrigRatiosResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'trig-ratios'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeTrigRatios } from 'fastgeo';\n\nconst r60 = computeTrigRatios(Math.PI / 3);\nconst rABC = computeTrigRatios([4, 0], [0, 0], [0, 3]);\nreturn {\n  sin60: r60.sin.value,\n  cos60: r60.cos.value,\n  tan60: r60.tan.value,\n  cot60: r60.cot.value,\n  rightAngleTan: rABC.tan.display,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TrigRatiosResult (metrics) bất biến."
            },
            {
              "id": "fastgeo-computearea",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeArea",
              "title": "Tính diện tích phẳng và diện tích có hướng của Tam giác, Đường tròn, Hình quạt, Elip",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "Area"
              },
              "summary": "Đo diện tích không âm mặc định hoặc diện tích đại số có hướng { signed: true, normal? } theo thứ tự đỉnh tam giác 2D/3D.",
              "definition": "Hỗ trợ TriangleEntity (2D/3D kèm vectơ pháp tuyến tham chiếu), CircleEntity, SectorEntity và Ellipse ConicEntity.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeArea(entity: TriangleEntity | CircleEntity | SectorEntity | ConicEntity, options?: AreaOptions): MathValue",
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
              "exampleCode": "import { computeArea, createTriangle } from 'fastgeo';\n\nconst triCCW = createTriangle('T1', [0, 0], [4, 0], [0, 3]);\nconst triCW = createTriangle('T2', [0, 0], [0, 3], [4, 0]);\nconst triYZ = createTriangle('Tyz', [0, 0, 0], [0, 4, 0], [0, 0, 3]);\nreturn {\n  unsigned: computeArea(triCW).value,\n  signedCCW: computeArea(triCCW, { signed: true }).value,\n  signedCW: computeArea(triCW, { signed: true }).value,\n  signed3D: computeArea(triYZ, { signed: true, normal: [1, 0, 0] }).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computepolygonarea",
              "groupId": "fastgeo-geo-measurements",
              "name": "computePolygonArea",
              "title": "Diện tích đa giác 2D/3D & Diện tích có hướng theo công thức dây giày",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "PolygonArea"
              },
              "summary": "Tính diện tích đa giác bất kỳ (2D hoặc đồng phẳng 3D) bằng tổng bù trừ Kahan chính xác cao; hỗ trợ { signed: true, normal? }.",
              "definition": "Thứ tự đỉnh ngược chiều kim đồng hồ cho giá trị dương, cùng chiều kim đồng hồ cho giá trị âm khi bật signed = true.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePolygonArea(points: readonly PointInput[], options?: AreaOptions): MathValue",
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
              "exampleCode": "import { computePolygonArea } from 'fastgeo';\n\nconst ccw = [[0, 0], [5, 0], [5, 2], [2, 2], [2, 4], [0, 4]];\nconst cw = [...ccw].reverse();\nreturn {\n  area: computePolygonArea(ccw).value,\n  signedCCW: computePolygonArea(ccw, { signed: true }).value,\n  signedCW: computePolygonArea(cw, { signed: true }).value,\n  planar3D: computePolygonArea([[1, 0, 0], [1, 4, 0], [1, 4, 3], [1, 0, 3]], { signed: true, normal: [1, 0, 0] }).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computepolygonperimeter",
              "groupId": "fastgeo-geo-measurements",
              "name": "computePolygonPerimeter",
              "title": "Chu vi đa giác bất kỳ (2D/3D)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "PolygonPerimeter"
              },
              "summary": "Tính tổng độ dài các cạnh của đa giác khép kín từ mảng tọa độ đỉnh (từ 3 đỉnh trở lên).",
              "definition": "Dùng phép cộng bù sai Kahan để tính chu vi chính xác cho tam giác, tứ giác và n-giác trong 2D hoặc 3D.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePolygonPerimeter(points: readonly PointInput[]): MathValue",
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
              "exampleCode": "import { computePolygonArea, computePolygonPerimeter } from 'fastgeo';\n\nconst rect = [[0, 0], [4, 0], [4, 3], [0, 3]];\nreturn {\n  perimeter: computePolygonPerimeter(rect).value,\n  area: computePolygonArea(rect).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computeregularpolygon",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeRegularPolygon",
              "title": "Chu vi, diện tích và bán kính đa giác đều n cạnh",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "RegularPolygon"
              },
              "summary": "Tính đầy đủ cạnh a, bán kính ngoại tiếp R, nội tiếp r (trung đoạn), chu vi, diện tích, góc trong và góc ngoài.",
              "definition": "Hỗ trợ truyền một trong ba đại lượng { side }, { circumradius }, hoặc { inradius } với số cạnh n >= 3.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeRegularPolygon(sides: number, spec: RegularPolygonSpec): RegularPolygonMetrics",
                "parameters": [],
                "returnType": "RegularPolygonMetrics"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RegularPolygonMetrics",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'regular-polygon-metrics'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeRegularPolygon } from 'fastgeo';\n\nconst hex = computeRegularPolygon(6, { side: 4 });\nreturn {\n  circumradius: hex.circumradius.value,\n  inradius: hex.inradius.value,\n  perimeter: hex.perimeter.value,\n  area: hex.area.value,\n  interiorDeg: (hex.interiorAngle.value * 180) / Math.PI,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RegularPolygonMetrics (metrics) bất biến."
            },
            {
              "id": "fastgeo-computequadrilateralmetrics",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeQuadrilateralMetrics",
              "title": "Diện tích và chu vi các tứ giác đặc biệt THCS",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "QuadrilateralMetrics"
              },
              "summary": "Tính diện tích, chu vi và thông số phụ cho hình vuông, hình chữ nhật, hình bình hành, hình thoi và hình thang.",
              "definition": "Hỗ trợ đầy đủ các bộ tham số kích thước quen thuộc như hai đường chéo hình thoi, hai đáy & chiều cao hình thang (hoặc hình thang cân).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeQuadrilateralMetrics(kind: SpecialQuadrilateralKind, spec: SpecialQuadrilateralSpec): QuadrilateralMetrics",
                "parameters": [],
                "returnType": "QuadrilateralMetrics"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "QuadrilateralMetrics",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'quadrilateral-metrics'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeQuadrilateralMetrics } from 'fastgeo';\n\nconst rhombus = computeQuadrilateralMetrics('rhombus', { d1: 6, d2: 8 });\nconst trapezoid = computeQuadrilateralMetrics('trapezoid', { base1: 4, base2: 10, height: 4, isosceles: true });\nreturn {\n  rhombusArea: rhombus.area.value,\n  rhombusPerimeter: rhombus.perimeter.value,\n  trapezoidArea: trapezoid.area.value,\n  trapezoidMidsegment: trapezoid.midsegment?.value,\n  trapezoidPerimeter: trapezoid.perimeter.value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: QuadrilateralMetrics (metrics) bất biến."
            },
            {
              "id": "fastgeo-computecircularsegmentarea",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeCircularSegmentArea",
              "title": "Diện tích hình viên phân (phần nhỏ và phần lớn)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "CircularSegmentArea"
              },
              "summary": "Tính diện tích hình viên phân từ Arc/Sector, từ (circle, line) hoặc từ bán kính và góc ở tâm.",
              "definition": "S = 0.5 * R^2 * (theta - sin(theta)); hỗ trợ { major: true } khi lấy phần viên phân lớn.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeCircularSegmentArea(circleOrArcOrRadius, lineOrAngle?, options?): MathValue",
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
              "exampleCode": "import { computeCircularSegmentArea, createCircle, createLine } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c = createCircle('cO', [0, 0], 5);\nconst sec = createLine('d', [-6, 3], [6, 3]);\nreturn {\n  minorArea: computeCircularSegmentArea(c, sec).value,\n  majorArea: computeCircularSegmentArea(c, sec, { major: true }).value,\n  fromRadiusAngle90Deg: computeCircularSegmentArea(4, Math.PI / 2).value,\n  svg: renderSvg([c, sec]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeCircularSegmentArea → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computeannulusarea",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeAnnulusArea",
              "title": "Diện tích hình vành khăn",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "AnnulusArea"
              },
              "summary": "Tính diện tích phần nằm giữa hai đường tròn đồng tâm theo công thức pi * (R^2 - r^2).",
              "definition": "Hỗ trợ truyền hai bán kính (R, r) hoặc hai CircleEntity đồng tâm.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeAnnulusArea(outerCircleOrRadius: CircleEntity | number, innerCircleOrRadius: CircleEntity | number, options?): MathValue",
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
              "exampleCode": "import { computeAnnulusArea, createCircle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst cOut = createCircle('cOut', [0, 0], 5);\nconst cIn = createCircle('cIn', [0, 0], 3);\nreturn {\n  fromRadii: computeAnnulusArea(5, 3).value,\n  fromCircles: computeAnnulusArea(cOut, cIn).value,\n  svg: renderSvg([cOut, cIn]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeAnnulusArea → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-computelocussamples",
              "groupId": "fastgeo-geo-measurements",
              "name": "computeLocusSamples",
              "title": "Lấy mẫu quỹ tích tham số & Sinh tập điểm ngẫu nhiên có hạt giống (12 chế độ)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "LocusSamples"
              },
              "summary": "Lấy mẫu các điểm trên đường cong tham số P(t) hoặc sinh n điểm ngẫu nhiên có seed cố định trên/trong đoạn, đường thẳng, đường tròn, tam giác, cung tròn, cô-nic, hình hộp và mặt cầu.",
              "definition": "Hỗ trợ đủ 12 mode: on-segment, on-line, on-circle, in-circle, on-triangle, in-triangle, on-arc, on-conic, in-conic, in-box, on-sphere, in-sphere với mulberry32 PRNG xác định.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeLocusSamples(fnOrSpec, rangeOrCount?, stepsOrOptions?, maybeOptions?): readonly PointEntity[]",
                "parameters": [],
                "returnType": "readonly PointEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly PointEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeLocusSamples, createCircle, createTriangle, isInside } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst locusPts = computeLocusSamples((t) => [2 * Math.cos(t), Math.sin(t)], [0, 2 * Math.PI], 12);\nconst cir = createCircle('C', [0, 0], 4);\nconst tri = createTriangle('T', [-3, -2], [3, -2], [0, 4]);\nconst inCir = computeLocusSamples({ mode: 'in-circle', circle: cir }, 16, { seed: 7 });\nconst onTri = computeLocusSamples({ on: tri }, 12, { seed: 19 });\nreturn {\n  locusCount: locusPts.length,\n  inCircleAllInside: inCir.every((p) => isInside(p, cir)),\n  onTriangleCount: onTri.length,\n  svg: renderSvg([cir, tri, ...inCir, ...onTri]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của computeLocusSamples → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "fastgeo-geo-transforms",
          "name": "Phép biến hình Hình học",
          "description": "Phép tịnh tiến, quay, đối xứng, vị tự, nghịch đảo và biến hình tổng quát.",
          "items": [
            {
              "id": "fastgeo-translate",
              "groupId": "fastgeo-geo-transforms",
              "name": "translate",
              "title": "Phép tịnh tiến 2D/3D theo tọa độ (dx, dy, dz?) hoặc VectorInput",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "translate"
              },
              "summary": "Tịnh tiến điểm, đoạn thẳng, tam giác, cung, quạt, đường tròn, cô-nic, vectơ và mặt phẳng theo thành phần hoặc vectơ trực tiếp.",
              "definition": "Hỗ trợ cả translate(entity, dx, dy, dz?) và overload translate(entity, vector) với VectorEntity hoặc tuple [dx, dy] / [dx, dy, dz].",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "translate<T extends GeoEntity>(entity: T, dxOrVector: number | VectorInput, dy?: number, dz?: number): T",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createConic, createPoint, createVector, translate } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst P = createPoint('P', 1, 2);\nconst v = createVector('v', 3, -1);\nconst Q = translate(P, v);\nconst ell = createConic({ id: 'E', conicType: 'ellipse', semiMajor: 4, semiMinor: 2 });\nconst ellShifted = translate(ell, [2, 1]);\nreturn {\n  translatedPoint: [Q.x, Q.y],\n  shiftedConicCenter: [ellShifted.center.x, ellShifted.center.y],\n  svg: renderSvg([P, Q, ell, ellShifted]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của translate → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-rotate",
              "groupId": "fastgeo-geo-transforms",
              "name": "rotate",
              "title": "Phép quay 2D quanh tâm & phép quay 3D quanh trục Oxyz (hỗ trợ rad/deg)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "rotate"
              },
              "summary": "Quay mọi thực thể 2D quanh tâm (bao gồm cô-nic, cung, quạt, vectơ) hoặc quay thực thể 3D theo công thức Rodrigues quanh trục LineEntity, VectorEntity hoặc { point, direction }.",
              "definition": "Cho phép chọn đơn vị góc \"rad\" (mặc định) hoặc \"deg\" thông qua options { center?, axis?, unit? }.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "rotate<T extends GeoEntity>(entity: T, angle: number, target?: PointInput | LineEntity | RotateAxisSpec | RotateOptions): T",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createConic, createLine3D, createPoint, rotate } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst ell = createConic({ id: 'E', conicType: 'ellipse', semiMajor: 5, semiMinor: 3 });\nconst ellRot = rotate(ell, 90, { unit: 'deg' });\nconst yAxis = createLine3D('Oy', [0, 0, 0], [0, 1, 0]);\nconst p3 = createPoint('P3', 2, 0, 0);\nconst p3Rot = rotate(p3, 90, { axis: yAxis, unit: 'deg' });\nreturn {\n  rotatedConicAngleRad: ellRot.rotation,\n  rotated3DPoint: [p3Rot.x, p3Rot.y, p3Rot.z],\n  svg: renderSvg([ell, ellRot]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của rotate → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-reflect",
              "groupId": "fastgeo-geo-transforms",
              "name": "reflect",
              "title": "Phép đối xứng qua điểm, đường thẳng 2D/3D và mặt phẳng Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "reflect"
              },
              "summary": "Biến đổi đối xứng thực thể qua tâm đối xứng, đường thẳng 2D/3D, trục { point, direction } hoặc mặt phẳng Oxyz.",
              "definition": "Hỗ trợ cả đối xứng phẳng lẫn không gian Oxyz (qua PlaneEntity, LineEntity 3D hoặc { point, direction }).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "reflect<T extends GeoEntity>(entity: T, axis: LineEntity | PlaneEntity | PointInput | ReflectAxis3D): T",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, createPlane, createPoint, reflect } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst axis2d = createLine('d', [0, 0], [1, 1]);\nconst A = createPoint('A', 3, 1);\nconst A2 = reflect(A, axis2d);\n\nconst plane = createPlane({ id: 'P', normal: [1, 1, 1], d: -3 });\nconst M3 = createPoint('M3', 2, 2, 2);\nconst M3Ref = reflect(M3, plane);\nreturn {\n  reflected2D: [A2.x, A2.y],\n  reflectedPlane3D: [M3Ref.x, M3Ref.y, M3Ref.z],\n  svg: renderSvg([axis2d, A, A2]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của reflect → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-homothety",
              "groupId": "fastgeo-geo-transforms",
              "name": "homothety",
              "title": "homothety (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "homothety"
              },
              "summary": "Biểu tượng function thuộc nhóm Phép biến hình Hình học, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { homothety } from 'fastgeo';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircle, homothety } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c1 = createCircle('C1', [2, 1], 1.5);\nconst c2 = homothety(c1, [0, 0], 2);\nreturn { r1: c1.radius, r2: c2.radius, c2Center: [c2.center.x, c2.center.y], svg: renderSvg([c1, c2]) };",
              "exampleCaption": "Đầu vào: tham số mẫu của homothety → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-invert",
              "groupId": "fastgeo-geo-transforms",
              "name": "invert",
              "title": "Phép nghịch đảo 2D qua đường tròn & 3D qua mặt cầu (hỗ trợ phương tích âm)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "invert"
              },
              "summary": "Nghịch đảo điểm, đường thẳng 2D/3D, đường tròn 2D/3D, mặt phẳng và mặt cầu qua CircleEntity, SphereEntity hoặc { center, radius | power }.",
              "definition": "Biến đổi bảo toàn đường/tròn tổng quát trong cả mặt phẳng lẫn Oxyz; tự xử lý trường hợp đi qua tâm nghịch đảo (đường <-> tròn, mặt phẳng <-> mặt cầu).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "invert(entity: PointEntity | LineEntity | CircleEntity | PlaneEntity | SphereEntity, target: CircleEntity | SphereEntity | InversionSpec)",
                "parameters": [],
                "returnType": "PointEntity | LineEntity | CircleEntity | PlaneEntity | SphereEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "PointEntity | LineEntity | CircleEntity | PlaneEntity | SphereEntity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircle, createLine, createPlane, createPoint, createSphere, invert } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst invC = createCircle('Inv', [0, 0], 3);\nconst L = createLine('L', [6, -2], [6, 2]);\nconst L_inv = invert(L, invC);\nconst sph = createSphere('S', [0, 0, 0], 2);\nconst P3_neg = invert(createPoint('P', 2, 0, 0), { center: [0, 0, 0], power: -4 });\nconst planeZ4 = createPlane({ id: 'Z4', normal: [0, 0, 1], point: [0, 0, 4] });\nconst sphImg = invert(planeZ4, sph);\nreturn {\n  invertedLineCenter: L_inv.kind === 'circle' ? [L_inv.center.x, L_inv.center.y] : null,\n  negativePowerPt: [P3_neg.x, P3_neg.y, P3_neg.z],\n  planeToSphereRadius: sphImg.kind === 'sphere' ? sphImg.radius : null,\n  svg: renderSvg([invC, L, L_inv]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của invert → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createsimilaritycenter",
              "groupId": "fastgeo-geo-transforms",
              "name": "createSimilarityCenter",
              "title": "Tâm vị tự (2 đường tròn/cầu) & Tâm đồng dạng xoắn (2 đoạn thẳng)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "SimilarityCenter"
              },
              "summary": "Tìm tâm vị tự ngoài/trong của hai đường tròn 2D hoặc hai mặt cầu Oxyz, và tìm tâm đồng dạng xoắn (spiral similarity center) biến đoạn AB thành đoạn CD trong 2D hoặc 3D đồng phẳng.",
              "definition": "Với 2 hình tròn/cầu: S+ = (r1*O2 - r2*O1)/(r1 - r2), S- = (r1*O2 + r2*O1)/(r1 + r2). Với 2 đoạn AB và CD: s = (b*c - a*d)/((b - a) - (d - c)) trên mặt phẳng phức địa phương.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createSimilarityCenter(id, c1OrSeg1, c2OrSeg2, options?) | createSimilarityCenter(id, A, B, C, D, options?)",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createCircle, createSimilarityCenter } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst c1 = createCircle('c1', [0, 0], 3);\nconst c2 = createCircle('c2', [6, 0], 1);\nconst Splus = createSimilarityCenter('S_ext', c1, c2, { kind: 'external' });\nconst Sminus = createSimilarityCenter('S_int', c1, c2, { kind: 'internal' });\nconst Sspiral = createSimilarityCenter('S_sp', [1, 0], [3, 0], [0, 2], [0, 6]);\nreturn {\n  external: [Splus.x, Splus.y],\n  internal: [Sminus.x, Sminus.y],\n  spiralCenter: [Sspiral.x, Sspiral.y],\n  svg: renderSvg([c1, c2, Splus, Sminus, Sspiral]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createSimilarityCenter → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-transformgeo",
              "groupId": "fastgeo-geo-transforms",
              "name": "transformGeo",
              "title": "Bộ điều phối phép biến hình (tịnh tiến, quay, đối xứng, vị tự, nghịch đảo, xoắn, đối xứng trượt, chép góc)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "transformGeo"
              },
              "summary": "Áp dụng linh hoạt 8 phép biến hình qua TransformSpec: translate, rotate, reflect, homothety, invert, spiral, glide-reflection và angle-copy.",
              "definition": "Bổ sung 3 phép biến hình hợp thành 1 bước: spiral (vị tự quay), glide-reflection (đối xứng trượt 2D/3D) và angle-copy (quay theo góc định hướng).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "transformGeo(entity: GeoEntity, spec: TransformSpec): GeoEntity",
                "parameters": [],
                "returnType": "GeoEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "GeoEntity",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, createPoint, transformGeo } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst P = createPoint('P', 2, 1);\nconst P_spiral = transformGeo(P, { type: 'spiral', center: [0, 0], ratio: 2, angle: 90, unit: 'deg' });\nconst axis = createLine('Ox', [0, 0], [1, 0]);\nconst P_glide = transformGeo(P, { type: 'glide-reflection', axis, distance: 3 });\nconst P_copy = transformGeo(P, { type: 'angle-copy', between: [[1, 0], [0, 0], [0, 1]], vertex: [0, 0] });\nreturn {\n  spiral: [P_spiral.x, P_spiral.y],\n  glideReflection: [P_glide.x, P_glide.y],\n  angleCopy: [P_copy.x, P_copy.y],\n  svg: renderSvg([axis, P, P_spiral, P_glide, P_copy]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của transformGeo → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "fastgeo-geo-3d",
          "name": "Hình học Không gian 3D (Oxyz)",
          "description": "Mặt phẳng, đường thẳng 3D, hình cầu, thể tích khối đa diện và giao tuyến.",
          "items": [
            {
              "id": "fastgeo-createline3d",
              "groupId": "fastgeo-geo-3d",
              "name": "createLine3D",
              "title": "Đường thẳng trong không gian Oxyz (tham số / chính tắc)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Line3D"
              },
              "summary": "Khởi tạo đường thẳng 3D trong Oxyz từ điểm đi qua và vectơ chỉ phương hoặc từ hai điểm 3D.",
              "definition": "Lưu trữ is3D = true và vectơ chỉ phương đơn vị direction: [ux, uy, uz], tương thích với computeDistance, computeAngle, isParallel, isPerpendicular và intersectLines.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createLine3D(id: Identifier, point: PointInput, direction: VectorEntity | Point3D, options?): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeAngle, computeDistance, createLine3D, createPlane, formatGeo, intersectLines, isParallel } from 'fastgeo';\n\nconst d1 = createLine3D('d1', [1, 0, 2], [2, 0, 0]);\nconst d2 = createLine3D({ id: 'd2', point: [4, -1, 2], direction: [0, 3, 0] });\nconst planeXY = createPlane({ id: 'Oxy', point: [0, 0, 0], normal: [0, 0, 1] });\nconst hit = intersectLines('M', d1, d2);\nreturn {\n  formatted: formatGeo(d1),\n  intersection: [hit.x, hit.y, hit.z],\n  angleDeg: ((computeAngle(d1, d2).value ?? 0) * 180) / Math.PI,\n  parallelToOxy: isParallel(d1, planeXY),\n  distToOxy: computeDistance(d1, planeXY).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LineEntity (entity) bất biến."
            },
            {
              "id": "fastgeo-createplane",
              "groupId": "fastgeo-geo-3d",
              "name": "createPlane",
              "title": "Khởi tạo mặt phẳng Oxyz (VTCP, đoạn chắn, tiếp diện, phân giác, đẳng phương, mặt đối cực)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Plane"
              },
              "summary": "Tạo PlaneEntity 3D qua 3 điểm, điểm + pháp tuyến, 2 VTCP, đoạn chắn, mặt tọa độ (xy/yz/zx), trung trực đoạn 3D, tiếp diện mặt cầu, mặt phân giác, mặt phẳng đẳng phương hoặc mặt phẳng đối cực polarOf của điểm qua mặt cầu.",
              "definition": "Mặt phẳng được chuẩn hóa dạng ax + by + cz + d = 0 với normal đơn vị.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPlane(options: CreatePlaneOptions) | createPlane(id, point, normal, options?)",
                "parameters": [],
                "returnType": "PlaneEntity"
              },
              "outputContract": {
                "kind": "entity",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDistance, createPlane, createSphere, formatGeo } from 'fastgeo';\n\nconst oxy = createPlane({ id: 'Oxy', special: 'Oxy' });\nconst pInt = createPlane({ id: 'P', intercepts: [2, 3, 6] });\nconst sph = createSphere('S', [0, 0, 0], 3);\nconst pTan = createPlane({ id: 'T', tangentTo: sph, at: [1, 2, 2] });\nconst pPolar = createPlane({ id: 'Pol', polarOf: { sphere: sph, point: [0, 0, 9] } });\nreturn {\n  oxy: formatGeo(oxy),\n  pInt: formatGeo(pInt),\n  distToSphereCenter: computeDistance([0, 0, 0], pTan).value,\n  polarPlane: formatGeo(pPolar),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PlaneEntity (entity) bất biến."
            },
            {
              "id": "fastgeo-createsphere",
              "groupId": "fastgeo-geo-3d",
              "name": "createSphere",
              "title": "Khởi tạo mặt cầu Oxyz (hệ số bậc 2, đường kính, 4 điểm, đồng tâm, tiếp xúc mặt phẳng)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Sphere"
              },
              "summary": "Dựng SphereEntity từ tâm–bán kính, điểm đi qua, đường kính, 4 điểm không đồng phẳng, phương trình khai triển, đồng tâm hoặc tiếp xúc mặt phẳng.",
              "definition": "Hỗ trợ cả [D, E, F, G] và [A, B, C, D, E] cho phương trình mặt cầu trong Oxyz.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createSphere(options: CreateSphereOptions) | createSphere(id, center, radiusOrThrough, options?)",
                "parameters": [],
                "returnType": "SphereEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "SphereEntity",
                "fields": [
                  {
                    "name": "center",
                    "type": "PointEntity"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPlane, createSphere, formatGeo } from 'fastgeo';\n\nconst s1 = createSphere({ id: 'S1', coefficients: [-2, 4, -6, -11] });\nconst plane = createPlane({ id: 'P', normal: [0, 0, 1], d: -1 });\nconst s2 = createSphere({ id: 'S2', concentricTo: s1, tangentTo: plane });\nreturn {\n  sphere1: formatGeo(s1),\n  sphere2Radius: s2.radius,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SphereEntity (entity) bất biến."
            },
            {
              "id": "fastgeo-intersectplanes",
              "groupId": "fastgeo-geo-3d",
              "name": "intersectPlanes",
              "title": "Giao tuyến của hai mặt phẳng trong Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "intersectPlanes"
              },
              "summary": "Xác định đường thẳng giao tuyến (P) ∩ (Q) của hai mặt phẳng không song song trong không gian Oxyz.",
              "definition": "Tính vectơ chỉ phương bằng tích có hướng hai vectơ pháp tuyến và một điểm chung trên giao tuyến; báo lỗi COMPUTATION_FAILED nếu hai mặt phẳng song song hoặc trùng nhau.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "intersectPlanes(id: Identifier, p1: PlaneEntity, p2: PlaneEntity, options?: { tolerance?: number; meta? }): LineEntity",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDistance, createPlane, formatGeo, intersectPlanes, isParallel } from 'fastgeo';\n\nconst P = createPlane({ id: 'P', normal: [1, 1, 1], d: -3 });\nconst Q = createPlane({ id: 'Q', normal: [1, -1, 1], d: -1 });\nconst line = intersectPlanes('inter', P, Q);\nreturn {\n  line: formatGeo(line),\n  direction: line.direction,\n  parallelToP: isParallel(line, P),\n  distP1ToQ: computeDistance(line.p1, Q).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LineEntity (metrics) bất biến."
            },
            {
              "id": "fastgeo-intersectlineplane",
              "groupId": "fastgeo-geo-3d",
              "name": "intersectLinePlane",
              "title": "Giao điểm của đường thẳng và mặt phẳng trong không gian Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "intersectLinePlane"
              },
              "summary": "Tìm giao điểm duy nhất của đường thẳng (2D hoặc 3D) với mặt phẳng ax + by + cz + d = 0, có hỗ trợ domain (\"line\"|\"segment\"|\"ray\").",
              "definition": "Giải tham số t từ phương trình đường thẳng P0 + t*u và phương trình mặt phẳng; báo lỗi nếu đường thẳng song song hoặc nằm trong mặt phẳng.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "intersectLinePlane(id: Identifier, line: LineEntity, plane: PlaneEntity, options?: { domain?; tolerance?; meta? }): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDistance, createLine3D, createPlane, intersectLinePlane } from 'fastgeo';\n\nconst plane = createPlane({ id: 'P', coeffs: [1, 1, 1, -6] });\nconst d = createLine3D('d', [0, 0, 0], [1, 2, 3]);\nconst M = intersectLinePlane('M', d, plane);\nreturn {\n  point: [M.x, M.y, M.z],\n  distToPlane: computeDistance(M, plane).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PointEntity (metrics) bất biến."
            },
            {
              "id": "fastgeo-intersectlinesphere",
              "groupId": "fastgeo-geo-3d",
              "name": "intersectLineSphere",
              "title": "Giao điểm của đường thẳng và mặt cầu Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "intersectLineSphere"
              },
              "summary": "Tìm 0, 1 (tiếp xúc) hoặc 2 giao điểm 3D giữa đường thẳng (2D/3D) và mặt cầu trong không gian Oxyz.",
              "definition": "Chiếu tâm mặt cầu lên đường thẳng d để tính khoảng cách và giải tham số giao điểm; luôn trả về mảng PointEntity 3D bất biến.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "intersectLineSphere(line: LineEntity, sphere: SphereEntity, options?: { idPrefix?: string; tolerance?: number; meta? }): readonly PointEntity[]",
                "parameters": [],
                "returnType": "readonly PointEntity[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly PointEntity[]",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine3D, createSphere, intersectLineSphere } from 'fastgeo';\n\nconst S = createSphere({ id: 'S', p1: [0, 0, -5], p2: [0, 0, 5] });\nconst d = createLine3D('d', [3, 0, 0], [0, 1, 0]);\nconst hits = intersectLineSphere(d, S, { idPrefix: 'M' });\nreturn {\n  count: hits.length,\n  points: hits.map((p) => [p.x, p.y, p.z]),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly PointEntity[] (metrics) bất biến."
            },
            {
              "id": "fastgeo-intersectsphereplane",
              "groupId": "fastgeo-geo-3d",
              "name": "intersectSpherePlane",
              "title": "Đường tròn giao tuyến của mặt cầu và mặt phẳng Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "intersectSpherePlane"
              },
              "summary": "Tìm đường tròn giao tuyến 3D (H, r) khi mặt phẳng (P) cắt mặt cầu (S) trong không gian Oxyz.",
              "definition": "Trả về CircleEntity 3D có tâm H là hình chiếu của tâm cầu xuống (P), bán kính r = sqrt(R^2 - d^2) và vectơ pháp tuyến normal; báo lỗi COMPUTATION_FAILED nếu không cắt hoặc tiếp xúc.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "intersectSpherePlane(id: Identifier, sphere: SphereEntity, plane: PlaneEntity, options?: { tolerance?: number; meta? }): CircleEntity",
                "parameters": [],
                "returnType": "CircleEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPlane, createSphere, formatGeo, getValue, intersectSpherePlane } from 'fastgeo';\n\nconst S = createSphere('S', [1, 2, -1], 5);\nconst P = createPlane({ id: 'P', normal: [0, 0, 1], d: -2 });\nconst cir = intersectSpherePlane('C', S, P);\nreturn {\n  formatted: formatGeo(cir),\n  center: [cir.center.x, cir.center.y, cir.center.z],\n  radius: cir.radius,\n  area: getValue(cir, 'area').value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CircleEntity (metrics) bất biến."
            },
            {
              "id": "fastgeo-projectpointonplane",
              "groupId": "fastgeo-geo-3d",
              "name": "projectPointOnPlane",
              "title": "Hình chiếu vuông góc của điểm lên mặt phẳng Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "projectPointOnPlane"
              },
              "summary": "Tìm hình chiếu trực giao H của điểm M(x, y, z) lên mặt phẳng ax + by + cz + d = 0 trong Oxyz.",
              "definition": "Chiếu trực giao điểm M theo vectơ pháp tuyến của PlaneEntity và trả về PointEntity 3D.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "projectPointOnPlane(id: Identifier, point: PointInput, plane: PlaneEntity, options?: { meta? }): PointEntity",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "metrics",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDistance, createPlane, createPoint, projectPointOnPlane } from 'fastgeo';\n\nconst plane = createPlane({ id: 'P', normal: [1, 1, 1], d: -3 });\nconst M = createPoint('M', 2, 2, 2);\nconst H = projectPointOnPlane('H', M, plane);\nreturn {\n  projection: [H.x, H.y, H.z],\n  distFromHToPlane: computeDistance(H, plane).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PointEntity (metrics) bất biến."
            },
            {
              "id": "fastgeo-computetetrahedronvolume",
              "groupId": "fastgeo-geo-3d",
              "name": "computeTetrahedronVolume",
              "title": "Thể tích khối tứ diện ABCD trong Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TetrahedronVolume"
              },
              "summary": "Tính V_ABCD = (1/6) | [AB, AC] . AD | từ bốn điểm bất kỳ trong không gian.",
              "definition": "Tương thích cả PointEntity và bộ tọa độ [x, y, z].",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTetrahedronVolume(a: PointInput, b: PointInput, c: PointInput, d: PointInput): MathValue",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeTetrahedronVolume, createPoint } from 'fastgeo';\n\nconst A = createPoint('A', 0, 0, 0);\nconst B = createPoint('B', 3, 0, 0);\nconst C = createPoint('C', 0, 4, 0);\nconst D = createPoint('D', 0, 0, 5);\nreturn {\n  volume: computeTetrahedronVolume(A, B, C, D).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastgeo-computeparallelepipedvolume",
              "groupId": "fastgeo-geo-3d",
              "name": "computeParallelepipedVolume",
              "title": "Thể tích khối hộp từ 3 cạnh hoặc 4 đỉnh (Oxyz)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "ParallelepipedVolume"
              },
              "summary": "Tính |[u, v] . w| từ 3 vectơ cạnh chung đỉnh hoặc từ 4 điểm (A, B, C, D) đại diện cho AB, AC, AD.",
              "definition": "Hỗ trợ hai overload: (u, v, w) cho 3 vectơ và (A, B, C, D) cho 4 đỉnh.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeParallelepipedVolume(uOrA, vOrB, wOrC, d?): MathValue",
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
              "exampleCode": "import { computeParallelepipedVolume } from 'fastgeo';\n\nreturn {\n  fromVectors: computeParallelepipedVolume([1, 2, -1], [3, -1, 4], [2, 1, 5]).value,\n  fromPoints: computeParallelepipedVolume([0, 0, 0], [3, 0, 0], [0, 4, 0], [0, 0, 5]).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computespheresectionradius",
              "groupId": "fastgeo-geo-3d",
              "name": "computeSphereSectionRadius",
              "title": "Bán kính đường tròn giao tuyến mặt cầu và mặt phẳng",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "SphereSectionRadius"
              },
              "summary": "Tính r = sqrt(R^2 - d(I, (P))^2); trả về 0 khi tiếp xúc và báo lỗi nếu mặt phẳng không cắt mặt cầu.",
              "definition": "Phục vụ bài toán thiết diện mặt cầu cắt bởi mặt phẳng trong Oxyz.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSphereSectionRadius(sphere: SphereEntity, plane: PlaneEntity, options?): MathValue",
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
              "exampleCode": "import { computeSphereSectionRadius, createPlane, createSphere } from 'fastgeo';\n\nconst S = createSphere('S', [1, 2, 3], 5);\nconst P = createPlane('P', [1, 2, 6], [0, 0, 1]);\nreturn {\n  sectionRadius: computeSphereSectionRadius(S, P).value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-computesolidmetrics",
              "groupId": "fastgeo-geo-3d",
              "name": "computeSolidMetrics",
              "title": "Diện tích xung quanh, toàn phần & thể tích khối không gian THPT",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "SolidMetrics"
              },
              "summary": "Tính kích thước, S_xq, S_tp và thể tích V cho hình nón, trụ, nón cụt, cầu, lập phương, hộp chữ nhật, lăng trụ, chóp và tứ diện.",
              "definition": "Hỗ trợ cả tham số hình học (bán kính, chiều cao, đường sinh) lẫn tọa độ 3D đa diện (basePoints, apex, vertices).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSolidMetrics(kind: SolidKind, spec: SolidSpec): SolidMetrics",
                "parameters": [],
                "returnType": "SolidMetrics"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SolidMetrics",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'solid-metrics'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeSolidMetrics } from 'fastgeo';\n\nconst cone = computeSolidMetrics('cone', { radius: 3, height: 4 });\nconst cyl = computeSolidMetrics('cylinder', { diameter: 6, height: 5 });\nconst pyr = computeSolidMetrics('pyramid', {\n  basePoints: [[0, 0, 0], [4, 0, 0], [4, 4, 0], [0, 4, 0]],\n  apex: [2, 2, 6],\n});\nreturn {\n  coneSlant: cone.slantHeight?.value,\n  coneTotalArea: cone.totalArea?.value,\n  coneVolume: cone.volume.value,\n  cylVolume: cyl.volume.value,\n  pyramidVolume: pyr.volume.value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolidMetrics (metrics) bất biến."
            },
            {
              "id": "fastgeo-solvelineplaneextrema",
              "groupId": "fastgeo-geo-3d",
              "name": "solveLinePlaneExtrema",
              "title": "Bài toán cực trị trên đường thẳng Oxy hoặc mặt phẳng Oxyz",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "solve",
                "targetObject": "LinePlaneExtrema"
              },
              "summary": "Giải min(MA + MB), max|MA - MB|, min(sum w_i MP_i^2) và min|sum w_i vec(MP_i)| với M chạy trên đường thẳng hoặc mặt phẳng.",
              "definition": "Hỗ trợ đường thẳng 2D/3D và mặt phẳng 3D với phép đối xứng giải tích và tâm tỉ cự.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveLinePlaneExtrema(target: LineEntity | PlaneEntity, points: readonly PointInput[], options?): LinePlaneExtremaResult",
                "parameters": [],
                "returnType": "LinePlaneExtremaResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LinePlaneExtremaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'line-plane-extrema'"
                  },
                  {
                    "name": "objective",
                    "type": "LinePlaneExtremaObjective"
                  },
                  {
                    "name": "mode",
                    "type": "'min' | 'max'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLine, createPlane, solveLinePlaneExtrema } from 'fastgeo';\n\nconst ox = createLine('ox', [0, 0], [1, 0]);\nconst sumMin = solveLinePlaneExtrema(ox, [[0, 1], [4, 3]], { objective: 'sum-distances' });\nconst diffMax = solveLinePlaneExtrema(ox, [[0, 1], [2, 3]], { objective: 'diff-distances' });\nconst pZ0 = createPlane('P', [0, 0, 0], [0, 0, 1]);\nconst vecMin = solveLinePlaneExtrema(pZ0, [[1, 2, 3], [4, -1, 6]], {\n  objective: 'weighted-vector',\n  weights: [2, 1],\n});\nreturn {\n  sumMinPoint: [sumMin.point.x, sumMin.point.y],\n  sumMinValue: sumMin.value.value,\n  diffMaxPoint: [diffMax.point.x, diffMax.point.y],\n  vecMinPoint: [vecMin.point.x, vecMin.point.y, vecMin.point.z],\n  vecMinValue: vecMin.value.value,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePlaneExtremaResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastgeo-geo-solver-expr",
          "name": "Giải toán, Biểu thức & Kiểm định",
          "description": "Giải bài toán hình học, tối ưu, đánh giá biểu thức và kiểm định quan hệ.",
          "items": [
            {
              "id": "fastgeo-solvegeo",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "solveGeo",
              "title": "Giải phương trình hình học số & Bộ đo lường có cấu trúc GeoSolveSpec",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "solve",
                "targetObject": "Geo"
              },
              "summary": "Tìm nghiệm số theo vector tham số ban đầu hoặc thực hiện phép đo trực tiếp theo spec (distance, angle, area, polygon-area, perimeter, tetrahedron-volume, power, barycentric-coords).",
              "definition": "Khi truyền hàm mục tiêu f(params) -> number, giải f(x) = 0 bằng tìm kiếm tọa độ; khi truyền object { type, ... }, trả về trực tiếp kết quả đo 2D/3D.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveGeo(objectiveOrSpec, initialGuess?, options?): SolveResult | MathValue | TrigRatiosResult | readonly [number, number, number]",
                "parameters": [],
                "returnType": "MathValue | TrigRatiosResult | readonly [number, number, number]"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "MathValue | TrigRatiosResult | readonly [number, number, number]",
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
              "exampleCode": "import { createTriangle, solveGeo } from 'fastgeo';\n\nconst root = solveGeo(([x = 0]) => x * x - 9, [1.5]);\nconst tri = createTriangle('T', [0, 0], [4, 0], [0, 3]);\nconst ang = solveGeo({ type: 'angle', between: [[1, 0], [0, 0], [0, 1]], unit: 'deg' });\nconst signed = solveGeo({ type: 'polygon-area', points: [[0, 0], [0, 3], [4, 0]], signed: true });\nreturn {\n  rootX: root.params[0],\n  angleDeg: ang.angle.value,\n  signedArea: signed.value,\n  bary: solveGeo({ type: 'barycentric-coords', point: [1, 1], triangle: tri }),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue | TrigRatiosResult | readonly [number, number, number] (math-value) bất biến."
            },
            {
              "id": "fastgeo-solveoptimization",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "solveOptimization",
              "title": "solveOptimization (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "solve",
                "targetObject": "Optimization"
              },
              "summary": "Biểu tượng function thuộc nhóm Giải toán, Biểu thức & Kiểm định, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveOptimization } from 'fastgeo';",
                "parameters": [],
                "returnType": "OptimizeResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "OptimizeResult",
                "fields": [
                  {
                    "name": "params",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "value",
                    "type": "number"
                  },
                  {
                    "name": "iterations",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveOptimization } from 'fastgeo';\n\nconst opt = solveOptimization(([x]) => (x - 2.5) ** 2 + 4, [[0, 5]], { tolerance: 1e-6 });\nreturn { bestParams: opt.params, bestValue: opt.value };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OptimizeResult (metrics) bất biến."
            },
            {
              "id": "fastgeo-assertrelation",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "assertRelation",
              "title": "Kiểm chứng định lý & quan hệ hình học kèm sai số định lượng (residual)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Relation"
              },
              "summary": "Kiểm tra 17 quan hệ hình học và trả về AssertResult { passed, residual, tolerance, message }.",
              "definition": "Hỗ trợ: collinear, concyclic, concurrent, parallel, perpendicular, orthogonal, tangent, inside, between, on-segment, midpoint, equal, equal-distances, power, equal-power, bisector, supplementary.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "assertRelation(relation: RelationKind, args: readonly unknown[], options?: AssertRelationOptions): AssertResult",
                "parameters": [],
                "returnType": "AssertResult"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "AssertResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'assert-result'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { assertRelation, createAngleBisector, createCircle } from 'fastgeo';\n\nconst cA = createCircle('CA', [0, 0], 1);\nconst cB = createCircle('CB', [4, 0], 3);\nconst bis = createAngleBisector('bis', [4, 0], [0, 0], [0, 4]);\nreturn {\n  midpoint: assertRelation('midpoint', [[2, 0], [0, 0], [4, 0]]).passed,\n  equalDistances: assertRelation('equal-distances', [[[0, 0], [3, 4]], [[1, 1], [4, 5]]]).passed,\n  equalPower: assertRelation('equal-power', [[1, 5], cA, [1, 5], cB]).passed,\n  bisector: assertRelation('bisector', [bis, [4, 0], [0, 0], [0, 4]]).passed,\n  supplementary: assertRelation('supplementary', [55, 125], { unit: 'deg' }).passed,\n  collinearResidual: assertRelation('collinear', [[0, 0], [2, 0], [5, 1]]).residual,\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-checkvalue",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "checkValue",
              "title": "So sánh giá trị số / MathValue / BigRat theo sai số tuyệt đối hoặc tương đối",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Value"
              },
              "summary": "Kiểm tra hai giá trị có xấp xỉ bằng nhau trong ngưỡng tolerance (hỗ trợ { tolerance, relative: true }).",
              "definition": "Hỗ trợ so sánh số thực, MathValue từ hàm tính toán và phân số chính xác BigRat.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "checkValue(actual: number | MathValue | BigRat, expected: number | MathValue | BigRat, toleranceOrOptions?: number | CheckValueOptions): boolean",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { checkValue, computeDistance } from 'fastgeo';\n\nconst d = computeDistance([0, 0], [3, 4]);\nreturn {\n  exact5: checkValue(d, 5),\n  bigRatMatch: checkValue({ num: 1n, den: 3n }, 1 / 3),\n  relativeMatch: checkValue(1000, 1005, { tolerance: 0.01, relative: true }),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-evalexpr",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "evalExpr",
              "title": "Đánh giá biểu thức toán học an toàn kèm truy xuất thuộc tính id.attr",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "evalExpr"
              },
              "summary": "Parser đệ quy an toàn (không dùng eval) hỗ trợ biến số, MathValue, thuộc tính thực thể GeoEntity (A.x, tri.area, tri.signedArea) và hàm lượng giác/đổi góc.",
              "definition": "Hỗ trợ rad(deg), deg(rad), cot, sec, csc, cbrt, clamp, pow cùng các hằng pi, e, tau.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "evalExpr(expr: string, scope?: Record<string, ExprScopeValue>): MathValue",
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
              "exampleCode": "import { createCircle, createPoint, createTriangle, evalExpr } from 'fastgeo';\n\nconst A = createPoint('A', 2, 5);\nconst tri = createTriangle('T', [0, 0], [4, 0], [0, 3]);\nconst cir = createCircle('C', [0, 0], 3);\nconst res = evalExpr('A.x + tri.area * sin(rad(30)) + cir.radius + deg(pi / 6)', { A, tri, cir });\nreturn { value: res.value, display: res.display };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-getvalue",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "getValue",
              "title": "Truy xuất thuộc tính số học với tùy chọn strict, unit & định dạng",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "Value"
              },
              "summary": "Đọc các thuộc tính hình học từ mọi GeoEntity (bao gồm đường dẫn center.x, signedArea, angleA..C); hỗ trợ { strict: false } trả về nan thay vì báo lỗi.",
              "definition": "Có thể kết hợp { unit: \"deg\", format: \"surd\" | \"frac\" | \"dec\" | \"raw\", parenthesized: true } để xuất trực tiếp biểu thức toán học.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "getValue(entity: GeoEntity, property: string, options?: GetValueOptions): MathValue",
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
              "exampleCode": "import { createTriangle, getValue } from 'fastgeo';\n\nconst tri = createTriangle('T', [0, 0], [0, 3], [4, 0]);\nreturn {\n  signedArea: getValue(tri, 'signedArea', { format: 'frac', parenthesized: true }).display,\n  angleADeg: getValue(tri, 'angleA', { unit: 'deg', precision: 1 }).value,\n  missingSafe: getValue(tri, 'unknownProp', { strict: false }).display,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastgeo-formatgeo",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "formatGeo",
              "title": "Định dạng thực thể và giá trị số theo dec, frac, surd (căn thức) hoặc raw",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "format",
                "targetObject": "Geo"
              },
              "summary": "Chuyển GeoEntity, MathValue hoặc số thực sang chuỗi toán học gọn với phân số liên phân (frac) và căn bậc hai/bội số π (surd).",
              "definition": "Hỗ trợ parenthesized: true để bọc dấu ngoặc an toàn khi ghép vào công thức đại số.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "formatGeo(entityOrValue: GeoEntity | MathValue | number, options?: FormatGeoOptions): string",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { createPoint, formatGeo } from 'fastgeo';\n\nreturn {\n  frac: formatGeo(-0.75, { format: 'frac', parenthesized: true }),\n  surdRoot: formatGeo(2 * Math.sqrt(3), { format: 'surd' }),\n  surdPi: formatGeo((3 * Math.PI) / 4, { format: 'surd' }),\n  pointSurd: formatGeo(createPoint('Q', 0.5, -Math.SQRT2), { format: 'surd' }),\n};",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastgeo-isdefined",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "isDefined",
              "title": "Kiểm tra giá trị, thực thể hoặc thuộc tính tồn tại và hữu hạn",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Defined"
              },
              "summary": "Kiểm tra GeoEntity, số thực, MathValue, BigRat hoặc thuộc tính prop (vd. isDefined(tri, \"area\")) có xác định và hữu hạn hay không.",
              "definition": "Trả về true nếu giá trị hoặc thuộc tính truy xuất từ thực thể khác null/undefined và mọi thành phần số đều hữu hạn (Number.isFinite).",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isDefined(value: unknown, prop?: string): boolean",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createCircle, createTriangle, isDefined } from 'fastgeo';\n\nconst tri = createTriangle('ABC', [0, 0], [4, 0], [0, 3]);\nconst cir = createCircle('C', [1, 2], 5);\nreturn {\n  triArea: isDefined(tri, 'area'),\n  centerX: isDefined(cir, 'center.x'),\n  missingProp: isDefined(tri, 'unknownAttr'),\n  nanValue: isDefined(Number.NaN),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-istype",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "isType",
              "title": "Kiểm tra kiểu thực thể hình học (bao gồm phân loại 2D/3D, segment, conic)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "check",
                "targetObject": "Type"
              },
              "summary": "Kiểm tra thực thể khớp với một kiểu, chuỗi nhiều kiểu cách nhau bởi dấu phẩy (\"line2d,line3d\") hoặc mảng kiểu.",
              "definition": "Hỗ trợ cả CoreEntityKind và bí danh chi tiết: point2d, point3d, line2d, line3d, segment, circle2d, circle3d, vector2d, vector3d, ellipse, hyperbola, parabola, annulus, circular-segment.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isType(entity: unknown, kind: CoreEntityKind | string | readonly (CoreEntityKind | string)[]): boolean",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createConic, createLine, createLine3D, createPoint, isType } from 'fastgeo';\n\nconst seg = createLine('AB', [0, 0], [4, 0], { segment: true });\nconst l3d = createLine3D('d', [0, 0, 0], [1, 1, 1]);\nconst ell = createConic({ id: 'E', foci: [[-3, 0], [3, 0]], sumDistances: 10 });\nreturn {\n  isSeg: isType(seg, 'segment'),\n  isLineAnyDim: isType(l3d, 'line2d,line3d'),\n  isPoint3D: isType(createPoint('P', 1, 2, 3), 'point3d'),\n  isEllipse: isType(ell, ['ellipse', 'parabola']),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastgeo-gettypeof",
              "groupId": "fastgeo-geo-solver-expr",
              "name": "getTypeOf",
              "title": "getTypeOf (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "TypeOf"
              },
              "summary": "Biểu tượng function thuộc nhóm Giải toán, Biểu thức & Kiểm định, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTypeOf } from 'fastgeo';",
                "parameters": [],
                "returnType": "CoreEntityKind | 'unknown'"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CoreEntityKind | 'unknown'",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCircle, createPoint, getTypeOf } from 'fastgeo';\n\nconst P = createPoint('P', 1, 2);\nconst C = createCircle('C', P, 4);\nreturn { pKind: getTypeOf(P), cKind: getTypeOf(C), unknownKind: getTypeOf({}) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoreEntityKind | 'unknown' (metrics) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastgeo-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastgeo-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastgeo-axeslayer",
              "groupId": "fastgeo-graphics-scenes",
              "name": "axesLayer",
              "title": "axesLayer (fastgeo/ir)",
              "kind": "function",
              "subpath": "fastgeo/ir",
              "exportSubpaths": [
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgeo/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'fastgeo/ir';",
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
              "exampleCode": "import { axesLayer, fitViewport } from 'fastgeo/ir';\n\nconst vp = fitViewport([[-4, -3], [4, 3]], { width: 320, height: 240 });\nconst layer = axesLayer(vp, 'sgk-vietnam');\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-legendlayer",
              "groupId": "fastgeo-graphics-scenes",
              "name": "legendLayer",
              "title": "legendLayer (fastgeo/ir)",
              "kind": "function",
              "subpath": "fastgeo/ir",
              "exportSubpaths": [
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgeo/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'fastgeo/ir';",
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
              "exampleCode": "import { fitViewport, legendLayer } from 'fastgeo/ir';\n\nconst vp = fitViewport([[0, 0], [4, 4]], { width: 360, height: 240 });\nconst layer = legendLayer([\n  { label: 'Triangle ABC', color: '#1d4ed8' },\n  { label: 'Circumcircle', color: '#dc2626', dash: [4, 3] },\n], vp);\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-buildscene",
              "groupId": "fastgeo-graphics-scenes",
              "name": "buildScene",
              "title": "buildScene (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildScene } from 'fastgeo';",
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
              "exampleCode": "import { createCircle, createTriangle } from 'fastgeo';\nimport { buildScene } from 'fastgeo/ir';\n\nconst tri = createTriangle('ABC', [0, 0], [4, 0], [1, 3]);\nconst c = createCircle('C', [2, 1], 2.2);\nconst scene = buildScene([tri, c], { title: 'Triangle & Circle', theme: 'sgk-vietnam' });\nreturn { title: scene.title, layerCount: scene.layers.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-createscenebuilder",
              "groupId": "fastgeo-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'fastgeo';",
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
              "exampleCode": "import { createSceneBuilder } from 'fastgeo/ir';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst scene = createSceneBuilder({ title: 'Builder Demo', bounds: { x: [-1, 5], y: [-1, 4] } })\n  .addPolyline({ id: 'poly', points: [[0, 0], [4, 0], [2, 3]], closed: true, stroke: '#1d4ed8' })\n  .addCircle({ id: 'dot', center: [2, 1], radiusPx: 4, fill: '#b91c1c' })\n  .build();\nreturn { layers: scene.layers.length, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createSceneBuilder → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createprojector3d",
              "groupId": "fastgeo-graphics-scenes",
              "name": "createProjector3D",
              "title": "createProjector3D (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Projector3D"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createProjector3D } from 'fastgeo';",
                "parameters": [],
                "returnType": "Projector3D"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "Projector3D",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'projector-3d'"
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createProjector3D, project3D } from 'fastgeo/ir';\n\nconst proj = createProjector3D({ yaw: 0.6, pitch: 0.4, zoom: 1.2 });\nconst p2d = project3D([2, 3, 4], proj);\nreturn { projected: p2d };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-shapelayer",
              "groupId": "fastgeo-graphics-scenes",
              "name": "shapeLayer",
              "title": "shapeLayer (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "scene",
                "targetObject": "shapeLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { shapeLayer } from 'fastgeo';",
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
              "exampleCode": "import { createCircle, createLine } from 'fastgeo';\nimport { shapeLayer } from 'fastgeo/ir';\n\nconst seg = createLine('S', [0, 0], [3, 2], { segment: true });\nconst c = createCircle('C', [1.5, 1], 1.2);\nconst layer = shapeLayer([seg, c], 'sgk-vietnam');\nreturn { layerId: layer.id, count: layer.primitives.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-marklayer",
              "groupId": "fastgeo-graphics-scenes",
              "name": "markLayer",
              "title": "markLayer (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "scene",
                "targetObject": "markLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { markLayer } from 'fastgeo';",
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
              "exampleCode": "import { createPoint } from 'fastgeo';\nimport { markLayer } from 'fastgeo/ir';\n\nconst A = createPoint('A', 0, 0);\nconst layer = markLayer([A, { id: 'M1', at: [2, 3], radiusPx: 5, color: '#dc2626' }]);\nreturn { layerId: layer.id, count: layer.primitives.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-labellayer",
              "groupId": "fastgeo-graphics-scenes",
              "name": "labelLayer",
              "title": "labelLayer (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "scene",
                "targetObject": "labelLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { labelLayer } from 'fastgeo';",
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
              "exampleCode": "import { labelLayer } from 'fastgeo/ir';\n\nconst layer = labelLayer([\n  { id: 'lA', at: [0, 0], text: 'A', dx: -8, dy: 12 },\n  { id: 'lB', at: [4, 0], text: 'B', latex: 'B(4,0)', dx: 6, dy: 12 },\n]);\nreturn { layerId: layer.id, count: layer.primitives.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-createfigure",
              "groupId": "fastgeo-graphics-scenes",
              "name": "createFigure",
              "title": "Dựng SceneIR qua createFigure và xuất SVG",
              "kind": "const",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "create",
                "targetObject": "Figure"
              },
              "summary": "Dùng createFigure từ fastgeo/ir kết hợp SvgDriver từ fastgeo/svg để xuất hình học ra SVG.",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createFigure(options?: SceneOptions): SceneBuilder",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly constant",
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
              "exampleCode": "import { createFigure } from 'fastgeo/ir';\nimport { SvgDriver } from 'fastgeo/svg';\n\nconst scene = createFigure({ title: 'Triangle ABC', bounds: { x: [-1, 5], y: [-1, 4] } })\n  .addPolyline({ id: 'ABC', points: [[0, 0], [4, 0], [1.4, 2.8]], closed: true, stroke: '#1d4ed8' })\n  .addCircle({ id: 'A', center: [0, 0], radiusPx: 4, fill: '#b91c1c' })\n  .addCircle({ id: 'B', center: [4, 0], radiusPx: 4, fill: '#b91c1c' })\n  .addCircle({ id: 'C', center: [1.4, 2.8], radiusPx: 4, fill: '#b91c1c' })\n  .build();\nreturn { svg: new SvgDriver().renderToString(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createFigure → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-buildlegend",
              "groupId": "fastgeo-graphics-scenes",
              "name": "buildLegend",
              "title": "buildLegend (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "Legend"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/serialization",
                  "purpose": "Subpath export fastgeo/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildLegend } from 'fastgeo';",
                "parameters": [],
                "returnType": "LegendSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LegendSpec",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'legend'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { buildLegend } from 'fastgeo/serialization';\n\nconst legend = buildLegend([\n  { label: 'Median', color: '#2563eb' },\n  { label: 'Altitude', color: '#dc2626', dash: [4, 2] },\n], { title: 'Triangle Lines' });\nreturn { title: legend.title, itemCount: legend.items.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LegendSpec (json) bất biến."
            }
          ]
        },
        {
          "id": "fastgeo-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastgeo-rendercanvas",
              "groupId": "fastgeo-graphics-drivers",
              "name": "renderCanvas",
              "title": "renderCanvas (fastgeo/canvas)",
              "kind": "function",
              "subpath": "fastgeo/canvas",
              "exportSubpaths": [
                "fastgeo/canvas"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/canvas) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/canvas",
                  "purpose": "Subpath export fastgeo/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'fastgeo/canvas';",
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
              "exampleCode": "import { createTriangle } from 'fastgeo';\nimport { renderCanvas } from 'fastgeo/canvas';\n\nconst calls = [];\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, setTransform() {}, clearRect() {},\n  beginPath() {}, closePath() {}, moveTo() { calls.push('moveTo'); }, lineTo() { calls.push('lineTo'); },\n  arc() {}, rect() {}, clip() {},\n  fill() {}, stroke() {}, fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst summary = renderCanvas([createTriangle('T', [0, 0], [4, 0], [2, 3])], mockCtx, { dpr: 1 });\nreturn { moveAndLineCalls: calls.length, primitivesDrawn: summary.primitivesDrawn };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
            },
            {
              "id": "fastgeo-canvasdriver",
              "groupId": "fastgeo-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver (fastgeo/canvas)",
              "kind": "class",
              "subpath": "fastgeo/canvas",
              "exportSubpaths": [
                "fastgeo/canvas"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/canvas) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/canvas",
                  "purpose": "Subpath export fastgeo/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'fastgeo/canvas';",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { createCircle } from 'fastgeo';\nimport { CanvasDriver } from 'fastgeo/canvas';\n\nconst ops = [];\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, setTransform() {}, clearRect() {},\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {},\n  arc() { ops.push('arc'); }, rect() {}, clip() {},\n  fill() {}, stroke() { ops.push('stroke'); },\n  fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst driver = new CanvasDriver({ theme: 'sgk-vietnam' });\nconst summary = driver.render([createCircle('C', [0, 0], 2)], mockCtx);\nreturn { drawnOps: ops.length, primitivesDrawn: summary.primitivesDrawn };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
            },
            {
              "id": "fastgeo-niceticks",
              "groupId": "fastgeo-graphics-drivers",
              "name": "niceTicks",
              "title": "niceTicks (fastgeo/ir)",
              "kind": "function",
              "subpath": "fastgeo/ir",
              "exportSubpaths": [
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'fastgeo/ir';",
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
              "exampleCode": "import { niceTicks } from 'fastgeo/ir';\n\nconst ticks = niceTicks([-3.2, 7.8], 6);\nreturn { step: ticks.step, values: ticks.values };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-fitviewport",
              "groupId": "fastgeo-graphics-drivers",
              "name": "fitViewport",
              "title": "fitViewport (fastgeo/ir)",
              "kind": "function",
              "subpath": "fastgeo/ir",
              "exportSubpaths": [
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'fastgeo/ir';",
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
              "exampleCode": "import { fitViewport } from 'fastgeo/ir';\n\nconst vp = fitViewport([[0, 0], [5, 2], [2, 6]], { width: 400, height: 300, padding: 24 });\nreturn { width: vp.width, height: vp.height, bounds: vp.bounds };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-toviewportpoint",
              "groupId": "fastgeo-graphics-drivers",
              "name": "toViewportPoint",
              "title": "toViewportPoint (fastgeo/ir)",
              "kind": "function",
              "subpath": "fastgeo/ir",
              "exportSubpaths": [
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'fastgeo/ir';",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastgeo/ir';\n\nconst vp = fitViewport([[-2, -2], [4, 4]], { width: 300, height: 300 });\nconst px = toViewportPoint(vp, [1, 1]);\nreturn { pixel: px };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-hittestscene",
              "groupId": "fastgeo-graphics-drivers",
              "name": "hitTestScene",
              "title": "hitTestScene (fastgeo/ir)",
              "kind": "function",
              "subpath": "fastgeo/ir",
              "exportSubpaths": [
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'fastgeo/ir';",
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
              "exampleCode": "import { createFigure, hitTestScene, toViewportPoint } from 'fastgeo/ir';\n\nconst scene = createFigure({ bounds: { x: [-2, 6], y: [-2, 6] } })\n  .addCircle({ id: 'VertexA', center: [1, 2], radiusPx: 6, fill: '#1d4ed8' })\n  .build();\nconst ptPx = toViewportPoint(scene.viewport, [1, 2]);\nconst hit = hitTestScene(scene, ptPx, 10);\nreturn { hitId: hit.hit?.id ?? null, distance: hit.distance };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-getscenelatexlabels",
              "groupId": "fastgeo-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (fastgeo/ir)",
              "kind": "function",
              "subpath": "fastgeo/ir",
              "exportSubpaths": [
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/ir) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'fastgeo/ir';",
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
              "exampleCode": "import { createFigure, getSceneLatexLabels } from 'fastgeo/ir';\n\nconst scene = createFigure({ bounds: { x: [-1, 5], y: [-1, 5] } })\n  .addText({ id: 'lblA', at: [0, 0], text: 'A', latex: 'A(0,0)' })\n  .addText({ id: 'lblB', at: [4, 0], text: 'B', latex: 'B(4,0)' })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { count: labels.length, latexList: labels.map((l) => l.latex) };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-project3d",
              "groupId": "fastgeo-graphics-drivers",
              "name": "project3D",
              "title": "project3D (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "compute",
                "targetObject": "project3D"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/ir",
                  "purpose": "Subpath export fastgeo/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { project3D } from 'fastgeo';",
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
              "exampleCode": "import { createPoint } from 'fastgeo';\nimport { createProjector3D, project3D } from 'fastgeo/ir';\n\nconst P3 = createPoint('P3', 1, 2, 3);\nconst proj = createProjector3D({ yaw: 0.5, pitch: 0.35 });\nreturn { projected: project3D(P3, proj) };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastgeo-renderlegend",
              "groupId": "fastgeo-graphics-drivers",
              "name": "renderLegend",
              "title": "renderLegend (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo",
                "fastgeo/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "render",
                "targetObject": "Legend"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                },
                {
                  "name": "fastgeo/serialization",
                  "purpose": "Subpath export fastgeo/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderLegend } from 'fastgeo';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { buildLegend, renderLegend } from 'fastgeo/serialization';\n\nconst legend = buildLegend([\n  { label: 'Circumcircle', color: '#059669' },\n  { label: 'Euler Line', color: '#7c3aed' },\n]);\nconst md = renderLegend(legend, 'markdown');\nconst svg = renderLegend(legend, 'svg');\nreturn { markdown: md, hasSvg: svg.includes('<svg') };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastgeo-rendersvg",
              "groupId": "fastgeo-graphics-drivers",
              "name": "renderSvg",
              "title": "renderSvg (fastgeo/svg)",
              "kind": "function",
              "subpath": "fastgeo/svg",
              "exportSubpaths": [
                "fastgeo/svg"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/svg) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/svg",
                  "purpose": "Subpath export fastgeo/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'fastgeo/svg';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { createTriangle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst tri = createTriangle('ABC', [0, 0], [4, 0], [1, 3]);\nconst svg = renderSvg([tri], { theme: 'sgk-vietnam' });\nreturn { length: svg.length, hasPathOrPoly: svg.includes('<path') || svg.includes('<polygon') };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-svgdriver",
              "groupId": "fastgeo-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver (fastgeo/svg)",
              "kind": "class",
              "subpath": "fastgeo/svg",
              "exportSubpaths": [
                "fastgeo/svg"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastgeo/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/svg) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/svg",
                  "purpose": "Subpath export fastgeo/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'fastgeo/svg';",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { createCircle, createTriangle } from 'fastgeo';\nimport { buildScene } from 'fastgeo/ir';\nimport { SvgDriver } from 'fastgeo/svg';\n\nconst driver = new SvgDriver({ theme: 'sgk-vietnam', includeBackground: true });\nconst scene = buildScene([createTriangle('T', [0, 0], [5, 0], [2, 3]), createCircle('C', [2.5, 1], 1.5)]);\nconst svg = driver.renderToString(scene);\nreturn { length: svg.length, startsWithSvg: svg.startsWith('<svg') };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "fastgeo-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastgeo-encodejson",
              "groupId": "fastgeo-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson (fastgeo/serialization)",
              "kind": "function",
              "subpath": "fastgeo/serialization",
              "exportSubpaths": [
                "fastgeo/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgeo/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/serialization) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/serialization",
                  "purpose": "Subpath export fastgeo/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'fastgeo/serialization';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createPoint } from 'fastgeo';\nimport { encodeJson } from 'fastgeo/serialization';\n\nconst P = createPoint('P', 3, 4);\nconst json = encodeJson(P);\nreturn { length: json.length, preview: json.slice(0, 60) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastgeo-decodejson",
              "groupId": "fastgeo-graphics-tables-io",
              "name": "decodeJson",
              "title": "decodeJson (fastgeo/serialization)",
              "kind": "function",
              "subpath": "fastgeo/serialization",
              "exportSubpaths": [
                "fastgeo/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgeo/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/serialization) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/serialization",
                  "purpose": "Subpath export fastgeo/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'fastgeo/serialization';",
                "parameters": [],
                "returnType": "Readonly<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<T>",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createCircle } from 'fastgeo';\nimport { decodeJson, encodeJson } from 'fastgeo/serialization';\n\nconst c = createCircle('C', [1, 2], 5);\nconst restored = decodeJson(encodeJson(c));\nreturn { id: restored.id, kind: restored.kind, radius: restored.radius };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Readonly<T> (json) bất biến."
            },
            {
              "id": "fastgeo-exporttable",
              "groupId": "fastgeo-graphics-tables-io",
              "name": "exportTable",
              "title": "exportTable (fastgeo/serialization)",
              "kind": "function",
              "subpath": "fastgeo/serialization",
              "exportSubpaths": [
                "fastgeo/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "format",
                "targetObject": "exportTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgeo/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/serialization) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/serialization",
                  "purpose": "Subpath export fastgeo/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportTable } from 'fastgeo/serialization';",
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
              "exampleCode": "import { exportTable } from 'fastgeo/serialization';\n\nconst table = exportTable([\n  { shape: 'Triangle', area: 6, perimeter: 12 },\n  { shape: 'Circle', area: 12.57, perimeter: 12.57 },\n]);\nreturn { headers: table.headers, rowCount: table.rows.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastgeo-exportdelimited",
              "groupId": "fastgeo-graphics-tables-io",
              "name": "exportDelimited",
              "title": "exportDelimited (fastgeo/serialization)",
              "kind": "function",
              "subpath": "fastgeo/serialization",
              "exportSubpaths": [
                "fastgeo/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "format",
                "targetObject": "exportDelimited"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastgeo/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo/serialization) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo/serialization",
                  "purpose": "Subpath export fastgeo/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportDelimited } from 'fastgeo/serialization';",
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
              "exampleCode": "import { exportDelimited } from 'fastgeo/serialization';\n\nconst csv = exportDelimited([\n  { vertex: 'A', x: 0, y: 0 },\n  { vertex: 'B', x: 4, y: 3 },\n], { delimiter: ',' });\nreturn { lines: csv.split('\\n').length, csv };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        }
      ]
    },
    {
      "id": "fastgeo-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastgeo-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastgeo-version",
              "groupId": "fastgeo-sdk-config",
              "name": "VERSION",
              "title": "VERSION (fastgeo)",
              "kind": "const",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'fastgeo';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION } from 'fastgeo';\n\nreturn { version: VERSION };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgeo-version-date",
              "groupId": "fastgeo-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (fastgeo)",
              "kind": "const",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'fastgeo';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION_DATE } from 'fastgeo';\n\nreturn { releaseDate: VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgeo-requireversion",
              "groupId": "fastgeo-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'fastgeo';",
                "parameters": [],
                "returnType": "void"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "void",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { requireVersion, VERSION } from 'fastgeo';\n\nrequireVersion('2.0.0');\nreturn { satisfied: true, current: VERSION };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: void (json) bất biến."
            },
            {
              "id": "fastgeo-configureglobal",
              "groupId": "fastgeo-sdk-config",
              "name": "configureGlobal",
              "title": "Cấu hình toàn cục, ngăn xếp setup (push/pop) & hạt giống PRNG (setSeed)",
              "kind": "const",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Thiết lập tolerance/locale/theme/seed toàn cục và lưu/khôi phục tạm thời qua configureGlobal.push(), configureGlobal.pop(), configureGlobal.withSetup() hoặc setSeed().",
              "definition": "Dung sai mặc định từ getGlobalSetup().tolerance ảnh hưởng trực tiếp tới các hàm kiểm tra như isCollinear, checkValue và assertRelation.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "configureGlobal: ConfigureGlobalFn (call + .push() / .pop() / .withSetup() / .setSeed() / .nextRandom() / .reset())",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, createCircle, createPoint, getGlobalSetup, isCollinear } from 'fastgeo';\n\nconst beforeStrict = isCollinear([0, 0], [2, 0], [4, 1e-4]);\nconst relaxedInside = configureGlobal.withSetup({ tolerance: 1e-3, angleUnit: 'deg' }, () => {\n  return isCollinear([0, 0], [2, 0], [4, 1e-4]);\n});\nconst disk = createCircle('D', [0, 0], 4);\nconfigureGlobal.setSeed(42);\nconst r1 = createPoint({ id: 'R1', random: { in: disk } });\nconfigureGlobal.setSeed(42);\nconst r2 = createPoint({ id: 'R2', random: { in: disk } });\nconfigureGlobal.setSeed(null);\n\nreturn {\n  beforeStrict,\n  relaxedInside,\n  restoredTolerance: getGlobalSetup().tolerance,\n  reproducibleSeed: r1.x === r2.x && r1.y === r2.y,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastgeo-getglobalsetup",
              "groupId": "fastgeo-sdk-config",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (fastgeo)",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { getGlobalSetup } from 'fastgeo';\n\nconst setup = getGlobalSetup();\nreturn { locale: setup.locale, theme: setup.theme, tolerance: setup.tolerance };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextSettings (json) bất biến."
            },
            {
              "id": "fastgeo-fastgeocontext",
              "groupId": "fastgeo-sdk-config",
              "name": "FastGeoContext",
              "title": "Ngăn xếp cấu hình, scope cô lập, PRNG & realize trên FastGeoContext",
              "kind": "class",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "sdk",
                "targetObject": "FastGeoContext"
              },
              "summary": "Quản lý vòng đời dựng hình theo khối lệnh: pushSetup/popSetup/withSetup, beginScope/endScope/withScope, setSeed/randomPoint và realize đa thực thể.",
              "definition": "FastGeoContext giữ kho lưu trữ bất biến cục bộ, cho phép hoàn tác mọi thêm/sửa/xóa thực thể khi rời scope hoặc khôi phục cấu hình/PRNG.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "class FastGeoContext<T> (pushSetup, popSetup, withSetup, beginScope, endScope, withScope, setSeed, randomPoint, realize)",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { computeArea, createPoint, FastGeoContext } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst ws = new FastGeoContext({ locale: 'vi', seed: 101 });\nws.register(createPoint('Base', 0, 0));\nws.pushSetup({ tolerance: 1e-4, precision: 4 });\nws.beginScope({ restoreSetup: true, isolateSeed: true });\nconst c = ws.realize({ kind: 'circle', id: 'C', area: 9 * Math.PI, center: [1, 1] });\nws.popSetup();\nws.endScope(); // tự động thu hồi C và khôi phục trạng thái trước scope\n\nconst eqTri = ws.realize({ kind: 'triangle', id: 'Eq', equilateral: 4 });\nreturn {\n  workspaceIds: ws.list(),\n  circleRemovedAfterScope: !ws.has('C'),\n  restoredTolerance: ws.getSettings().tolerance,\n  equilateralArea: Number(computeArea(eqTri).value.toFixed(4)),\n  svg: renderSvg([eqTri, c]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của FastGeoContext → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-createcontext",
              "groupId": "fastgeo-sdk-config",
              "name": "createContext",
              "title": "Quản lý workspace, scope cô lập & realize thực thể trên FastGeoContext",
              "kind": "function",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Tạo FastGeoContext với hạt giống PRNG (seed), ngăn xếp setup tạm thời, scope cô lập thực thể và hiện thực hóa đối tượng từ thông số bằng realize().",
              "definition": "createContext(options?: ContextOptions) trả về FastGeoContext hỗ trợ beginScope/endScope/withScope, pushSetup/popSetup, setSeed/randomPoint và realize.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createContext(options?: ContextOptions): FastGeoContext",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { computeArea, createContext, createPoint, createTriangle } from 'fastgeo';\nimport { renderSvg } from 'fastgeo/svg';\n\nconst ws = createContext({ locale: 'vi', seed: 2026 });\nconst tri = ws.realize({ kind: 'triangle', id: 'ABC', b: 5, c: 4, angleA: 90, unit: 'deg' });\nconst randInTri = ws.randomPoint('P', { in: tri });\n\nws.withScope(() => {\n  ws.register(createPoint('Temp', 99, 99));\n});\n\nreturn {\n  storedIds: ws.list(),\n  area: computeArea(tri).value,\n  seededPoint: [Number(randInTri.x.toFixed(3)), Number(randInTri.y.toFixed(3))],\n  tempLeaked: ws.has('Temp'),\n  svg: renderSvg([tri, randInTri]),\n};",
              "exampleCaption": "Đầu vào: tham số mẫu của createContext → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastgeo-defaultcontext",
              "groupId": "fastgeo-sdk-config",
              "name": "defaultContext",
              "title": "defaultContext (fastgeo)",
              "kind": "const",
              "subpath": "fastgeo",
              "exportSubpaths": [
                "fastgeo"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastgeo\".",
              "definition": "Thuộc hợp đồng công khai (fastgeo) của fastgeo v2.0.0.",
              "modules": [
                {
                  "name": "fastgeo",
                  "purpose": "Subpath export fastgeo"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'fastgeo';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createPoint, defaultContext } from 'fastgeo';\n\nconst pt = createPoint('DefPt', 3.5, -1.5);\ndefaultContext.set('DefPt', pt);\nconst exists = defaultContext.has('DefPt');\ndefaultContext.delete('DefPt');\nreturn { hadDefPt: exists, afterDelete: defaultContext.has('DefPt') };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            }
          ]
        },
        {
          "id": "fastgeo-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastgeo-relativeluminance",
              "groupId": "fastgeo-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastgeo/themes)",
              "kind": "function",
              "subpath": "fastgeo/themes",
              "exportSubpaths": [
                "fastgeo/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "theme",
                "targetObject": "relativeLuminance"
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
                "signature": "import { relativeLuminance } from 'fastgeo/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'fastgeo/themes';\n\nreturn {\n  white: relativeLuminance('#ffffff'),\n  black: relativeLuminance('#000000'),\n  blue: relativeLuminance('#1d4ed8'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeo-contrastratio",
              "groupId": "fastgeo-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio (fastgeo/themes)",
              "kind": "function",
              "subpath": "fastgeo/themes",
              "exportSubpaths": [
                "fastgeo/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "theme",
                "targetObject": "contrastRatio"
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
                "signature": "import { contrastRatio } from 'fastgeo/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio } from 'fastgeo/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#ffffff'),\n  blueOnWhite: contrastRatio('#1d4ed8', '#ffffff'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastgeo-resolvecontrastsafecolor",
              "groupId": "fastgeo-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastgeo/themes)",
              "kind": "function",
              "subpath": "fastgeo/themes",
              "exportSubpaths": [
                "fastgeo/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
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
                "signature": "import { resolveContrastSafeColor } from 'fastgeo/themes';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor } from 'fastgeo/themes';\n\nconst safe = resolveContrastSafeColor('#e5e7eb', '#111827', '#ffffff', 4.5);\nreturn { chosenColor: safe };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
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
              "entryPointRole": "helper",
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
                "signature": "import { getTheme } from 'fastgeo/themes';",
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
              "exampleCode": "import { getTheme } from 'fastgeo/themes';\n\nconst theme = getTheme('sgk-vietnam');\nreturn { id: theme.id, name: theme.name, primary: theme.slots.primary };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { defineTheme } from 'fastgeo/themes';",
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
              "exampleCode": "import { THEMES, defineTheme, getTheme } from 'fastgeo/themes';\n\nconst base = THEMES['sgk-vietnam'];\nconst custom = defineTheme('custom-emerald', {\n  ...base,\n  name: 'Custom Emerald',\n  slots: { ...base.slots, primary: '#047857' },\n});\nreturn { id: custom.id, primary: getTheme('custom-emerald').slots.primary };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { resolveTheme } from 'fastgeo/themes';",
                "parameters": []
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveTheme } from 'fastgeo/themes';\n\nconst resolved = resolveTheme('sgk-vietnam', { slots: { primary: '#9333ea' } });\nreturn { id: resolved.id, overriddenPrimary: resolved.slots.primary };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { withTheme } from 'fastgeo/themes';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { withTheme } from 'fastgeo/themes';\n\nconst result = withTheme('sgk-vietnam', (active) => ({\n  id: active.id,\n  strokeWidth: active.strokeWidth,\n  accent: active.slots.accent,\n}));\nreturn result;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { toThemeCssVars } from 'fastgeo/themes';",
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars } from 'fastgeo/themes';\n\nconst vars = toThemeCssVars('sgk-vietnam');\nreturn { varCount: Object.keys(vars).length, backgroundVar: vars['--fg-background'] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { THEME_IDS } from 'fastgeo/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS } from 'fastgeo/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "theme",
                "targetObject": "readonly constant"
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
                "signature": "import { THEMES } from 'fastgeo/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES } from 'fastgeo/themes';\n\nconst sgk = THEMES['sgk-vietnam'];\nreturn { available: Object.keys(THEMES), sgkBackground: sgk.slots.background };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            }
          ]
        },
        {
          "id": "fastgeo-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "error",
                "targetObject": "value is FastGeoError"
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
                "signature": "import { isFastGeoError } from 'fastgeo/errors';",
                "parameters": [],
                "returnType": "value is FastGeoError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastGeoError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTGEO_ERROR_CODES, FastGeoError, isFastGeoError } from 'fastgeo/errors';\n\nconst err = new FastGeoError(FASTGEO_ERROR_CODES.NOT_FOUND, 'getTheme', 'Missing theme');\nreturn { isFgErr: isFastGeoError(err), isPlainErr: isFastGeoError(new Error('x')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "geo",
                "intent": "error",
                "targetObject": "value is ErrorCode"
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
                "signature": "import { isFastGeoErrorCode } from 'fastgeo/errors';",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastGeoErrorCode } from 'fastgeo/errors';\n\nreturn { valid: isFastGeoErrorCode('INVALID_INPUT'), invalid: isFastGeoErrorCode('UNKNOWN_CODE') };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { FASTGEO_ERROR_CODES } from 'fastgeo/errors';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTGEO_ERROR_CODES } from 'fastgeo/errors';\n\nreturn { codes: Object.values(FASTGEO_ERROR_CODES), count: Object.keys(FASTGEO_ERROR_CODES).length };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { FastGeoError } from 'fastgeo/errors';",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTGEO_ERROR_CODES, FastGeoError } from 'fastgeo/errors';\n\nconst err = new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, 'createCircle', 'Radius must be positive.');\nreturn { name: err.name, code: err.code, message: err.message };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        },
        {
          "id": "fastgeo-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderOptions } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastgeo/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastgeo/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderSummary } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastgeo/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastgeo/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasLike } from 'fastgeo';",
                "parameters": [],
                "returnType": "CanvasLike"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CanvasLike",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastgeo/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastgeo/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Canvas2DContextLike } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastgeo/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastgeo/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RenderOptions } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastgeo/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastgeo/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PackageId } from 'fastgeo';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastgeo/ir';\n\nreturn { exported: typeof PackageId, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneIR } from 'fastgeo';",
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
              "exampleCode": "import { SceneIR } from 'fastgeo/ir';\n\nreturn { exported: typeof SceneIR, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneViewport } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastgeo/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayer } from 'fastgeo';",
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
              "exampleCode": "import { SceneLayer } from 'fastgeo/ir';\n\nreturn { exported: typeof SceneLayer, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayerBase } from 'fastgeo';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastgeo/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneMetadataValue } from 'fastgeo';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastgeo/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BuildSceneInput } from 'fastgeo/ir';",
                "parameters": [],
                "returnType": "BuildSceneInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BuildSceneInput",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BuildSceneInput } from 'fastgeo/ir';\n\nreturn { exported: typeof BuildSceneInput, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BuildSceneInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneBuilder } from 'fastgeo/ir';",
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
              "exampleCode": "import { SceneBuilder } from 'fastgeo/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { MarkSpec } from 'fastgeo/ir';",
                "parameters": [],
                "returnType": "MarkSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MarkSpec } from 'fastgeo/ir';\n\nreturn { exported: typeof MarkSpec, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MarkSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LabelSpec } from 'fastgeo/ir';",
                "parameters": [],
                "returnType": "LabelSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LabelSpec } from 'fastgeo/ir';\n\nreturn { exported: typeof LabelSpec, from: 'fastgeo/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LabelSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BuildLegendOptions } from 'fastgeo/serialization';",
                "parameters": [],
                "returnType": "BuildLegendOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BuildLegendOptions",
                "fields": [
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BuildLegendOptions } from 'fastgeo/serialization';\n\nreturn { exported: typeof BuildLegendOptions, from: 'fastgeo/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BuildLegendOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SvgRenderOptions } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastgeo/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastgeo/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Identifier } from 'fastgeo';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastgeo/types';\n\nreturn { exported: typeof Identifier, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CoreEntityKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "CoreEntityKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CoreEntityKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CoreEntityKind } from 'fastgeo/types';\n\nreturn { exported: typeof CoreEntityKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoreEntityKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BaseEntity } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'fastgeo/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Payload } from 'fastgeo';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastgeo/types';\n\nreturn { exported: typeof Payload, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MathValue } from 'fastgeo';",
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
              "exampleCode": "import { MathValue } from 'fastgeo/types';\n\nreturn { exported: typeof MathValue, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BigRat } from 'fastgeo';",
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
              "exampleCode": "import { BigRat } from 'fastgeo/types';\n\nreturn { exported: typeof BigRat, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AbortSignalLike } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AbortSignalLike } from 'fastgeo/types';\n\nreturn { exported: typeof AbortSignalLike, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AbortSignalLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ErrorCode } from 'fastgeo';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'fastgeo/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { ErrorDetails } from 'fastgeo';",
                "parameters": [],
                "returnType": "ErrorDetails"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorDetails",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorDetails } from 'fastgeo/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { GlobalSetupOptions } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastgeo/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ContextOptions } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextOptions } from 'fastgeo/types';\n\nreturn { exported: typeof ContextOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ContextSettings } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextSettings } from 'fastgeo/types';\n\nreturn { exported: typeof ContextSettings, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextSettings (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ScopeOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "ScopeOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScopeOptions } from 'fastgeo/types';\n\nreturn { exported: typeof ScopeOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScopeOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ConfigureGlobalFn } from 'fastgeo';",
                "parameters": [],
                "returnType": "ConfigureGlobalFn"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConfigureGlobalFn",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConfigureGlobalFn } from 'fastgeo/types';\n\nreturn { exported: typeof ConfigureGlobalFn, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConfigureGlobalFn (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ContextStore } from 'fastgeo';",
                "parameters": [],
                "returnType": "ContextStore"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextStore",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextStore } from 'fastgeo/types';\n\nreturn { exported: typeof ContextStore, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextStore (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Stroke } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Stroke } from 'fastgeo/types';\n\nreturn { exported: typeof Stroke, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Stroke (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeSlot } from 'fastgeo';",
                "parameters": [],
                "returnType": "ThemeSlot"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSlot",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeSlot } from 'fastgeo/types';\n\nreturn { exported: typeof ThemeSlot, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeMeta } from 'fastgeo';",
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
              "exampleCode": "import { ThemeMeta } from 'fastgeo/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeSlots } from 'fastgeo';",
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
              "exampleCode": "import { ThemeSlots } from 'fastgeo/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeSpec } from 'fastgeo';",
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
              "exampleCode": "import { ThemeSpec } from 'fastgeo/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeId } from 'fastgeo';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastgeo/types';\n\nreturn { exported: typeof ThemeId, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { Point2D } from 'fastgeo';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point2D } from 'fastgeo/types';\n\nreturn { exported: typeof Point2D, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point2D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Bounds } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds } from 'fastgeo/types';\n\nreturn { exported: typeof Bounds, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TickSet } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TickSet } from 'fastgeo/types';\n\nreturn { exported: typeof TickSet, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TickSet (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ViewportOptions } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ViewportOptions } from 'fastgeo/types';\n\nreturn { exported: typeof ViewportOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ViewportOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Viewport } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport } from 'fastgeo/types';\n\nreturn { exported: typeof Viewport, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LinePrimitive } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePrimitive } from 'fastgeo/types';\n\nreturn { exported: typeof LinePrimitive, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolylinePrimitive } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolylinePrimitive } from 'fastgeo/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolylinePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CirclePrimitive } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CirclePrimitive } from 'fastgeo/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CirclePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RectPrimitive } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RectPrimitive } from 'fastgeo/types';\n\nreturn { exported: typeof RectPrimitive, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RectPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TextPrimitive } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TextPrimitive } from 'fastgeo/types';\n\nreturn { exported: typeof TextPrimitive, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TextPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ScenePrimitive } from 'fastgeo';",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePrimitive } from 'fastgeo/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Layer } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Layer } from 'fastgeo/types';\n\nreturn { exported: typeof Layer, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Layer (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LegendItem } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LegendItem } from 'fastgeo/types';\n\nreturn { exported: typeof LegendItem, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LegendItem (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneOptions } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneOptions } from 'fastgeo/types';\n\nreturn { exported: typeof SceneOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HitTestResult } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestResult } from 'fastgeo/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LatexLabel } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatexLabel } from 'fastgeo/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatexLabel (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Table } from 'fastgeo';",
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
              "exampleCode": "import { Table } from 'fastgeo/types';\n\nreturn { exported: typeof Table, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { TableOptions } from 'fastgeo';",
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
              "exampleCode": "import { TableOptions } from 'fastgeo/types';\n\nreturn { exported: typeof TableOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { DelimitedOptions } from 'fastgeo';",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DelimitedOptions } from 'fastgeo/types';\n\nreturn { exported: typeof DelimitedOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DelimitedOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { GeoEntityKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "GeoEntityKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GeoEntityKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GeoEntityKind } from 'fastgeo/types';\n\nreturn { exported: typeof GeoEntityKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GeoEntityKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Point3D } from 'fastgeo';",
                "parameters": [],
                "returnType": "Point3D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point3D",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point3D } from 'fastgeo/types';\n\nreturn { exported: typeof Point3D, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point3D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PointEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "PointEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PointEntity } from 'fastgeo/types';\n\nreturn { exported: typeof PointEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PointEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LineEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "LineEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LineEntity } from 'fastgeo/types';\n\nreturn { exported: typeof LineEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LineEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CircleEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "CircleEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CircleEntity } from 'fastgeo/types';\n\nreturn { exported: typeof CircleEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CircleEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ArcEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "ArcEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ArcEntity } from 'fastgeo/types';\n\nreturn { exported: typeof ArcEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArcEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SectorKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "SectorKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SectorKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SectorKind } from 'fastgeo/types';\n\nreturn { exported: typeof SectorKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SectorKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SectorEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "SectorEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SectorEntity } from 'fastgeo/types';\n\nreturn { exported: typeof SectorEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SectorEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TriangleEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "TriangleEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TriangleEntity",
                "fields": [
                  {
                    "name": "vertices",
                    "type": "readonly [PointEntity, PointEntity, PointEntity]"
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TriangleEntity } from 'fastgeo/types';\n\nreturn { exported: typeof TriangleEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TriangleEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { VectorEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "VectorEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VectorEntity } from 'fastgeo/types';\n\nreturn { exported: typeof VectorEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: VectorEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ConicType } from 'fastgeo';",
                "parameters": [],
                "returnType": "ConicType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConicType",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConicType } from 'fastgeo/types';\n\nreturn { exported: typeof ConicType, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConicType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ConicEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "ConicEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConicEntity } from 'fastgeo/types';\n\nreturn { exported: typeof ConicEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConicEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PlaneEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "PlaneEntity"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PlaneEntity } from 'fastgeo/types';\n\nreturn { exported: typeof PlaneEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PlaneEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SphereEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "SphereEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SphereEntity",
                "fields": [
                  {
                    "name": "center",
                    "type": "PointEntity"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SphereEntity } from 'fastgeo/types';\n\nreturn { exported: typeof SphereEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SphereEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { GeoEntity } from 'fastgeo';",
                "parameters": [],
                "returnType": "GeoEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GeoEntity",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GeoEntity } from 'fastgeo/types';\n\nreturn { exported: typeof GeoEntity, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GeoEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TriangleCenterKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "TriangleCenterKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TriangleCenterKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TriangleCenterKind } from 'fastgeo/types';\n\nreturn { exported: typeof TriangleCenterKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TriangleCenterKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SpecialCircleKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "SpecialCircleKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SpecialCircleKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SpecialCircleKind } from 'fastgeo/types';\n\nreturn { exported: typeof SpecialCircleKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpecialCircleKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TangentCircleProblemKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "TangentCircleProblemKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TangentCircleProblemKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TangentCircleProblemKind } from 'fastgeo/types';\n\nreturn { exported: typeof TangentCircleProblemKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TangentCircleProblemKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ApolloniusContactMode } from 'fastgeo';",
                "parameters": [],
                "returnType": "ApolloniusContactMode"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ApolloniusContactMode",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ApolloniusContactMode } from 'fastgeo/types';\n\nreturn { exported: typeof ApolloniusContactMode, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ApolloniusContactMode (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TriangleVertexKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "TriangleVertexKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TriangleVertexKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TriangleVertexKind } from 'fastgeo/types';\n\nreturn { exported: typeof TriangleVertexKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TriangleVertexKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TriangleSideKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "TriangleSideKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TriangleSideKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TriangleSideKind } from 'fastgeo/types';\n\nreturn { exported: typeof TriangleSideKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TriangleSideKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TouchpointCircleKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "TouchpointCircleKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TouchpointCircleKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TouchpointCircleKind } from 'fastgeo/types';\n\nreturn { exported: typeof TouchpointCircleKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TouchpointCircleKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TheoremLineKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "TheoremLineKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TheoremLineKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TheoremLineKind } from 'fastgeo/types';\n\nreturn { exported: typeof TheoremLineKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TheoremLineKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BitangentBranch } from 'fastgeo';",
                "parameters": [],
                "returnType": "BitangentBranch"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BitangentBranch",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BitangentBranch } from 'fastgeo/types';\n\nreturn { exported: typeof BitangentBranch, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BitangentBranch (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ConjugateKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "ConjugateKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConjugateKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConjugateKind } from 'fastgeo/types';\n\nreturn { exported: typeof ConjugateKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConjugateKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RandomPointMode } from 'fastgeo';",
                "parameters": [],
                "returnType": "RandomPointMode"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RandomPointMode",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RandomPointMode } from 'fastgeo/types';\n\nreturn { exported: typeof RandomPointMode, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RandomPointMode (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RandomPointsSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "RandomPointsSpec"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "GeoEntity | {",
                    "optional": true
                  },
                  {
                    "name": "rangeX",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "rangeY",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "rangeZ",
                    "type": "readonly [number, number] | undefined",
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
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RandomPointsSpec } from 'fastgeo/types';\n\nreturn { exported: typeof RandomPointsSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RandomPointsSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SimilarityCenterKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "SimilarityCenterKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SimilarityCenterKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SimilarityCenterKind } from 'fastgeo/types';\n\nreturn { exported: typeof SimilarityCenterKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SimilarityCenterKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RotateAxisSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "RotateAxisSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RotateAxisSpec",
                "fields": [
                  {
                    "name": "point",
                    "type": "PointEntity | Point2D | Point3D"
                  },
                  {
                    "name": "direction",
                    "type": "VectorEntity | Point3D"
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RotateAxisSpec } from 'fastgeo/types';\n\nreturn { exported: typeof RotateAxisSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RotateAxisSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RotateOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "RotateOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RotateOptions",
                "fields": [
                  {
                    "name": "center",
                    "type": "PointEntity | Point2D | Point3D | undefined",
                    "optional": true
                  },
                  {
                    "name": "axis",
                    "type": "LineEntity | VectorEntity | Point3D | RotateAxisSpec | undefined",
                    "optional": true
                  },
                  {
                    "name": "unit",
                    "type": "AngleUnit | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RotateOptions } from 'fastgeo/types';\n\nreturn { exported: typeof RotateOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RotateOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { InversionSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "InversionSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { InversionSpec } from 'fastgeo/types';\n\nreturn { exported: typeof InversionSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InversionSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CoordinateSystemKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "CoordinateSystemKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CoordinateSystemKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CoordinateSystemKind } from 'fastgeo/types';\n\nreturn { exported: typeof CoordinateSystemKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoordinateSystemKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RelationKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "RelationKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RelationKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RelationKind } from 'fastgeo/types';\n\nreturn { exported: typeof RelationKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RelationKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { InsideOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "InsideOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { InsideOptions } from 'fastgeo/types';\n\nreturn { exported: typeof InsideOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InsideOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CheckValueOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "CheckValueOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CheckValueOptions } from 'fastgeo/types';\n\nreturn { exported: typeof CheckValueOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CheckValueOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AssertRelationOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "AssertRelationOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AssertRelationOptions } from 'fastgeo/types';\n\nreturn { exported: typeof AssertRelationOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AssertRelationOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AssertResult } from 'fastgeo';",
                "parameters": [],
                "returnType": "AssertResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AssertResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'assert-result'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AssertResult } from 'fastgeo/types';\n\nreturn { exported: typeof AssertResult, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AssertResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Projector3DOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "Projector3DOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Projector3DOptions } from 'fastgeo/types';\n\nreturn { exported: typeof Projector3DOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Projector3DOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Projector3D } from 'fastgeo';",
                "parameters": [],
                "returnType": "Projector3D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Projector3D",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'projector-3d'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Projector3D } from 'fastgeo/types';\n\nreturn { exported: typeof Projector3D, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Projector3D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LegendSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "LegendSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LegendSpec",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'legend'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LegendSpec } from 'fastgeo/types';\n\nreturn { exported: typeof LegendSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LegendSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TriangleLengthKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "TriangleLengthKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TriangleLengthKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TriangleLengthKind } from 'fastgeo/types';\n\nreturn { exported: typeof TriangleLengthKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TriangleLengthKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SpecialQuadrilateralKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "SpecialQuadrilateralKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SpecialQuadrilateralKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SpecialQuadrilateralKind } from 'fastgeo/types';\n\nreturn { exported: typeof SpecialQuadrilateralKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpecialQuadrilateralKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TrigRatiosResult } from 'fastgeo';",
                "parameters": [],
                "returnType": "TrigRatiosResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TrigRatiosResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'trig-ratios'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TrigRatiosResult } from 'fastgeo/types';\n\nreturn { exported: typeof TrigRatiosResult, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TrigRatiosResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RightTriangleInput } from 'fastgeo';",
                "parameters": [],
                "returnType": "RightTriangleInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RightTriangleInput } from 'fastgeo/types';\n\nreturn { exported: typeof RightTriangleInput, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RightTriangleInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RightTriangleMetrics } from 'fastgeo';",
                "parameters": [],
                "returnType": "RightTriangleMetrics"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RightTriangleMetrics",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'right-triangle-metrics'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RightTriangleMetrics } from 'fastgeo/types';\n\nreturn { exported: typeof RightTriangleMetrics, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RightTriangleMetrics (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RegularPolygonSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "RegularPolygonSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RegularPolygonSpec } from 'fastgeo/types';\n\nreturn { exported: typeof RegularPolygonSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RegularPolygonSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RegularPolygonMetrics } from 'fastgeo';",
                "parameters": [],
                "returnType": "RegularPolygonMetrics"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RegularPolygonMetrics",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'regular-polygon-metrics'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RegularPolygonMetrics } from 'fastgeo/types';\n\nreturn { exported: typeof RegularPolygonMetrics, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RegularPolygonMetrics (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SpecialQuadrilateralSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "SpecialQuadrilateralSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SpecialQuadrilateralSpec } from 'fastgeo/types';\n\nreturn { exported: typeof SpecialQuadrilateralSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpecialQuadrilateralSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { QuadrilateralMetrics } from 'fastgeo';",
                "parameters": [],
                "returnType": "QuadrilateralMetrics"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "QuadrilateralMetrics",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'quadrilateral-metrics'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { QuadrilateralMetrics } from 'fastgeo/types';\n\nreturn { exported: typeof QuadrilateralMetrics, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: QuadrilateralMetrics (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { VectorInput } from 'fastgeo';",
                "parameters": [],
                "returnType": "VectorInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "VectorInput",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VectorInput } from 'fastgeo/types';\n\nreturn { exported: typeof VectorInput, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: VectorInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SolidKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "SolidKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolidKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolidKind } from 'fastgeo/types';\n\nreturn { exported: typeof SolidKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolidKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SolidSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "SolidSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolidSpec } from 'fastgeo/types';\n\nreturn { exported: typeof SolidSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolidSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SolidMetrics } from 'fastgeo';",
                "parameters": [],
                "returnType": "SolidMetrics"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolidMetrics",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'solid-metrics'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolidMetrics } from 'fastgeo/types';\n\nreturn { exported: typeof SolidMetrics, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolidMetrics (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { DistanceExtremaResult } from 'fastgeo';",
                "parameters": [],
                "returnType": "DistanceExtremaResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DistanceExtremaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'distance-extrema'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DistanceExtremaResult } from 'fastgeo/types';\n\nreturn { exported: typeof DistanceExtremaResult, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DistanceExtremaResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LinePlaneExtremaObjective } from 'fastgeo';",
                "parameters": [],
                "returnType": "LinePlaneExtremaObjective"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LinePlaneExtremaObjective",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePlaneExtremaObjective } from 'fastgeo/types';\n\nreturn { exported: typeof LinePlaneExtremaObjective, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePlaneExtremaObjective (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LinePlaneExtremaOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "LinePlaneExtremaOptions"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "Identifier | undefined",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePlaneExtremaOptions } from 'fastgeo/types';\n\nreturn { exported: typeof LinePlaneExtremaOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePlaneExtremaOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LinePlaneExtremaResult } from 'fastgeo';",
                "parameters": [],
                "returnType": "LinePlaneExtremaResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LinePlaneExtremaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'line-plane-extrema'"
                  },
                  {
                    "name": "objective",
                    "type": "LinePlaneExtremaObjective"
                  },
                  {
                    "name": "mode",
                    "type": "'min' | 'max'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePlaneExtremaResult } from 'fastgeo/types';\n\nreturn { exported: typeof LinePlaneExtremaResult, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePlaneExtremaResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { OptimizeOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "OptimizeOptions"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'min' | 'max' | undefined",
                    "optional": true
                  },
                  {
                    "name": "samples",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OptimizeOptions } from 'fastgeo/types';\n\nreturn { exported: typeof OptimizeOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OptimizeOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IntersectionDomain } from 'fastgeo';",
                "parameters": [],
                "returnType": "IntersectionDomain"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IntersectionDomain",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IntersectionDomain } from 'fastgeo/types';\n\nreturn { exported: typeof IntersectionDomain, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IntersectionDomain (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IntersectionSelector } from 'fastgeo';",
                "parameters": [],
                "returnType": "IntersectionSelector"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IntersectionSelector",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IntersectionSelector } from 'fastgeo/types';\n\nreturn { exported: typeof IntersectionSelector, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IntersectionSelector (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AngleUnit } from 'fastgeo';",
                "parameters": [],
                "returnType": "AngleUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AngleUnit } from 'fastgeo/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AngleUnit (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ComputeAngleOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "ComputeAngleOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComputeAngleOptions } from 'fastgeo/types';\n\nreturn { exported: typeof ComputeAngleOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComputeAngleOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AreaOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "AreaOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AreaOptions } from 'fastgeo/types';\n\nreturn { exported: typeof AreaOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AreaOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SegmentRatioMode } from 'fastgeo';",
                "parameters": [],
                "returnType": "SegmentRatioMode"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SegmentRatioMode",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SegmentRatioMode } from 'fastgeo/types';\n\nreturn { exported: typeof SegmentRatioMode, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SegmentRatioMode (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SegmentRatioOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "SegmentRatioOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SegmentRatioOptions } from 'fastgeo/types';\n\nreturn { exported: typeof SegmentRatioOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SegmentRatioOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ValueFormatKind } from 'fastgeo';",
                "parameters": [],
                "returnType": "ValueFormatKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ValueFormatKind",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ValueFormatKind } from 'fastgeo/types';\n\nreturn { exported: typeof ValueFormatKind, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ValueFormatKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { GetValueOptions } from 'fastgeo';",
                "parameters": [],
                "returnType": "GetValueOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GetValueOptions } from 'fastgeo/types';\n\nreturn { exported: typeof GetValueOptions, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GetValueOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ExprScopeValue } from 'fastgeo';",
                "parameters": [],
                "returnType": "ExprScopeValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ExprScopeValue",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ExprScopeValue } from 'fastgeo/types';\n\nreturn { exported: typeof ExprScopeValue, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ExprScopeValue (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { GeoSolveSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "GeoSolveSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GeoSolveSpec",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GeoSolveSpec } from 'fastgeo/types';\n\nreturn { exported: typeof GeoSolveSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GeoSolveSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RealizeTriangleSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "RealizeTriangleSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RealizeTriangleSpec",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'triangle' | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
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
                    "type": "'ccw' | 'cw' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RealizeTriangleSpec } from 'fastgeo/types';\n\nreturn { exported: typeof RealizeTriangleSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RealizeTriangleSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RealizeCircleSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "RealizeCircleSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RealizeCircleSpec",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'circle'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RealizeCircleSpec } from 'fastgeo/types';\n\nreturn { exported: typeof RealizeCircleSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RealizeCircleSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RealizeSphereSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "RealizeSphereSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RealizeSphereSpec",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'sphere'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RealizeSphereSpec } from 'fastgeo/types';\n\nreturn { exported: typeof RealizeSphereSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RealizeSphereSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RealizeRegularPolygonSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "RealizeRegularPolygonSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RealizeRegularPolygonSpec",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'regular-polygon'"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RealizeRegularPolygonSpec } from 'fastgeo/types';\n\nreturn { exported: typeof RealizeRegularPolygonSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RealizeRegularPolygonSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RealizePointSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "RealizePointSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RealizePointSpec",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'point'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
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
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RealizePointSpec } from 'fastgeo/types';\n\nreturn { exported: typeof RealizePointSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RealizePointSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RealizeSpec } from 'fastgeo';",
                "parameters": [],
                "returnType": "RealizeSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RealizeSpec",
                "fields": [],
                "consumerHint": "Import từ 'fastgeo' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RealizeSpec } from 'fastgeo/types';\n\nreturn { exported: typeof RealizeSpec, from: 'fastgeo/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RealizeSpec (json) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastgeo-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastgeo-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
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
        }
      ]
    }
  ]
};
