# Hướng dẫn Các Kiểu Đầu ra của Hệ sinh thái `js-compute-packages` (8 Gói) cho Phát triển Interface

Tài liệu này tổng hợp cấu trúc dữ liệu đầu ra (type contracts, `SceneIR`, driver SVG/Canvas, bảng/CSV, và lỗi) của 8 gói thư viện `js-compute-packages` (`v2.0.0`): 4 gói Toán (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`) và 4 gói Vật lý (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`), nhằm giúp các dự án giao diện (`Slidekit-Studio`, `Remotion-Studio`, `mdx-book-studio`, `JSAtlas`, `fastdocs`, ...) tiêu thụ dữ liệu nhất quán và an toàn kiểu.

---

## 1. Hợp đồng Đầu ra Chung trên cả 4 Gói

Mọi gói đều xuất 7 subpath chuẩn: `.` (lõi), `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization` (kèm `./types` trong `dist/types/index.d.ts`).

### 1.1. Thực thể & Payload bất biến (`BaseEntity`, `Payload`)
Mọi đối tượng trả về đều được `Object.freeze` (bất biến) và mang trường phân biệt `kind`:

```ts
export type Identifier = string; // khớp /^[A-Za-z][A-Za-z0-9_-]*$/

export interface BaseEntity<K extends string = CoreEntityKind> {
  readonly kind: K;
  readonly id: Identifier;
  readonly meta?: Readonly<Record<string, unknown>>;
}

export type Payload<K extends string, T extends Record<string, unknown>> = Readonly<{
  readonly kind: K;
} & T>;
```

### 1.2. Giá trị Toán học & Số học Chính xác (`MathValue`, `BigRat`)
```ts
export interface MathValue {
  readonly value: number | null; // null nếu vô nghiệm / không xác định
  readonly exact?: string;       // biểu diễn chính xác (nếu có)
  readonly display: string;      // chuỗi hiển thị chuẩn
}

export interface BigRat {
  readonly num: bigint;
  readonly den: bigint;
}
```
> [!TIP]
> Khi truyền dữ liệu qua `JSON.stringify` hoặc state của React/Worker, ưu tiên đọc `display` hoặc `value` (vì `BigRat` chứa `bigint`, không serialize trực tiếp được bằng `JSON.stringify`).

### 1.3. Lỗi chuẩn hóa (`./errors`)
Cả 4 gói dùng chung 12 mã `ErrorCode`:
`'INVALID_OPTION' | 'INVALID_ID' | 'MISSING_FIELD' | 'NOT_FOUND' | 'DUPLICATE_ID' | 'WRONG_KIND' | 'INVALID_INPUT' | 'PARSE_ERROR' | 'COMPUTATION_FAILED' | 'LIMIT_EXCEEDED' | 'ABORTED' | 'IO_ERROR'`

Mỗi gói export:
- `Fast<Pkg>Error` (chứa `code`, `operation`, `details`, `message`)
- `FAST<PKG>_ERROR_CODES`
- `isFast<Pkg>Error(value)` và `isFast<Pkg>ErrorCode(value)`

### 1.4. Theme (`./themes`)
Mỗi gói đều có 12 `ThemeId` chuẩn (`'sgk-vietnam'`, `'nordic-textbook'`, `'ams-classic'`, `'swiss-editorial'`, `'architect-sketch'`, `'blueprint-cad'`, `'chalkboard-atelier'`, `'cinema-dark'`, `'obsidian-glass'`, `'risograph-studio'`, `'manuscript-parchment'`, `'exam-universal'`).

`getTheme(id)` trả về `ThemeSpec`:
```ts
export interface ThemeSpec {
  readonly id: string;
  readonly meta: {
    readonly name: string;
    readonly mode: 'light' | 'dark';
    readonly printSafe: boolean;
    readonly colorblindSafe: boolean;
    readonly category: 'editorial' | 'textbook' | 'technical' | 'presentation';
  };
  readonly showBackground: boolean;
  readonly slots: {
    readonly canvas: string;
    readonly grid: string;
    readonly axis: string;
    readonly ink: string;
    readonly primary: string;
    readonly secondary: string;
    readonly accent: string;
    readonly highlight: string;
    readonly muted: string;
    readonly series: readonly string[];
  };
}
```
Hỗ trợ kiểm tra tương phản WCAG trực tiếp qua `contrastRatio(spec.slots.ink, spec.slots.canvas)` (`>= 4.5` cho AA).

