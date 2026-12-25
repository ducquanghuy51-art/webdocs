import type { JsLibrary } from '../../types/atlas';
import { items as part1 } from './fastcalc-part1.ts';
import { items as part2 } from './fastcalc-part2.ts';
import { items as part3 } from './fastcalc-part3.ts';

export const fastcalcLibrary: JsLibrary = {
  "id": "fastcalc",
  "name": "FastCalc",
  "packageName": "fastcalc",
  "version": "2.0.0",
  "description": "Giải tích hàm số thực (đạo hàm, tích phân, giới hạn, ODE, Taylor) và đồ họa toán học đa driver (SVG, Canvas).",
  "stats": {
    "computeCount": 128,
    "sceneBuilderCount": 3,
    "typeCount": 371,
    "internalCount": 5,
    "visualExampleCount": 6,
    "handwrittenMweCount": 98,
    "exampleCount": 1
  },
  "capabilities": {
    "supported": [
      {
        "id": "calc-exact",
        "title": "Số học hữu tỷ & Biểu thức chính xác",
        "summary": "BigRatMath, rút gọn căn thức, khai triển đa thức, tập khoảng và giá trị chính xác.",
        "apiIds": [
          "fastcalc-bigratmath",
          "fastcalc-simplifyradical",
          "fastcalc-evaluateexact",
          "fastcalc-createintervalset"
        ],
        "outputs": [
          "number",
          "svg"
        ]
      },
      {
        "id": "calc-analysis",
        "title": "Giải tích 1 biến: Đạo hàm, Bảng biến thiên & Tích phân",
        "summary": "Tính đạo hàm, tiếp tuyến, bảng biến thiên, tích phân xác định, Taylor, chuỗi số & Fourier.",
        "apiIds": [
          "fastcalc-computederivative",
          "fastcalc-computevariationtable",
          "fastcalc-computeintegral",
          "fastcalc-computetaylor"
        ],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "calc-equations",
        "title": "Phương trình, Bất phương trình & Quy hoạch tuyến tính 2D",
        "summary": "Giải phương trình, hệ phương trình, lượng giác và miền nghiệm 2D.",
        "apiIds": [
          "fastcalc-solveequation",
          "fastcalc-solveinequality",
          "fastcalc-solvetrigequation",
          "fastcalc-solvelinearprogram2d"
        ],
        "outputs": [
          "number",
          "svg",
          "scene-ir"
        ]
      }
    ],
    "constraints": [
      "Tập trung vào giải tích hàm 1 biến thực y = f(x) và hình giải tích 2D.",
      "Một số hàm giải tích phức tạp sử dụng phương pháp số xác định (adaptive Simpson / RK4) kèm sai số kiểm soát."
    ],
    "gaps": [
      "Chưa hỗ trợ giải tích hàm nhiều biến (tích phân bội 2/3, gradient vector trường 3D).",
      "Chưa hỗ trợ giải phương trình vi phân đạo hàm riêng (PDE)."
    ],
    "roadmap": [
      "Mở rộng ví dụ vẽ hình SceneIR/SVG cho chuỗi Taylor, Fourier, miền nghiệm quy hoạch tuyến tính.",
      "Bổ sung helper đạo hàm riêng & mặt cong 3D cơ bản."
    ]
  },
  "examples": [
    {
      "id": "area-between-two-curves",
      "title": "Biểu diễn Diện tích giữa Hai Đồ thị Hàm số",
      "summary": "Tìm giao điểm giữa hai đồ thị f(x) = -x^2 + 4x và g(x) = x, tính diện tích hình phẳng giới hạn bởi hai đường cong trên đoạn [0, 3], và tô đậm miền diện tích trực tiếp trên hệ trục tọa độ SVG.",
      "expectedOutput": "Giao điểm x = 0 và x = 3; diện tích S = 4.5 (9/2), kèm đồ thị SVG tô đậm miền phẳng giữa f(x) và g(x).",
      "tags": [
        "Tích phân",
        "Diện tích hình phẳng",
        "Đồ thị hàm số"
      ],
      "relatedApiIds": [
        "fastcalc-createFunction",
        "fastcalc-solveEquation",
        "fastcalc-computeArea",
        "fastcalc-computeValueTable",
        "fastcalc-createSceneBuilder"
      ],
      "sections": {
        "importsLib": "import {\n  computeArea,\n  computeValueTable,\n  createFunction,\n  solveEquation,\n} from 'fastcalc';\nimport { axesLayer, createSceneBuilder, fitViewport } from 'fastcalc/ir';\nimport { renderSvg } from 'fastcalc/svg';",
        "computeWithLib": "// Bài toán: Tính và biểu diễn diện tích hình phẳng giới hạn bởi\n// f(x) = -x^2 + 4x và g(x) = x\nconst f = createFunction('-x^2 + 4*x', { id: 'f' });\nconst g = createFunction('x', { id: 'g' });\n\n// Tìm giao điểm của f(x) và g(x): -x^2 + 4x = x <=> x(3 - x) = 0\nconst intersections = solveEquation('-x^2 + 4*x = x');\nconst roots = intersections.solutions\n  .map((s) => s.value)\n  .filter((v) => typeof v === 'number' && Number.isFinite(v))\n  .sort((a, b) => a - b);\n\nconst a = roots[0] ?? 0;\nconst b = roots[roots.length - 1] ?? 3;\n\n// Tính diện tích hình phẳng bằng fastcalc.computeArea\nconst areaResult = computeArea(f, {\n  second: g,\n  range: [a, b],\n  signed: false,\n  steps: 400,\n});\n\nreturn {\n  range: [a, b],\n  area: Number(areaResult.area.toFixed(6)),\n  exactArea: '9/2 = 4.5',\n};",
        "computeWithoutLib": "// Tính diện tích giữa f(x) = -x^2 + 4x và g(x) = x bằng JS thuần (0 import)\nfunction f(x) {\n  return -x * x + 4 * x;\n}\n\nfunction g(x) {\n  return x;\n}\n\n// Giải phương trình (-1)x^2 + (4 - 1)x + 0 = 0\nconst A = -1;\nconst B = 3;\nconst C = 0;\nconst delta = B * B - 4 * A * C;\nconst roots = [\n  (-B - Math.sqrt(delta)) / (2 * A),\n  (-B + Math.sqrt(delta)) / (2 * A),\n].sort((u, v) => u - v);\n\nconst a = roots[0];\nconst b = roots[1];\n\n// Tính tích phân |f(x) - g(x)| trên [a, b] bằng quy tắc Simpson ghép (n chẵn)\nconst n = 200;\nconst h = (b - a) / n;\nlet sum = Math.abs(f(a) - g(a)) + Math.abs(f(b) - g(b));\nfor (let i = 1; i < n; i++) {\n  const x = a + i * h;\n  const weight = i % 2 === 0 ? 2 : 4;\n  sum += weight * Math.abs(f(x) - g(x));\n}\nconst area = (h / 3) * sum;\n\nreturn {\n  range: [a, b],\n  area: Number(area.toFixed(6)),\n  exactArea: '9/2 = 4.5',\n};",
        "renderBrowser": "// Lấy mẫu hai đồ thị trên miền [-0.6, 3.8] để vẽ trục tọa độ, đường cong và miền tô diện tích\nconst plotRange = [-0.6, 3.8];\nconst fPlot = computeValueTable(f, { range: plotRange, steps: 90 }).rows\n  .filter((r) => r.y !== null)\n  .map((r) => [r.x, r.y]);\nconst gPlot = computeValueTable(g, { range: plotRange, steps: 90 }).rows\n  .filter((r) => r.y !== null)\n  .map((r) => [r.x, r.y]);\n\n// Tạo đa giác khép kín giữa f(x) và g(x) trên đoạn giao điểm [a, b]\nconst fBetween = computeValueTable(f, { range: [a, b], steps: 60 }).rows\n  .filter((r) => r.y !== null)\n  .map((r) => [r.x, r.y]);\nconst gBetween = computeValueTable(g, { range: [a, b], steps: 60 }).rows\n  .filter((r) => r.y !== null)\n  .map((r) => [r.x, r.y])\n  .reverse();\n\nconst regionPoints = [...fBetween, ...gBetween];\nconst bounds = { x: [-0.8, 4.0], y: [-0.8, 4.6] };\n\nconst builder = createSceneBuilder({\n  width: 680,\n  height: 440,\n  theme: 'sgk-vietnam',\n});\nbuilder.setViewport(bounds, { padding: 44 });\nconst vp = fitViewport(bounds, { width: 680, height: 440, padding: 44 });\n\nbuilder\n  .addLayer(axesLayer(vp, 'sgk-vietnam'))\n  .addPolyline({\n    id: 'shaded-area',\n    points: regionPoints,\n    closed: true,\n    fill: 'rgba(37, 99, 235, 0.22)',\n    stroke: '#2563EB',\n    width: 1,\n  })\n  .addPolyline({\n    id: 'curve-f',\n    points: fPlot,\n    stroke: '#2563EB',\n    width: 2.5,\n  })\n  .addPolyline({\n    id: 'curve-g',\n    points: gPlot,\n    stroke: '#DC2626',\n    width: 2.2,\n  })\n  .addCircle({ id: 'hit-0', center: [a, a], radiusPx: 4.5, fill: '#111827' })\n  .addCircle({ id: 'hit-1', center: [b, b], radiusPx: 4.5, fill: '#111827' })\n  .addLegend([\n    { label: 'f(x) = -x^2 + 4x', color: '#2563EB' },\n    { label: 'g(x) = x', color: '#DC2626' },\n    { label: `S = ${areaResult.area.toFixed(4)} (9/2)`, color: '#93C5FD' },\n  ]);\n\nconst scene = builder.build();\nconst svg = renderSvg(scene, { themeId: 'sgk-vietnam' });\n\nreturn {\n  range: [a, b],\n  area: Number(areaResult.area.toFixed(6)),\n  scene,\n  svg,\n};",
        "fullCode": "import {\n  computeArea,\n  computeValueTable,\n  createFunction,\n  solveEquation,\n} from 'fastcalc';\nimport { axesLayer, createSceneBuilder, fitViewport } from 'fastcalc/ir';\nimport { renderSvg } from 'fastcalc/svg';\n\n// Bài toán: Tính và biểu diễn diện tích hình phẳng giới hạn bởi\n// f(x) = -x^2 + 4x và g(x) = x\nconst f = createFunction('-x^2 + 4*x', { id: 'f' });\nconst g = createFunction('x', { id: 'g' });\n\n// Tìm giao điểm của f(x) và g(x): -x^2 + 4x = x <=> x(3 - x) = 0\nconst intersections = solveEquation('-x^2 + 4*x = x');\nconst roots = intersections.solutions\n  .map((s) => s.value)\n  .filter((v) => typeof v === 'number' && Number.isFinite(v))\n  .sort((a, b) => a - b);\n\nconst a = roots[0] ?? 0;\nconst b = roots[roots.length - 1] ?? 3;\n\n// Tính diện tích hình phẳng bằng fastcalc.computeArea\nconst areaResult = computeArea(f, {\n  second: g,\n  range: [a, b],\n  signed: false,\n  steps: 400,\n});\n\n// Lấy mẫu hai đồ thị trên miền [-0.6, 3.8] để vẽ trục tọa độ, đường cong và miền tô diện tích\nconst plotRange = [-0.6, 3.8];\nconst fPlot = computeValueTable(f, { range: plotRange, steps: 90 }).rows\n  .filter((r) => r.y !== null)\n  .map((r) => [r.x, r.y]);\nconst gPlot = computeValueTable(g, { range: plotRange, steps: 90 }).rows\n  .filter((r) => r.y !== null)\n  .map((r) => [r.x, r.y]);\n\n// Tạo đa giác khép kín giữa f(x) và g(x) trên đoạn giao điểm [a, b]\nconst fBetween = computeValueTable(f, { range: [a, b], steps: 60 }).rows\n  .filter((r) => r.y !== null)\n  .map((r) => [r.x, r.y]);\nconst gBetween = computeValueTable(g, { range: [a, b], steps: 60 }).rows\n  .filter((r) => r.y !== null)\n  .map((r) => [r.x, r.y])\n  .reverse();\n\nconst regionPoints = [...fBetween, ...gBetween];\nconst bounds = { x: [-0.8, 4.0], y: [-0.8, 4.6] };\n\nconst builder = createSceneBuilder({\n  width: 680,\n  height: 440,\n  theme: 'sgk-vietnam',\n});\nbuilder.setViewport(bounds, { padding: 44 });\nconst vp = fitViewport(bounds, { width: 680, height: 440, padding: 44 });\n\nbuilder\n  .addLayer(axesLayer(vp, 'sgk-vietnam'))\n  .addPolyline({\n    id: 'shaded-area',\n    points: regionPoints,\n    closed: true,\n    fill: 'rgba(37, 99, 235, 0.22)',\n    stroke: '#2563EB',\n    width: 1,\n  })\n  .addPolyline({\n    id: 'curve-f',\n    points: fPlot,\n    stroke: '#2563EB',\n    width: 2.5,\n  })\n  .addPolyline({\n    id: 'curve-g',\n    points: gPlot,\n    stroke: '#DC2626',\n    width: 2.2,\n  })\n  .addCircle({ id: 'hit-0', center: [a, a], radiusPx: 4.5, fill: '#111827' })\n  .addCircle({ id: 'hit-1', center: [b, b], radiusPx: 4.5, fill: '#111827' })\n  .addLegend([\n    { label: 'f(x) = -x^2 + 4x', color: '#2563EB' },\n    { label: 'g(x) = x', color: '#DC2626' },\n    { label: `S = ${areaResult.area.toFixed(4)} (9/2)`, color: '#93C5FD' },\n  ]);\n\nconst scene = builder.build();\nconst svg = renderSvg(scene, { themeId: 'sgk-vietnam' });\n\nreturn {\n  range: [a, b],\n  area: Number(areaResult.area.toFixed(6)),\n  scene,\n  svg,\n};"
      }
    }
  ],
  "majorGroups": [
    {
      "id": "fastcalc-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastcalc-calc-numbers-sets",
          "name": "Số học, Căn thức & Tập khoảng",
          "description": "Phân số chính xác BigRat, tập số, căn thức và phép toán khoảng.",
          "items": []
        },
        {
          "id": "fastcalc-calc-algebra",
          "name": "Biểu thức, Đa thức & AST",
          "description": "Rút gọn, khai triển, đa thức, LaTeX và phân tích cú pháp biểu thức.",
          "items": []
        },
        {
          "id": "fastcalc-calc-equations",
          "name": "Phương trình, BPT & Quy hoạch",
          "description": "Giải phương trình, bất phương trình, hệ phương trình và quy hoạch tuyến tính.",
          "items": []
        },
        {
          "id": "fastcalc-calc-trig",
          "name": "Lượng giác",
          "description": "Chuyển đổi góc, biến đổi lượng giác, chu kỳ và phương trình lượng giác.",
          "items": []
        },
        {
          "id": "fastcalc-calc-conics-polar",
          "name": "Cô-nic, Tọa độ 2D & Hàm Ẩn",
          "description": "Đường cô-nic, tọa độ cực, hàm ẩn và tương giao đường thẳng – parabol.",
          "items": []
        },
        {
          "id": "fastcalc-calc-functions",
          "name": "Hàm số, Cực trị & Khảo sát",
          "description": "Khởi tạo hàm số, tập xác định, tiệm cận, cực trị và khảo sát biến thiên.",
          "items": []
        },
        {
          "id": "fastcalc-calc-curves",
          "name": "Đường cong Tham số, Ghép mảnh & Spline",
          "description": "Đường cong tham số, hàm ghép mảnh, đường gấp khúc và nội suy Spline.",
          "items": []
        },
        {
          "id": "fastcalc-calc-derivatives",
          "name": "Giới hạn, Liên tục & Đạo hàm",
          "description": "Giới hạn, liên tục, đạo hàm cấp cao, vi phân, độ lồi và tiếp tuyến.",
          "items": []
        },
        {
          "id": "fastcalc-calc-integrals-ode",
          "name": "Nguyên hàm, Tích phân & ODE",
          "description": "Nguyên hàm, tích phân Riemann, diện tích, thể tích và phương trình vi phân.",
          "items": []
        },
        {
          "id": "fastcalc-calc-sequences",
          "name": "Dãy số & Cấp số",
          "description": "Cấp số cộng/nhân, dãy truy hồi, giới hạn dãy số và quy nạp.",
          "items": []
        },
        {
          "id": "fastcalc-calc-series-theorems",
          "name": "Chuỗi, Nội suy & Định lý Giải tích",
          "description": "Chuỗi Taylor, Fourier, tích vô hạn, nội suy và các định lý giải tích.",
          "items": []
        },
        {
          "id": "fastcalc-calc-finance-prob",
          "name": "Tài chính, Xác suất & Số phức",
          "description": "Lãi đơn/kép, niên kim, phân phối liên tục, Welford và số phức.",
          "items": []
        }
      ]
    },
    {
      "id": "fastcalc-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastcalc-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": []
        },
        {
          "id": "fastcalc-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": []
        },
        {
          "id": "fastcalc-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": []
        }
      ]
    },
    {
      "id": "fastcalc-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastcalc-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": []
        },
        {
          "id": "fastcalc-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": []
        },
        {
          "id": "fastcalc-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": []
        },
        {
          "id": "fastcalc-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": []
        }
      ]
    },
    {
      "id": "fastcalc-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastcalc-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": []
        }
      ]
    }
  ]
};

for (const group of fastcalcLibrary.majorGroups.flatMap((major) => major.groups)) {
  group.items.push(...(part1[group.id] ?? []), ...(part2[group.id] ?? []), ...(part3[group.id] ?? []));
}
