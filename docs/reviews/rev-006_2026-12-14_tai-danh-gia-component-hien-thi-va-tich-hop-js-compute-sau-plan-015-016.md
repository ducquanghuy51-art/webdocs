# Đánh giá `rev-006`: Tái Đánh giá Toàn diện Component Hiển thị & Tích hợp `js-compute-packages` trong `js-interface-packages` (Sau `plan-015` & `plan-016`)

**Ngày lập:** 2026-12-14  
**Phạm vi:** `@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs` và 12 gói `js-compute-packages`  
**Tiền nhiệm (Trước đó):** [rev-004](rev-004_2026-12-14_danh-gia-co-che-su-dung-va-hien-thi-js-compute-trong-js-interface-packages.md) · [rev-005](rev-005_2026-12-14_danh-gia-toan-dien-component-hien-thi-js-interface-packages.md) · [plan-015](../plans/plan-015_2026-12-14_chuan-hoa-unified-scene-view-va-fast-scene-interactive.md) · [plan-016](../plans/plan-016_2026-12-14_kien-truc-khung-chung-va-component-theo-mien-js-interface-packages.md)  
**Kế nhiệm (Tiếp theo):** [plan-017](../plans/plan-017_2026-12-14_nang-cap-tinh-khoa-hoc-va-dong-bo-sau-plan-015-016.md)

---

## 1. So sánh Đối chiếu Toàn diện: Trước (`rev-004` / `rev-005`) vs Sau (`plan-015` + `plan-016`)

| Tiêu chí | Hiện trạng tại `rev-004` / `rev-005` | Hiện trạng Sau `plan-015` & `plan-016` (GĐ 1–5) | Trạng thái |
| :--- | :--- | :--- | :--- |
| **1. `UnifiedSceneView` (`@webdocs/scene-renderer`)** | Mới hỗ trợ **9/12** primitive; thiếu `ellipse`, `path`, `curved-arrow`; `padding` và `coordinateSpace === 'screen'` xử lý chưa triệt để. | Hỗ trợ đủ **12/12** primitive (`line`, `polyline`, `polygon`, `circle`, `ellipse`, `rect`, `text`, `arrow`, `curved-arrow`, `arc`, `symbol`, `path`), `resolveScenePoint` (`world` \| `screen`), `normalizeViewportPadding` (3 định dạng) và **8/8 test pass**. | ✅ Đã giải quyết |
| **2. `FastSceneInteractive` (`slidekit-studio`)** | Tự viết `switch (prim.kind)` riêng chỉ nhận **5 primitive** (`line`, `polyline`, `circle`, `rect`, `text`), làm mất nét mũi tên/ellipse/path ở Vật lý & Hóa học. | Hợp nhất 100% về `UnifiedSceneView` (ủy quyền trực tiếp kèm `useSlideStep()` + `useReducedMotion()`), đạt đồng bộ nét vẽ với `FastSceneSvg`, `SceneIRCanvas` và `FastSceneView`. | ✅ Đã giải quyết |
| **3. Bộ Component Miền Dùng Chung (`@webdocs/domain-visuals`)** | **Chưa có** (`0` gói dùng chung); component miền chỉ tồn tại riêng trong `remotion-studio/src/libs/` (phụ thuộc `useSafeFrame()`). | Khởi tạo gói **`@webdocs/domain-visuals`** thuần React/SVG (SSR-safe, `progress = 1` mặc định, `VisualThemeTokens` WCAG AA ≥ 4.5 trên cả 8 theme) với **26 component** (Wave 1: 15 + Wave 2: 11) thuộc 5 miền + **7 pure adapters**. | ✅ Mới hoàn thành |
| **4. Kiến trúc `slidekit-studio` (Chung vs Đặc thù)** | Bị ngược: 36 primitives chung và 26 slides/môn học trộn lẫn trong `slides/` và `primitives/`, chưa có nhóm `domains/` tách biệt. | Đã tách rõ **`layouts/`** (bố cục slide thuần) và **`domains/`** (26 `Slide*` wrapper bọc `@webdocs/domain-visuals` theo `SlideTheme`), đăng ký vào `slideMdxComponents`, kết nối vào 6 slide `academic-editorial` và giữ 100% tương thích ngược. | ✅ Đã giải quyết |
| **5. Kết nối `remotion-studio`** | `src/libs/*` (136+ components) và `SceneIRCanvas` hoạt động tốt, nhưng chưa dùng chung nguồn component với Slide/Sách. | Tạo **`src/adapters/domainVisuals.tsx`** với **26 `Domain*` wrapper** đọc `useSafeFrame()` + `useVideoTheme()`, bổ sung adapter cho `fastgeneralchemistry`, `fastnuclearquantum`, `fastcalc`, `faststats`; giữ nguyên 100% export cũ (**154/154 tests pass**). | ✅ Đã giải quyết |
| **6. `mdx-book-studio` & `fastdocs`** | Chỉ có `<FastFigure>` (`SceneIR` + `fallbackSvg`), chưa có thẻ `<DomainFigure>` cho bảng biến thiên, Bohr, biểu đồ hộp, mạch điện... | Bổ sung thẻ **`<DomainFigure>`** trong `core/blocks.ts` & `compiler/parse-lesson.ts`, tạo `src/reader/domains/DomainFigureView` (tương thích `classic`/`modern`/`notebook` và `paged.css`), minh họa trong `books/fast-compute-showcase/`, đồng bộ `mdx-books 0.34.1` sang `fastdocs` (**1178 + 62 tests pass**). | ✅ Đã giải quyết |
| **7. Hợp nhất Compute Adapters** | Logic chuyển đổi dữ liệu thô phân tán ở `remotion-studio/src/adapters/jsCompute.tsx` và `slidekit-studio/src/slide-kit/compute/adapters.ts`. | Gom lõi pure adapter (`adaptVariationModelToProps`, `adaptDomainToNumberLineProps`, `adaptStatsSummaryToBoxGroup`, `adaptStatsRegressionToScatterProps`, `adaptBohrConfigToProps`, `adaptBohrLevelsToEnergyProps`, `adaptGraphTraceToTableProps`) về `@webdocs/domain-visuals/adapters`. | 🟡 Đạt 7 adapter (còn mở rộng cho 7 gói còn lại) |

