import type { JsLibrary } from '../../types/atlas';
import { items as part1 } from './fastgeo-part1.ts';
import { items as part2 } from './fastgeo-part2.ts';

export const fastgeoLibrary: JsLibrary = {
  "id": "fastgeo",
  "name": "FastGeo",
  "packageName": "fastgeo",
  "version": "2.0.0",
  "description": "Engine hình học giải tích 2D/3D (@fastgeo/core) và tầng vẽ vector đa driver (SVG, Canvas).",
  "stats": {
    "computeCount": 113,
    "sceneBuilderCount": 3,
    "typeCount": 132,
    "internalCount": 4,
    "visualExampleCount": 65,
    "handwrittenMweCount": 106,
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
        "importsLib": "import {\n  createCircle,\n  createCircleFromPoints,\n  createLine,\n  createParallelLine,\n  createPoint,\n  createTriangle,\n  createTriangleCenter,\n  intersectCircles,\n  intersectLineCircle,\n  isTangent,\n} from 'fastgeo';\nimport { buildScene } from 'fastgeo/ir';\nimport { renderSvg } from 'fastgeo/svg';",
        "computeWithLib": "// Cấu hình hình học IMO 2025 Bài 2 (Trần Quang Hùng):\n// Hai đường tròn Omega(M, 2.2) và Gamma(N, 3.0) cắt nhau tại A, B (r_Omega < r_Gamma).\nconst M = createPoint('M', 0, 0);\nconst N = createPoint('N', 3.2, 0);\nconst Omega = createCircle('Omega', M, 2.2);\nconst Gamma = createCircle('Gamma', N, 3.0);\n\nconst [A] = intersectCircles(Omega, Gamma, { id: 'A', which: 'top' });\nconst [B] = intersectCircles(Omega, Gamma, { id: 'B', otherThan: A });\n\n// Đường thẳng MN cắt Omega tại C và Gamma tại D theo thứ tự C, M, N, D\nconst lineMN = createLine('MN', M, N);\nconst [C] = intersectLineCircle(lineMN, Omega, { id: 'C', which: 'left' });\nconst [D] = intersectLineCircle(lineMN, Gamma, { id: 'D', which: 'right' });\n\n// P là tâm đường tròn ngoại tiếp tam giác ACD\nconst triACD = createTriangle('triACD', A, C, D);\nconst P = createTriangleCenter('P', triACD, 'circumcenter');\n\n// Đường thẳng AP cắt lại Omega tại E và Gamma tại F\nconst lineAP = createLine('AP', A, P);\nconst [E] = intersectLineCircle(lineAP, Omega, { id: 'E', otherThan: A });\nconst [F] = intersectLineCircle(lineAP, Gamma, { id: 'F', otherThan: A });\n\n// H là trực tâm tam giác PMN; đường thẳng qua H song song AP\nconst triPMN = createTriangle('triPMN', P, M, N);\nconst H = createTriangleCenter('H', triPMN, 'orthocenter');\nconst lineTangent = createParallelLine('h', lineAP, H);\n\n// Đường tròn ngoại tiếp tam giác BEF và kiểm chứng tiếp xúc\nconst circleBEF = createCircleFromPoints('circleBEF', B, E, F);\nconst tangentVerified = isTangent(lineTangent, circleBEF);\n\nreturn {\n  P: [Number(P.x.toFixed(6)), Number(P.y.toFixed(6))],\n  E: [Number(E.x.toFixed(6)), Number(E.y.toFixed(6))],\n  F: [Number(F.x.toFixed(6)), Number(F.y.toFixed(6))],\n  H: [Number(H.x.toFixed(6)), Number(H.y.toFixed(6))],\n  circleBEF_center: [Number(circleBEF.center.x.toFixed(6)), Number(circleBEF.center.y.toFixed(6))],\n  circleBEF_radius: Number(circleBEF.radius.toFixed(6)),\n  isTangent: tangentVerified,\n};",
        "computeWithoutLib": "// Giải bài Hình học IMO 2025 Bài 2 bằng JavaScript thuần (0 import)\nfunction dist(p, q) {\n  return Math.hypot(p[0] - q[0], p[1] - q[1]);\n}\n\nfunction intersectCirclePair(c1, r1, c2, r2) {\n  const dx = c2[0] - c1[0];\n  const dy = c2[1] - c1[1];\n  const d = Math.hypot(dx, dy);\n  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);\n  const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));\n  const xm = c1[0] + (a * dx) / d;\n  const ym = c1[1] + (a * dy) / d;\n  const rx = (-dy * h) / d;\n  const ry = (dx * h) / d;\n  const p1 = [xm + rx, ym + ry];\n  const p2 = [xm - rx, ym - ry];\n  return p1[1] >= p2[1] ? [p1, p2] : [p2, p1];\n}\n\nfunction intersectLineWithCircle(p1, p2, center, r) {\n  const dx = p2[0] - p1[0];\n  const dy = p2[1] - p1[1];\n  const fx = p1[0] - center[0];\n  const fy = p1[1] - center[1];\n  const a = dx * dx + dy * dy;\n  const b = 2 * (fx * dx + fy * dy);\n  const c = fx * fx + fy * fy - r * r;\n  const disc = Math.sqrt(Math.max(0, b * b - 4 * a * c));\n  const t1 = (-b - disc) / (2 * a);\n  const t2 = (-b + disc) / (2 * a);\n  return [\n    [p1[0] + t1 * dx, p1[1] + t1 * dy],\n    [p1[0] + t2 * dx, p1[1] + t2 * dy],\n  ];\n}\n\nfunction circumcircle(p1, p2, p3) {\n  const [x1, y1] = p1;\n  const [x2, y2] = p2;\n  const [x3, y3] = p3;\n  const d = 2 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));\n  const s1 = x1 * x1 + y1 * y1;\n  const s2 = x2 * x2 + y2 * y2;\n  const s3 = x3 * x3 + y3 * y3;\n  const cx = (s1 * (y2 - y3) + s2 * (y3 - y1) + s3 * (y1 - y2)) / d;\n  const cy = (s1 * (x3 - x2) + s2 * (x1 - x3) + s3 * (x2 - x1)) / d;\n  return { center: [cx, cy], radius: dist([cx, cy], p1) };\n}\n\nfunction orthocenter(p1, p2, p3) {\n  const cc = circumcircle(p1, p2, p3).center;\n  return [\n    p1[0] + p2[0] + p3[0] - 2 * cc[0],\n    p1[1] + p2[1] + p3[1] - 2 * cc[1],\n  ];\n}\n\nconst M = [0, 0];\nconst N = [3.2, 0];\nconst rOmega = 2.2;\nconst rGamma = 3.0;\n\nconst [A, B] = intersectCirclePair(M, rOmega, N, rGamma);\nconst C = [M[0] - rOmega, 0];\nconst D = [N[0] + rGamma, 0];\nconst P = circumcircle(A, C, D).center;\n\nconst hitsOmega = intersectLineWithCircle(A, P, M, rOmega);\nconst E = dist(hitsOmega[0], A) > 1e-7 ? hitsOmega[0] : hitsOmega[1];\n\nconst hitsGamma = intersectLineWithCircle(A, P, N, rGamma);\nconst F = dist(hitsGamma[0], A) > 1e-7 ? hitsGamma[0] : hitsGamma[1];\n\nconst H = orthocenter(P, M, N);\nconst circleBEF = circumcircle(B, E, F);\n\n// Khoảng cách từ tâm (BEF) đến đường thẳng qua H song song AP\nconst ux = P[0] - A[0];\nconst uy = P[1] - A[1];\nconst lenAP = Math.hypot(ux, uy);\nconst distCenterToLine =\n  Math.abs((circleBEF.center[0] - H[0]) * uy - (circleBEF.center[1] - H[1]) * ux) / lenAP;\nconst isTangent = Math.abs(distCenterToLine - circleBEF.radius) < 1e-9;\n\nreturn {\n  P: [Number(P[0].toFixed(6)), Number(P[1].toFixed(6))],\n  E: [Number(E[0].toFixed(6)), Number(E[1].toFixed(6))],\n  F: [Number(F[0].toFixed(6)), Number(F[1].toFixed(6))],\n  H: [Number(H[0].toFixed(6)), Number(H[1].toFixed(6))],\n  circleBEF_center: [\n    Number(circleBEF.center[0].toFixed(6)),\n    Number(circleBEF.center[1].toFixed(6)),\n  ],\n  circleBEF_radius: Number(circleBEF.radius.toFixed(6)),\n  isTangent,\n};",
        "renderBrowser": "// Kết xuất toàn bộ cấu hình IMO 2025 Bài 2 ra SVG trên trình duyệt\nconst scene = buildScene([\n    Omega,\n    Gamma,\n    circleBEF,\n    lineMN,\n    lineAP,\n    lineTangent,\n    M,\n    N,\n    A,\n    B,\n    C,\n    D,\n    P,\n    E,\n    F,\n    H,\n]);\nconst svg = renderSvg(scene, { themeId: 'sgk-vietnam' });\n\nreturn {\n  isTangent: tangentVerified,\n  P: [Number(P.x.toFixed(4)), Number(P.y.toFixed(4))],\n  H: [Number(H.x.toFixed(4)), Number(H.y.toFixed(4))],\n  circleBEF_radius: Number(circleBEF.radius.toFixed(4)),\n  svg,\n};",
        "fullCode": "import {\n  createCircle,\n  createCircleFromPoints,\n  createLine,\n  createParallelLine,\n  createPoint,\n  createTriangle,\n  createTriangleCenter,\n  intersectCircles,\n  intersectLineCircle,\n  isTangent,\n} from 'fastgeo';\nimport { buildScene } from 'fastgeo/ir';\nimport { renderSvg } from 'fastgeo/svg';\n\n// Cấu hình hình học IMO 2025 Bài 2 (Trần Quang Hùng):\n// Hai đường tròn Omega(M, 2.2) và Gamma(N, 3.0) cắt nhau tại A, B (r_Omega < r_Gamma).\nconst M = createPoint('M', 0, 0);\nconst N = createPoint('N', 3.2, 0);\nconst Omega = createCircle('Omega', M, 2.2);\nconst Gamma = createCircle('Gamma', N, 3.0);\n\nconst [A] = intersectCircles(Omega, Gamma, { id: 'A', which: 'top' });\nconst [B] = intersectCircles(Omega, Gamma, { id: 'B', otherThan: A });\n\n// Đường thẳng MN cắt Omega tại C và Gamma tại D theo thứ tự C, M, N, D\nconst lineMN = createLine('MN', M, N);\nconst [C] = intersectLineCircle(lineMN, Omega, { id: 'C', which: 'left' });\nconst [D] = intersectLineCircle(lineMN, Gamma, { id: 'D', which: 'right' });\n\n// P là tâm đường tròn ngoại tiếp tam giác ACD\nconst triACD = createTriangle('triACD', A, C, D);\nconst P = createTriangleCenter('P', triACD, 'circumcenter');\n\n// Đường thẳng AP cắt lại Omega tại E và Gamma tại F\nconst lineAP = createLine('AP', A, P);\nconst [E] = intersectLineCircle(lineAP, Omega, { id: 'E', otherThan: A });\nconst [F] = intersectLineCircle(lineAP, Gamma, { id: 'F', otherThan: A });\n\n// H là trực tâm tam giác PMN; đường thẳng qua H song song AP\nconst triPMN = createTriangle('triPMN', P, M, N);\nconst H = createTriangleCenter('H', triPMN, 'orthocenter');\nconst lineTangent = createParallelLine('h', lineAP, H);\n\n// Đường tròn ngoại tiếp tam giác BEF và kiểm chứng tiếp xúc\nconst circleBEF = createCircleFromPoints('circleBEF', B, E, F);\nconst tangentVerified = isTangent(lineTangent, circleBEF);\n\n// Kết xuất toàn bộ cấu hình IMO 2025 Bài 2 ra SVG trên trình duyệt\nconst scene = buildScene([\n    Omega,\n    Gamma,\n    circleBEF,\n    lineMN,\n    lineAP,\n    lineTangent,\n    M,\n    N,\n    A,\n    B,\n    C,\n    D,\n    P,\n    E,\n    F,\n    H,\n]);\nconst svg = renderSvg(scene, { themeId: 'sgk-vietnam' });\n\nreturn {\n  isTangent: tangentVerified,\n  P: [Number(P.x.toFixed(4)), Number(P.y.toFixed(4))],\n  H: [Number(H.x.toFixed(4)), Number(H.y.toFixed(4))],\n  circleBEF_radius: Number(circleBEF.radius.toFixed(4)),\n  svg,\n};"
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
          "items": []
        },
        {
          "id": "fastgeo-geo-lines",
          "name": "Đường thẳng, Quan hệ & Giao điểm",
          "description": "Đường thẳng, song song, vuông góc, trung trực, phân giác và giao điểm.",
          "items": []
        },
        {
          "id": "fastgeo-geo-triangles",
          "name": "Tam giác & Điểm/Đường Đặc biệt",
          "description": "Tâm tam giác, đường cao, trung tuyến, đường thẳng Euler/Simson và điểm đặc biệt.",
          "items": []
        },
        {
          "id": "fastgeo-geo-circles",
          "name": "Đường tròn, Dây cung & Phương tích",
          "description": "Đường tròn, dây cung, cát tuyến, giao điểm, phương tích và trục đẳng phương.",
          "items": []
        },
        {
          "id": "fastgeo-geo-tangents",
          "name": "Tiếp tuyến Đường tròn",
          "description": "Độ dài tiếp tuyến, tiếp tuyến từ điểm, tiếp tuyến chung và đường tròn tiếp xúc.",
          "items": []
        },
        {
          "id": "fastgeo-geo-conics-arcs",
          "name": "Cung, Quạt & Đường Cô-nic",
          "description": "Cung tròn, hình quạt, elip, hyperbol, parabol, tiêu điểm và tiệm cận.",
          "items": []
        },
        {
          "id": "fastgeo-geo-measurements",
          "name": "Đo đạc Phẳng, Đa giác & Lượng giác",
          "description": "Khoảng cách, góc, lượng giác, chu vi, diện tích đa giác, hình tròn và quỹ tích.",
          "items": []
        },
        {
          "id": "fastgeo-geo-transforms",
          "name": "Phép biến hình Hình học",
          "description": "Phép tịnh tiến, quay, đối xứng, vị tự, nghịch đảo và biến hình tổng quát.",
          "items": []
        },
        {
          "id": "fastgeo-geo-3d",
          "name": "Hình học Không gian 3D (Oxyz)",
          "description": "Mặt phẳng, đường thẳng 3D, hình cầu, thể tích khối đa diện và giao tuyến.",
          "items": []
        },
        {
          "id": "fastgeo-geo-solver-expr",
          "name": "Giải toán, Biểu thức & Kiểm định",
          "description": "Giải bài toán hình học, tối ưu, đánh giá biểu thức và kiểm định quan hệ.",
          "items": []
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
          "items": []
        },
        {
          "id": "fastgeo-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": []
        },
        {
          "id": "fastgeo-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": []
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
          "items": []
        },
        {
          "id": "fastgeo-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": []
        },
        {
          "id": "fastgeo-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": []
        },
        {
          "id": "fastgeo-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": []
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
          "items": []
        }
      ]
    }
  ]
};

for (const group of fastgeoLibrary.majorGroups.flatMap((major) => major.groups)) {
  group.items.push(...(part1[group.id] ?? []), ...(part2[group.id] ?? []));
}
