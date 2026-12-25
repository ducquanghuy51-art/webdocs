# Kế hoạch Phát triển Component trong Slide Catalog từ Đầu ra `js-compute-packages`

- **Mã kế hoạch:** `plan-004`
- **Ngày lập:** `2026-12-10`
- **Trạng thái:** ✅ **Hoàn thành** toàn bộ 4 bước (2026-12-10) — đã kiểm chứng `23/23` unit tests, `tsc --noEmit`, `vite build` và kiểm tra trực quan 3 theme trên trình duyệt.
- **Tài liệu tham chiếu:**
  - Đặc tả đầu ra 4 gói: [`guide-002_2026-12-10_kieu-du-lieu-dau-ra-fast-packages.md`](../../js-compute-packages/docs/guide/guide-002_2026-12-10_kieu-du-lieu-dau-ra-fast-packages.md)
  - Hạ tầng kết nối hiện có: [`plan-002`](plan-002_2026-12-10_tich-hop-slidekit-studio-voi-js-compute-packages.md) (`src/slide-kit/compute/`)
  - Quy chuẩn kiến trúc: `js-interface-packages/Slidekit-Studio/AGENTS.md` (tách biệt từng cặp `(purpose, style)`, khung chuẩn `1280×720`, `'use client';`)

---

## 1. Rà soát Đầu ra Hiện tại của `js-compute-packages` vs Độ phủ Slide Catalog

### 1.1. Các loại đầu ra hiện có trong `js-compute-packages` (`guide-002`)
1. **Đầu ra đồ họa chung (`./ir`, `./svg`, `./canvas`, `./themes`):**
   - `SceneIR` (`width`, `height`, `viewport`, `layers[]` gồm `line`, `polyline`, `circle`, `rect`, `text`).
   - `getSceneLatexLabels(scene)` → danh sách `{ latex, text, pixel }` để phủ nhãn KaTeX chính xác lên trên hình.
   - `hitTestScene(scene, pixelPoint, tolerance)` → `HitTestResult` để làm hover/tooltip/highlight tương tác.
   - `renderSvg` (SSR-safe `string`) & `renderCanvas` (`CanvasRenderSummary`).
   - 12 `ThemeSpec` (`slots.canvas`, `slots.ink`, `slots.primary`, `slots.series`, ...), đạt WCAG AA.
2. **Đầu ra tính toán đặc thù từng gói:**
   - **`fastcalc`:** `MathValue` (`value`, `exact`, `display`), `DomainResult`, `computeIntegral`, `computeLimit`, `computeTaylor`, `formatSymbolicSteps`.
   - **`fastgeo`:** `shapeLayer`, `markLayer`, `labelLayer` (tách lớp theo bước chứng minh), `createProjector3D` + `project3D` (3D → 2D), `AssertResult` (`assert*` / `is*`).
   - **`fastgraph`:** `dijkstra`, `floydWarshall`, `solveMST`, `colorGraph`, `analyzeGraph` (trả về đường đi, trọng số, phân hoạch màu, trạng thái duyệt).
   - **`faststats`:** `statMean`, `statMedian`, `statStdDev`, `statSummary`, `statRegression`, `statProbabilityTree`, `chartLayer` (8 `ChartKind`: `histogram`, `boxplot`, `scatter`, `bar`, `pie`, `line`, `ogive`, `pmf`), `Table` (`./serialization`).

### 1.2. Khoảng trống hiện tại trong Slide Catalog (`78` mẫu = `26 purpose × 3 style`)
- Ở `plan-002`, mới chỉ nối 4 biến thể **`academic-editorial`** (`FunctionAnalysisEditorial`, `TheoremProofEditorial`, `AlgorithmTraceEditorial`, `DataStoryChartEditorial`) qua `<FastSceneSvg />` tĩnh.
- **Chưa khai thác:**
  1. Hai biến thể phong cách còn lại (**`obsidian-kinetic`** và **`blueprint-studio`**) của 4 nhóm trên.
  2. Lớp `SceneIR` trực tiếp (`primitives`, `getSceneLatexLabels`, `hitTestScene`) để tạo **chuyển động `motion/react`**, **tooltip tương tác**, và **nhãn KaTeX** thay vì chèn chuỗi SVG tĩnh.
  3. Các nhóm slide STEM khác trong Catalog chưa nối `fast*`: `step-derivation`, `worked-example`, `visual-spotlight`, `intuition-analogy`, `process-framework`, `system-architecture`.
  4. `PropsEditor` và `registry.ts` chưa có preset & field tương tác trực tiếp với biểu thức `fastcalc`, hình `fastgeo`, đồ thị `fastgraph`, hoặc mảng số liệu `faststats`.

---

## 2. Kiến trúc Nâng cấp Lớp Trình diễn `SceneIR` trong `Slidekit-Studio`

> [!IMPORTANT]
> Tuân thủ `Slidekit-Studio/AGENTS.md`: **Không** tạo God Component gộp nhiều style; mỗi `(purpose, style)` vẫn là component riêng dùng chung các primitive/renderer trong `src/slide-kit/compute/`.