---

## 2. Phân loại Kiến trúc 4 Tầng Hiển thị Hiện tại

Hệ sinh thái `js-interface-packages` hiện đã định hình rõ **4 tầng tách biệt**, phân minh giữa **hiển thị chung**, **hiển thị đặc thù môi trường**, **hiển thị đặc thù miền**, và **hiển thị từ `js-compute-packages`**:

```mermaid
flowchart TD
  C["12 gói js-compute-packages (Toán · Vật lý · Hóa học)"] --> IR["SceneIR / renderSvg / renderCanvas"]
  C --> DATA["Structured Compute Results (VariationModel, ElectronConfig, Stats...)"]

  IR --> SR["@webdocs/scene-renderer (UnifiedSceneView — 12/12 primitives)"]
  DATA --> AD["@webdocs/domain-visuals/adapters (Pure Compute Adapters)"]
  AD --> DV["@webdocs/domain-visuals (26 Pure React/SVG Domain Components)"]

  SR --> SK["slidekit-studio (:3002) — SlideShell 1280×720 (layouts/ + domains/ + FastScene*)"]
  DV --> SK

  SR --> RM["remotion-studio (:3003) — Frame Timeline (SceneIRCanvas + Domain* + src/libs/*)"]
  DV --> RM

  SR --> MB["mdx-book-studio (:3100) & fastdocs (:3000) — Sách MDX & In ấn (FastSceneView + DomainFigureView)"]
  DV --> MB
```