---

## 2. Đầu ra Đồ họa Trung gian (`./ir`) & Drivers (`./svg`, `./canvas`)

### 2.1. `SceneIR` (Cấu trúc trung gian thống nhất)
Hợp đồng chuẩn tắc là [design-003](../design/api/design-003_2026-12-21_sceneir-svg-canvas-contract.md). Mọi builder của 12 gói trả cùng một envelope, đủ mười khóa, bất biến sâu:

```ts
export interface SceneViewport {
  readonly x: readonly [min: number, max: number];
  readonly y: readonly [min: number, max: number];
  readonly padding: readonly [top: number, right: number, bottom: number, left: number];
}

export interface SceneLayerBase {
  readonly id: string;
  readonly kind: string;
  readonly visible: boolean;
}

export interface SceneIR {
  readonly kind: 'scene-ir';
  readonly schemaVersion: 1;
  readonly packageId: PackageId;
  readonly width: number;
  readonly height: number;
  readonly themeId: string;
  readonly viewport: SceneViewport;
  readonly layers: readonly SceneLayer[];
  readonly title: string | null;
  readonly metadata: Readonly<Record<string, SceneMetadataValue>>;
}
```

`SceneLayer` là union riêng của từng gói, mở rộng `SceneLayerBase`. Renderer chỉ nhận scene đúng `packageId` của nó; shape khác bị từ chối.

5 loại `ScenePrimitive` nằm trong `layer.primitives` (phân biệt bằng `kind`):
- `'line'`: `{ from: Point2D, to: Point2D, stroke?, width?, dash?, opacity? }`
- `'polyline'`: `{ points: readonly Point2D[], closed?, stroke?, fill?, width?, dash?, opacity? }`
- `'circle'`: `{ center: Point2D, radiusPx: number, stroke?, fill?, width?, opacity? }`
- `'rect'`: `{ x, y, width, height, isPixelSpace?, stroke?, fill?, strokeWidth?, opacity? }`
- `'text'`: `{ at: Point2D, text: string, latex?: string, fill?, fontSize?, align?, dx?, dy? }`

### 2.2. Tương tác & Nhãn LaTeX từ `SceneIR` (`./ir`)
- **`hitTestScene(scene, pixelPoint, tolerance?)` → `HitTestResult`:**
  ```ts
  { hit: boolean; layerId?: string; targetId?: string; primitiveKind?: ScenePrimitive['kind']; distance: number }
  ```
  Dùng để làm tooltip, hover hoặc chọn đối tượng trên giao diện.
- **`getSceneLatexLabels(scene)` → `readonly LatexLabel[]`:**
  ```ts
  { id?: string; layerId: string; latex: string; text: string; pixel: Point2D }
  ```
  Dùng để render lớp phủ KaTeX (`<foreignObject>` hoặc HTML overlay tuyệt đối theo tọa độ `pixel`) trên React / Remotion / SlideKit.

### 2.3. Driver đầu ra (`./svg`, `./canvas`)
- **`renderSvg(scene, options?)`** trả `string`, chạy được ở Browser và SSR/Node. `options`: `{ themeId?, background?, scale?, title?, description? }`.
- **`renderCanvas(scene, target, options?)`** nhận canvas hoặc 2D context. `options`: `{ themeId?, background?, scale?, clear? }`. Trả:
  ```ts
  { readonly width: number; readonly height: number; readonly drawCalls: number; readonly layersRendered: number }
  ```
- **Class tương ứng:** `new SvgDriver(defaults?).renderToString(scene, options?)` và `new CanvasDriver(defaults?).render(scene, target, options?)`.
- `background: null` là nền trong suốt. Khóa tùy chọn lạ bị từ chối (`INVALID_OPTION`).