### 2.1. Thành phần nền mới trong `src/slide-kit/compute/`
1. **`<FastSceneInteractive />` (`SceneIR` → React SVG + Motion + KaTeX Overlay):**
   - Nhận `SceneIR` trực tiếp (thay vì chuỗi SVG thô).
   - Render `layers` & `ScenePrimitive` (`line`, `polyline`, `circle`, `rect`, `text`) bằng phần tử React SVG để hỗ trợ `motion/react` (vẽ nét `pathLength` trên style `obsidian-kinetic`, hiện từng layer theo `StepContext`).
   - Dùng `getSceneLatexLabels(scene)` để phủ lớp `<MathBlock />` (KaTeX) tại đúng tọa độ `pixel`.
   - Dùng `hitTestScene(scene, pointer)` để hiện tooltip/highlight khi người thuyết trình rê chuột vào điểm cực trị, đỉnh đồ thị hoặc thanh biểu đồ.
2. **`<FastTableView />` (`Table` từ `faststats/serialization`):**
   - Chuyển đổi trực tiếp `Table` (`{ headers, rows }`) sang `DataTable` primitive theo đúng bề mặt `editorial` / `obsidian` / `blueprint`.

---

## 3. Kế hoạch Phát triển Component trong Slide Catalog (4 Nhóm Trọng tâm)

### Giai đoạn A — Phủ đủ 3 Phong cách (`academic-editorial`, `obsidian-kinetic`, `blueprint-studio`) cho 4 Nhóm STEM Chính
Mỗi phong cách vẫn giữ thiết kế độc lập (`1280×720`) và ánh xạ theme tương ứng (`manuscript-parchment`, `obsidian-glass`, `blueprint-cad`):

| Nhóm Slide (`purpose`) | Gói `fast*` | Biến thể cần mở rộng | Đầu ra `js-compute-packages` sử dụng |
|---|---|---|---|
| `function-analysis` | `fastcalc` | `FunctionAnalysisKinetic`, `FunctionAnalysisBlueprint` | `createFunction`, `computeDomain`, `computeIntegral`, `buildScene` + `getSceneLatexLabels` |
| `theorem-proof` | `fastgeo` | `TheoremProofKinetic`, `TheoremProofBlueprint` | `shapeLayer`, `markLayer`, `labelLayer` đồng bộ với `StepContext` (`stepIndex`), `project3D` cho hình 3D |
| `algorithm-trace` | `fastgraph` | `AlgorithmTraceKinetic`, `AlgorithmTraceBlueprint` | `dijkstra`, `solveMST`, `colorGraph` sinh `AlgorithmTraceFrame[]` + `buildScene` |
| `data-story-chart` | `faststats` | `DataStoryChartKinetic`, `DataStoryChartBlueprint` | `statMean`, `statMedian`, `statStdDev`, `statRegression`, `chartLayer` (`histogram`, `boxplot`, `scatter`, `bar`, `line`) |

### Giai đoạn B — Mở rộng sang 4 Nhóm Slide STEM Bổ trợ trong Catalog
1. **`step-derivation` & `worked-example` (`fastcalc`):**
   - Dùng `formatSymbolicSteps` và `MathValue` (`value`, `exact`, `display`) để sinh danh sách `DerivationStep[]` / `WorkedExampleStep[]` tự động từ một biểu thức bài toán.
2. **`visual-spotlight` (`fastgeo`):**
   - Dùng `createProjector3D` + `project3D` để trình diễn hình học không gian (Oxyz / hình chóp / mặt cầu) với góc quay/chiếu cấu hình qua props.
3. **`process-framework` & `system-architecture` (`fastgraph`):**
   - Dùng `createGraph` + `analyzeGraph` / sắp xếp topo để dựng sơ đồ luồng có kiểm định cấu trúc (chu trình, bậc đỉnh, đường đi dài nhất).

### Giai đoạn C — Nâng cấp `PropsEditor`, `registry.ts` & `STEM_DEMO_DECKS` trong Catalog
1. **Khai báo `propSchema` & `SUBJECT_PRESETS_BY_PURPOSE` trong `registry.ts`:**
   - Bổ sung field chỉnh trực tiếp biểu thức `fastcalc` (`expression`, `integralRange`), preset hình `fastgeo`, danh sách cạnh `fastgraph`, và chuỗi số liệu `faststats` trong `PropsEditor`.
   - Khi người dùng nhập sai cú pháp trong `PropsEditor`, `isFast*Error` bắt lỗi ngay và hiển thị `<FastComputeErrorBox />` trên sân khấu `1280×720` mà không làm sập Catalog.
2. **Bổ sung Preset & Live Deck tương tác trong `src/catalog/data/stem-decks.ts`:**
   - Thêm ít nhất 1 bộ bài giảng mẫu (`Live Deck`) kết hợp đủ 4 gói `fastcalc` + `fastgeo` + `fastgraph` + `faststats` qua `StepContext`.