| Tầng | Gói / Thư mục đại diện | Trách nhiệm cốt lõi | Phụ thuộc cho phép |
| :--- | :--- | :--- | :--- |
| **Tầng 1 — Lõi Dựng hình Chung (`SceneIR` & `Domain Visuals`)** | `@webdocs/scene-renderer`, `@webdocs/domain-visuals` | Render đồ họa vector thuần React/SVG, kiểm soát viewport, `VisualThemeTokens` WCAG AA (`>= 4.5`), `progress` (`0..1`) và bộ pure compute adapters. | Chỉ `react`, `katex`, `@webdocs/scene-renderer` (không phụ thuộc Remotion, Next, SlideKit). |
| **Tầng 2 — Hiển thị Đặc thù Môi trường (Medium Shells)** | `slidekit-studio/src/slide-kit/layouts/` + `engine/`<br>`remotion-studio/src/libs/core/` + `general/`<br>`mdx-book-studio/src/reader/` + `themes/` | Quy định kích thước sân khấu (`1280×720` cho Slide; `1920×1080` theo `frame` cho Video; luồng đọc dài + `reader-gate` + `paged.css` cho Sách). | Phụ thuộc engine tương ứng (`motion/react`, `remotion`, `BookStyleContext`). |
| **Tầng 3 — Lớp Bọc Miền theo Môi trường (Domain Wrappers)** | `slidekit-studio/src/slide-kit/domains/`<br>`remotion-studio/src/adapters/domainVisuals.tsx`<br>`mdx-book-studio/src/reader/domains/` | Nối `@webdocs/domain-visuals` vào theme và vòng đời của từng môi trường (`SlideTheme`, `useSafeFrame()` + `useVideoTheme()`, `useBookStyle()`). | `@webdocs/domain-visuals` + context của từng studio. |
| **Tầng 4 — Cầu nối `js-compute-packages`** | `FastSceneSvg`, `FastSceneInteractive`, `FastSceneCanvas`, `SceneIRCanvas`, `FastSceneView`, `@webdocs/domain-visuals/adapters` | Chuyển `SceneIR` hoặc cấu trúc dữ liệu từ 12 gói Toán – Vật lý – Hóa học sang Tầng 1 và Tầng 3. | 12 gói `js-compute-packages` (build-time ở `mdx-book-studio`; runtime/Vite alias ở `slidekit-studio` và `remotion-studio`). |

---

## 3. Kiểm kê Chi tiết Từng Gói & Cơ chế Tiêu thụ `js-compute-packages`

### 3.1. `@webdocs/domain-visuals` (`js-interface-packages/domain-visuals/`)
- **Cấu trúc subpath:** `.`, `./theme`, `./math`, `./physics`, `./chemistry`, `./charts`, `./code`, `./adapters`.
- **26 Component miền thuần React/SVG (SSR-safe):**
  - **`math` (6):** `VariationTableView`, `SignTableView`, `NumberLineView`, `CoordinatePlaneView`, `GeometryCanvasView`, `GraphCanvasView`.
  - **`physics` (5):** `ForceVectorView`, `ElectricCircuitView`, `EnergyLevelView`, `RayOpticsBenchView`, `ThermoCycleDiagramView`.
  - **`chemistry` (7):** `BohrAtomView`, `OrbitalBoxView`, `EnergyProfileView`, `PeriodicTableHighlightView`, `MoleculeDiagramView`, `TitrationBenchView`, `ElectrochemicalCellView`.
  - **`charts` (5):** `BoxPlotView`, `HistogramView`, `ScatterRegressionView`, `BarChartView`, `LineChartView`.
  - **`code` (3):** `CodeWindowView`, `CodeDiffView`, `TraceTableView`.
- **Kiểm chứng:** `tsc --noEmit`, `tsc -p tsconfig.build.json` và **4/4 test** (`node --import tsx --test src/*.test.ts`) pass (bao gồm kiểm tra WCAG AA trên 8 theme, SSR `renderToStaticMarkup` cho đủ 26 component và adapter chạy thật với `fastgeneralchemistry` + `fastcalc`).

### 3.2. `slidekit-studio` (`js-interface-packages/slidekit-studio/`)
- **Hiển thị chung & Bố cục Slide (`layouts/` + `primitives/`):** 36 primitives và 16 nhóm layout thuần không gắn môn học.
- **Hiển thị Đặc thù Miền (`domains/`):** 26 component `Slide*` (`SlideVariationTable` → `SlideLineChart`), đăng ký đủ vào `slideMdxComponents` (`src/slide-kit/mdx/mdx-components.tsx`), đã gắn vào 6 slide `academic-editorial` (`FunctionAnalysisEditorial`, `PhysicsForceDiagramEditorial`, `PhysicsExperimentLabEditorial`, `ChemistryMolecularEditorial`, `ChemistryReactionEditorial`, `AlgorithmTraceEditorial`).
- **Tiêu thụ `js-compute-packages`:** `FastSceneSvg` và `FastSceneInteractive` đều gọi `UnifiedSceneView`; `FastSceneCanvas` gọi `renderCanvas`; `FastTableView` chuyển `Table` sang `DataTableBlock`; `adapters.ts` hỗ trợ đủ 12 gói.
- **Kiểm chứng:** `tsc --noEmit`, **25/25 test** (`domains`, `compute-adapters`, `catalog-integrity`, `stem-geometry`) và `vite build` đều thoát `0`.