---

## 3. Đặc thù Đầu ra theo Từng Gói

### 3.1. `fastcalc` (Giải tích & Đại số)
- **`CoreEntityKind`:** `'function' | 'piecewise' | 'parametric' | 'polar' | 'implicit' | 'conic' | 'polyline' | 'spline' | 'polynomial' | 'interval-set' | 'sequence'`
- **Đầu ra tính toán phổ biến:**
  - `computeIntegral(fn, { range })`, `computeLimit(...)`, `evalMathExpr(...)` → trả về `MathValue` / đối tượng có `value: number | null`.
  - `computeDomain(fn)` → trả về `DomainResult` (chứa thông tin miền xác định).
  - `formatSymbolicSteps(...)` → trả về chuỗi/mảng bước giải để gắn vào UI từng bước (như `StepDerivation`).
- **Đồ thị:** `buildScene(fn, { width, height, bounds: { x: [xMin, xMax], y: [yMin, yMax] }, showAxes, grid, theme })` → `SceneIR` → `renderSvg` / `renderCanvas`.

### 3.2. `fastgeo` (Hình học Phẳng & Không gian 3D)
- **`CoreEntityKind`:** `'point' | 'line' | 'circle' | 'arc' | 'sector' | 'triangle' | 'vector' | 'conic' | 'plane' | 'sphere'`
- **Tiện ích & Layer chuyên biệt trong `fastgeo/ir`:**
  - `createFigure` (alias của `createSceneBuilder`) để dựng hình từng bước.
  - `shapeLayer(entities, theme)`, `markLayer(marks, theme)`, `labelLayer(labels, theme)` giúp interface bật/tắt từng lớp hình học theo từng bước chứng minh.
  - 3D: `createProjector3D(options)` + `project3D(point3D, projector)` trả về `Point2D` để đưa vào SVG/Canvas 2D.
- **Kiểm định hình học (`assert*` / `is*`):** `is*` trả về `boolean`; `assert*` trả về `AssertResult` mô tả chi tiết kết quả kiểm chứng.

### 3.3. `fastgraph` (Lý thuyết Đồ thị & Rời rạc)
- **`CoreEntityKind`:** `'graph' | 'point-set' | 'lattice-polygon' | 'grid'`
- **Đầu ra giải thuật phổ biến:**
  - `dijkstra(graph, source, target)` → `{ distance: number | null, distances: Record<string, number>, path: readonly string[] | null, ... }`.
  - `floydWarshall`, `solveMST`, `colorGraph`, `analyzeGraph` → trả về payload bất biến chứa đường đi, trọng số, phân hoạch màu hoặc báo cáo thuộc tính đồ thị.
- **Đồ thị:** `buildScene(graph, { width, height, theme })` → `SceneIR` → `renderSvg` / `renderCanvas`. Dùng kết quả đường đi/bước duyệt kết hợp `SceneIR` hoặc `StepContext` để minh họa từng bước thuật toán.

### 3.4. `faststats` (Xác suất, Thống kê & Biểu đồ)
- **`CoreEntityKind`:** `'raw' | 'freq' | 'grouped' | 'categorical' | 'bivariate' | 'contingency' | 'series' | 'multi-series' | 'rv'`
- **Đầu ra chỉ số thống kê (`stat*`):**
  - `statMean(ds)`, `statMedian(ds)`, `statStdDev(ds)`, `statVariance(ds)`, `statIQR(ds)` → `number | null`.
  - `statSummary(ds)`, `statRegression(...)`, `statHypothesisTest(...)`, `statProbabilityTree(...)` → payload chứa các đại lượng thống kê/suy diễn.
- **Đồ họa biểu đồ (`faststats/ir`):**
  - `chartLayer(ds, kind, viewport, theme)` hỗ trợ 8 `ChartKind`: `'histogram' | 'boxplot' | 'scatter' | 'bar' | 'pie' | 'line' | 'ogive' | 'pmf'`.
  - `buildScene(ds, { width, height, theme })` → `SceneIR`.