---

## 4. Lộ trình Thực thi Đề xuất (4 Bước)

- [x] **Bước 1 — Xây dựng `<FastSceneInteractive />` (`SceneIR` + KaTeX Overlay + Hit-test) & `<FastTableView />`:** *(✅ Hoàn thành — 2026-12-10)*
  - Đã tạo [`scene-helpers.ts`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/compute/scene-helpers.ts), [`FastSceneInteractive.tsx`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/compute/FastSceneInteractive.tsx) (render `SceneIR` với `motion/react`, `getSceneLatexLabels` KaTeX overlay, `hitTestScene` tooltip, `visibleLayerCount`, `useReducedMotion()`) và [`FastTableView.tsx`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/compute/FastTableView.tsx) (`Table` → `DataTableBlock`), hỗ trợ 3 style/theme và re-export qua [`compute/index.ts`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/compute/index.ts).
  - Đã bổ sung unit test trong [`compute-adapters.test.ts`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/compute/compute-adapters.test.ts) (`8/8` pass), `tsc --noEmit` và `vite build` pass.
- [x] **Bước 2 — Hoàn thiện biến thể `obsidian-kinetic` & `blueprint-studio` cho 4 nhóm chính (`function-analysis`, `theorem-proof`, `algorithm-trace`, `data-story-chart`):** *(✅ Hoàn thành — 2026-12-10)*
  - Đã bổ sung `scene: SceneIR` vào các đầu ra của [`adapters.ts`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/compute/adapters.ts).
  - Đã tích hợp `<FastSceneInteractive />` + `<FastComputeErrorBox />` (giữ nguyên tương thích ngược với `sampleProps` cũ) cho cả 8 biến thể:
    - `FunctionAnalysisKinetic`, `FunctionAnalysisBlueprint` (`fastCalcExpression`)
    - `TheoremProofKinetic`, `TheoremProofBlueprint` (`fastGeoPreset`, `fastGeoStepIndex`)
    - `AlgorithmTraceKinetic`, `AlgorithmTraceBlueprint` (`fastGraphDemo`, `fastGraphSource`, `fastGraphTarget`)
    - `DataStoryChartKinetic`, `DataStoryChartBlueprint` (`fastStatsValues`)
  - Đã kiểm tra `17/17` unit tests, `tsc --noEmit` và `vite build` pass.
- [x] **Bước 3 — Mở rộng sang `step-derivation`, `worked-example`, `visual-spotlight` & cập nhật `registry.ts` / `PropsEditor`:** *(✅ Hoàn thành — 2026-12-10)*
  - Đã thêm `computeFastGeo3dCube` (`createProjector3D` + `project3D`) trong [`adapters.ts`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/compute/adapters.ts) và tích hợp vào `VisualSpotlightEditorial` (`fastGeoPreset`: `'euler-line' | 'circumcircle' | 'cube-3d'`).
  - Đã tích hợp `fastCalcExpression` kèm `<FastComputeErrorBox />` vào `StepDerivationEditorial` và `WorkedExampleEditorial`.
  - Đã bổ sung `propSchema` tương ứng vào [`registry.ts`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/registry.ts) và [`registry-v2.ts`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/registry-v2.ts) (`fastCalcExpression`, `fastGeoPreset`, `fastGraphSource`/`fastGraphTarget`, `fastStatsCsv`), cùng helper `parseFastStatsCsv` trong [`scene-helpers.ts`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/compute/scene-helpers.ts) để chỉnh trực tiếp trên `Props Inspector`.
  - Đã kiểm tra `20/20` unit tests, `tsc --noEmit` và `vite build` pass.
- [x] **Bước 4 — Kiểm thử & Nghiệm thu Catalog:** *(✅ Hoàn thành — 2026-12-10)*
  - Đã bổ sung unit test cho `computeFastGeo3dCube`, `parseFastStatsCsv` và `hitTestScene` trong [`compute-adapters.test.ts`](../../js-interface-packages/Slidekit-Studio/src/slide-kit/compute/compute-adapters.test.ts).
  - Đã chạy kiểm tra sau chỉnh sửa cuối: **`23/23` unit tests pass** (`compute-adapters.test.ts`, `stem-geometry.test.ts`, `catalog-integrity.test.ts`, `catalogFilters.test.ts`), `npm run lint` (`tsc --noEmit`) **pass**, `npm run build` (`vite build`) **pass**.
  - Đã sửa ánh xạ tọa độ `toViewportPoint` trong `FastSceneInteractive`, `computeValueTable` (`fastcalc`), `shapeLayer` (`fastgeo`), và `bounds: vp.bounds` (`faststats`), rồi kiểm chứng trực quan cả 3 theme trên `http://localhost:3002/` (`FunctionAnalysisKinetic`, `TheoremProofBlueprint`, `DataStoryChartEditorial`): hiển thị chuẩn xác, `0` lỗi console, `0` lỗi HTTP.