### 3.3. `remotion-studio` (`js-interface-packages/remotion-studio/`)
- **Hiển thị chung & Đặc thù Video (`src/libs/core/` & `general/`):** `StageLayout`, `SplitFrame`, `TitleCard`, `Latex`, `KineticText`, `useSafeFrame`, `useVideoTheme`.
- **Hiển thị Đặc thù Miền:** Song song giữa **26 `Domain*` wrapper** mới (`src/adapters/domainVisuals.tsx`, nội suy `progress` qua `useSafeFrame()` + `interpolate`) và thư viện gốc **`src/libs/{math,physics,chemistry,charts,code}/`** (136+ components) để bảo toàn 100% composition cũ.
- **Tiêu thụ `js-compute-packages`:** `SceneIRCanvas` (qua `UnifiedSceneView`, kèm 8 builder cho Vật lý & Hóa học) + adapter sang `@lib/*` + 5 adapter mới sang `Domain*` (`fromFastGeneralBohrConfig`, `fromFastNuclearBohrLevels`, `fromFastCalcVariationToDomain`, `fromFastStatsBoxToDomain`, `fromFastStatsRegressionToDomain`).
- **Kiểm chứng:** `tsc --noEmit`, **10/10 file test (154/154 tests pass)** và `vite build` đều thoát `0`.

### 3.4. `mdx-book-studio` & `fastdocs`
- **Hiển thị Sách (`src/reader/`):** Khối học thuật MDX (`BLOCKS`), `ExerciseView`, `SolutionsTabs`, `SimulationView`, `LockedLesson` (`reader-gate`), 3 theme đọc (`classic`, `modern`, `notebook`) và `paged.css`.
- **Tiêu thụ `js-compute-packages` & Miền:**
  - **`<FastFigure>` → `FastSceneView`:** Biên dịch build-time qua `run-figure.ts` (12/12 gói), render `UnifiedSceneView` tương tác trên web và `fallbackSvg` khi in ấn.
  - **`<DomainFigure>` → `DomainFigureView`:** Thẻ MDX mới hỗ trợ đủ **26 component** trong `DOMAIN_VISUAL_COMPONENTS`, kiểm tra `domain` / `component` / JSON `data` / `width` ở build-time (`parse-lesson.ts`), render theo `useBookStyle()` và minh họa tại `books/fast-compute-showcase/ch-01-fast-compute/fast-figures-demo/lesson.mdx`.
- **Kiểm chứng:** `mdx-book-studio` pass `typecheck` và `vitest` (49/49 file trong GĐ 4; 4/4 file trọng tâm với 58/58 tests trong nghiệm thu GĐ 5); đồng bộ `mdx-books 0.34.1` sang `fastdocs`; `fastdocs` pass `typecheck`, **11/11 file (62/62 tests)** và `next build`.

---

## 4. Các Điểm Cần Cải thiện Tiếp theo để Tăng Tính Khoa học, Chính xác & Đồng bộ Sâu

Dù kiến trúc khung chung đã hoàn chỉnh qua `plan-015` và `plan-016`, qua rà soát trực tiếp mã nguồn vừa triển khai vẫn còn **7 điểm cải thiện giá trị cao** (sắp theo mức độ ưu tiên):

### 1. [P0 — Kỹ thuật SVG] Chống trùng ID `<defs>` / `<marker>` trong `@webdocs/domain-visuals`
- **Hiện trạng quan sát được:** Một số SVG trong `@webdocs/domain-visuals` đang dùng ID tĩnh cố định:
  - `vt-arrow` (`VariationTableView`)
  - `fv-arrow` (`ForceVectorView`)
  - `el-arrow` (`EnergyLevelView`)
  - `gc-arrow` (`GraphCanvasView`)
- **Hệ quả khoa học & hiển thị:** Khi một bài học trong `mdx-book-studio` hoặc một slide đặt **2 hình cùng loại với 2 theme/màu khác nhau** trên cùng 1 DOM (ví dụ 2 `VariationTableView` hoặc 2 `ForceVectorView`), trình duyệt sẽ tham chiếu nhầm `<marker id="...">` của hình đầu tiên; tương tự lỗi từng gặp ở `remotion-studio` trước đây (và đã có contract test cấm raw `useId` / trùng SVG defs ID ở `remotion-studio`).
- **Cách khắc phục:** Sinh ID duy nhất theo từng instance (nhận prop `idPrefix?: string` hoặc dùng `useId().replace(/:/g, '')`), bảo đảm an toàn tuyệt đối khi nhúng nhiều hình trên cùng 1 trang sách/slide.