- **Bảng & Xuất dữ liệu (`./serialization`):**
  - `Table`: `{ readonly kind: 'table'; readonly headers: readonly string[]; readonly rows: readonly (readonly (string | number | boolean | null)[])[] }`.
  - `exportTable`, `exportDelimited`, `exportForPlotEngine` dùng để đổ dữ liệu sang bảng UI hoặc công cụ vẽ ngoài.

### 3.5. `fastmechanicdynamics` (Cơ học, Động lực học, Dao động & Sóng cơ)
- **Subpath chuẩn:** `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.
- **Các hàm dựng `SceneIR` chuyên biệt (`fastmechanicdynamics/ir`):**
  - `buildScene(...)` và `createSceneBuilder(...)`
  - `buildFreeBodyScene`, `buildInclinedPlaneScene`, `buildPulleyScene`, `buildProjectileScene`, `buildCollisionScene`, `buildKinematicsGraphScene`, `buildPhaseCircleScene`, `buildWaveScene`.

### 3.6. `fastthermodynamics` (Nhiệt học & Chất khí)
- **Subpath chuẩn:** `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.
- **Các hàm dựng `SceneIR` chuyên biệt (`fastthermodynamics/ir`):**
  - `buildScene(...)` và `createSceneBuilder(...)`
  - `buildStateDiagramScene`, `buildPVDiagramScene`, `buildPistonScene`, `buildConnectedVesselsScene`, `buildMercuryTubeScene`, `buildHeatEngineScene`, `buildPhaseDiagramScene`.

### 3.7. `fastelectromagnetics` (Điện học, Từ học, Cảm ứng Điện từ & Sóng Điện từ)
- **Subpath chuẩn:** `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.
- **Các hàm dựng `SceneIR` chuyên biệt (`fastelectromagnetics/ir`):**
  - `buildScene(...)` và `createSceneBuilder(...)`
  - `buildElectricFieldScene`, `buildLorentzOrbitScene`, `buildRlcFresnelScene`, `buildEmWaveScene`, `buildCircuitSchematicScene`, `buildWaveformPlotScene`.

### 3.8. `fastnuclearquantum` (Quang điện, Mẫu Bohr, Tia X, Hạt nhân & Phóng xạ)
- **Subpath chuẩn:** `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.
- **Các hàm dựng `SceneIR` chuyên biệt (`fastnuclearquantum/ir`):**
  - `buildScene(...)` và `createSceneBuilder(...)`
  - `buildBohrEnergyScene`, `buildPhotoelectricScene`, `buildRadioactiveDecayScene`, `buildNuclearReactionScene`, `buildBindingEnergyCurveScene`.

---

## 4. Mẫu Chuẩn khi Tích hợp vào Interface (React / SlideKit / Remotion)

1. **Tách bước Tính toán → `SceneIR` → Render:**
   - Gọi hàm tính toán (`create*`, `compute*`, `dijkstra`, `stat*`) trong `useMemo` (hoặc hàm thuần ngoài component).
   - Truyền thực thể vào `buildScene(target, { width, height, theme })` để lấy `SceneIR`, rồi gọi `renderSvg(scene, { themeId, background: null })` hoặc `renderCanvas(scene, canvasOrCtx, { scale })`.
2. **Dùng `getSceneLatexLabels(scene)` cho công thức KaTeX:**
   - Nếu cần chữ toán sắc nét bằng KaTeX thay cho `<text>` SVG thuần, đọc tọa độ `pixel` từ `getSceneLatexLabels(scene)` và phủ lớp KaTeX lên trên.
3. **Luôn bọc kiểm tra lỗi bằng `isFast*Error`:**
   - Khi nhận đầu vào động từ người dùng (biểu thức, mảng số liệu, ID đỉnh), bắt lỗi trong `try/catch` và kiểm tra `isFastCalcError` / `isFastGeoError` / `isFastGraphError` / `isFastStatsError` để hiển thị thông báo an toàn mà không làm sập giao diện.