### 2. [P0 — Kiểm định Schema] Kiểm tra Schema chi tiết theo từng Component cho `<DomainFigure>` tại build-time
- **Hiện trạng quan sát được:** `parse-lesson.ts` hiện kiểm tra đúng `domain`, tên `component`, `width > 0` và `data` là JSON object, nhưng **chưa kiểm tra các trường bắt buộc bên trong `data` của từng component** (ví dụ `<DomainFigure domain="chemistry" component="BohrAtomView" data='{"symbol":"Mg"}' ... />` thiếu `shells` và `atomicNumber` vẫn qua được bước biên dịch và chỉ lỗi/trống khi render).
- **Hệ quả:** Vi phạm nguyên tắc "nội dung sai làm build dừng và báo `tệp:dòng:cột`" của `mdx-book-studio/AGENTS.md` §4.
- **Cách khắc phục:** Xuất bảng mô tả schema nhẹ (required keys + kiểu dữ liệu cơ bản) cho 26 component từ `@webdocs/domain-visuals` (hoặc module validation riêng không kéo React vào `compiler`) để `parse-lesson.ts` báo lỗi chính xác từng trường bị thiếu ngay khi chạy `book:check` / `compileBook`.

### 3. [P1 — Chuẩn hóa Ký hiệu Khoa học] Hỗ trợ KaTeX trong `@webdocs/domain-visuals` (Toán – Lý – Hóa)
- **Hiện trạng quan sát được:** Các component trong `@webdocs/domain-visuals` hiện render nhãn trục, giá trị cực trị, $\Delta H$, $E_a$, $R^2$ bằng thẻ `<text>` SVG với ký tự Unicode (`-∞`, `+∞`, `f'(x)`, `R²`, `ΔH`), chưa có lớp phủ KaTeX (`dom-overlay` hoặc `svg-foreign-object`) như `UnifiedSceneView` và `remotion-studio/src/libs/*`.
- **Hệ quả:** Với phân số phức tạp (`\frac{-b}{2a}`, `\sqrt{2}`), chỉ số dưới/trên hóa học (`\mathrm{CH_3Br}`, `\mathrm{SO_4^{2-}}`), hoặc tích phân, chữ Unicode không đạt chuẩn trình bày SGK/chuyên khảo và chưa đồng nhất với `remotion-studio/AGENTS.md` §3.
- **Cách khắc phục:** Bổ sung tùy chọn `latexMode?: 'none' | 'dom-overlay' | 'svg-foreign-object'` (mặc định `'none'` để giữ nguyên tương thích SSR gọn nhẹ cho `data='...'` đơn giản, bật KaTeX khi nhãn chứa LaTeX hoặc truyền từ studio).

### 4. [P1 — Đồng bộ Compute 12/12] Hoàn thiện Compute Adapters đủ 12/12 gói & Cầu nối Build-time cho `<DomainFigure>`
- **Hiện trạng quan sát được:**
  - `@webdocs/domain-visuals/adapters` mới có **7 adapter** phủ 5/12 gói (`fastcalc`, `faststats`, `fastgeneralchemistry`, `fastnuclearquantum`, `fastgraph`). **7 gói còn lại** (`fastgeo`, `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`) hiện đi qua `SceneIR` (`UnifiedSceneView`) nhưng chưa có adapter sang các component Wave 2 tương ứng (`GeometryCanvasView`, `ThermoCycleDiagramView`, `MoleculeDiagramView`, `TitrationBenchView`, `ElectrochemicalCellView`).
  - Trong `mdx-book-studio`, `<DomainFigure>` hiện chỉ nhận JSON tĩnh `data='...'`; tác giả sách chưa thể viết `<DomainFigure domain="math" component="VariationTableView" engine="fastcalc" src="./var.fig.ts" />` để chạy tính toán build-time tự động như `<FastFigure>`.
- **Cách khắc phục:** Bổ sung adapter cho 7 gói còn lại vào `@webdocs/domain-visuals/adapters`, đồng thời mở rộng `<DomainFigure>` hỗ trợ `engine` + `src` (tùy chọn thay cho `data`) qua `run-figure.ts` để dữ liệu khoa học luôn được tính bởi `js-compute-packages` thay vì gõ tay JSON.

### 5. [P1 — Đồng bộ `slidekit-studio`] Phủ `domains/*` cho đủ 3 phong cách (`obsidian-kinetic`, `blueprint-studio`) & `StepContext`
- **Hiện trạng quan sát được:** Trong `slidekit-studio`, mới có **6 slide `academic-editorial`** nhận props từ `domains/*`; 12 variant còn lại (`obsidian-kinetic` và `blueprint-studio` của 6 purpose môn học) chưa tích hợp `domains/*`, và các `Slide*` wrapper hiện truyền cứng `progress={1}` chưa kết nối tùy chọn `stepReveal` với `useSlideStep()`.
- **Cách khắc phục:** Mở rộng props tùy chọn `domains/*` sang cả 12 variant `obsidian-kinetic` & `blueprint-studio` và thêm prop `animateOnStep?: boolean` đọc `useSlideStep()` (tôn trọng `printMode` và `useReducedMotion()`).

### 6. [P2 — Giảm Trùng lặp Code] Hội tụ dần `remotion-studio/src/libs/*` với `@webdocs/domain-visuals`
- **Hiện trạng quan sát được:** `remotion-studio` hiện tồn tại song song `src/libs/*` (136+ component tự vẽ SVG) và `src/adapters/domainVisuals.tsx` (26 `Domain*` wrapper). Một số logic bố cục (như `VariationTable`, `SignTable`, `BohrAtom`, `BoxPlotChart`) vẫn đang nằm trùng ở hai nơi.
- **Cách khắc phục:** Chọn các component có cấu trúc ổn định (như `BohrAtom`, `EnergyProfile`, `BoxPlotChart`, `CodeDiff`) để chuyển phần lõi vẽ SVG sang ủy quyền cho `@webdocs/domain-visuals` (giữ nguyên wrapper animation + KaTeX của `remotion-studio`), đồng thời đăng ký nhóm `DomainVisuals` vào `src/showcase/registry.tsx` để xem trực tiếp trên Showcase `:3003`.

### 7. [P2 — Kiểm chứng Tự động Liên Tầng] Visual Parity Test (`UnifiedSceneView` vs `renderSvg`) & Test `FastSceneCanvas`
- **Hiện trạng quan sát được:** Khoảng trống từng nêu ở `rev-004` §4.A.3 và `rev-005` §3 chưa có test tự động:
  - Chưa có test so sánh cấu trúc phần tử SVG giữa `UnifiedSceneView` và `renderSvg()` cho cả 12 gói `js-compute-packages`.
  - `FastSceneCanvas` (`slidekit-studio`) chưa có unit test với mock `Canvas2DContextLike` trong `compute-adapters.test.ts`.
- **Cách khắc phục:** Bổ sung 1 test parity trong `@webdocs/scene-renderer` (đối chiếu số lượng primitive/shape giữa `SceneIR` 12 gói và DOM SVG sinh ra) và 1 test cho `FastSceneCanvas` trong `slidekit-studio`.

---

## 5. Đề xuất Thứ tự Triển khai (Gợi ý `plan-017` nếu tiếp tục)

1. **Đợt 1 (An toàn DOM & Schema — P0):** Khử trùng ID SVG `<defs>`/`<marker>` trong `@webdocs/domain-visuals` + thêm schema validation từng component cho `<DomainFigure>` tại `mdx-book-studio/src/compiler/parse-lesson.ts`.
2. **Đợt 2 (Chuẩn Khoa học & Compute 12/12 — P1):** Bổ sung KaTeX overlay tùy chọn cho `@webdocs/domain-visuals`, hoàn thiện adapter cho 7 gói compute còn lại và hỗ trợ `<DomainFigure engine="..." src="..." />` ở build-time.
3. **Đợt 3 (Đồng bộ Studio & Kiểm chứng Parity — P1/P2):** Phủ `domains/*` cho `obsidian-kinetic` & `blueprint-studio` ở `slidekit-studio`, đưa `Domain*` vào Showcase `remotion-studio`, và thêm Visual Parity Test + `FastSceneCanvas` test.
