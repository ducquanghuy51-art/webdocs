# Kế hoạch `plan-016`: Bộ Khung Hiển thị Chung & Component Đặc thù Theo Miền cho Toàn Hệ `js-interface-packages`

**Trạng thái:** ✅ Hoàn thành (GĐ 1–5)  
**Ngày lập:** 2026-12-14  
**Tiền nhiệm (Trước đó):** [rev-005](../reviews/rev-005_2026-12-14_danh-gia-toan-dien-component-hien-thi-js-interface-packages.md) · [plan-015](plan-015_2026-12-14_chuan-hoa-unified-scene-view-va-fast-scene-interactive.md)  
**Kế nhiệm (Tiếp theo):** *(Chưa có)*  
**Phạm vi:** `js-interface-packages/` (`scene-renderer/`, gói mới `domain-visuals/`, `slidekit-studio/`, `remotion-studio/`, `mdx-book-studio/`) và `fastdocs/`

---

## 1. Chẩn đoán Kiến trúc & Nguyên nhân "Bị Ngược" ở `slidekit-studio`

Từ kết quả kiểm kê tại [rev-005](../reviews/rev-005_2026-12-14_danh-gia-toan-dien-component-hien-thi-js-interface-packages.md), mỗi gói `js-interface-packages` hiện có một thế mạnh riêng, nhưng **cách phân lớp giữa hiển thị chung và hiển thị theo miền đang chưa đồng bộ**:

1. **Cách tư duy chuẩn ở `remotion-studio` (Đúng chiều — Bottom-up theo Miền):**
   - **Lớp Vỏ Môi trường (Medium Shell):** `core/` + `general/` lo bố cục video (`StageLayout`, `SplitFrame`, `TitleCard`, `useSafeFrame`, `Fade`, `Latex`).
   - **Lớp Component Miền (Domain Visuals):** `math/` (54+), `physics/` (29), `chemistry/` (17), `charts/` (23), `code/` (13) — mỗi miền là một bộ linh kiện trực quan độc lập, có thể lắp ghép vào bất kỳ bố cục nào.
   - **Lớp Lắp ghép (`examples/`):** Kết hợp Shell + Domain Visuals + `js-compute-packages`.
2. **Cách tổ chức đang "bị ngược" ở `slidekit-studio`:**
   - Thư mục `primitives/` đang trộn lẫn **khung bố cục slide** (`BentoShowcaseGrid`, `MarginaliaLayout`, `BeforeAfterCompare`) với **widget dữ liệu chung** (`BarChartBlock`, `DataTableBlock`), và **không có lớp component theo miền** (`math`, `physics`, `chemistry`, `code`).
   - Ngược lại, thư mục `slides/` lại trộn lẫn **bố cục sư phạm chung** (`lesson-intro`, `split-comparison`, `timeline-evolution`) với **mẫu slide đặc thù môn học** (`chemistry-molecular`, `chemistry-reaction`, `physics-experiment-lab`, `physics-force-diagram`, `function-analysis`, `algorithm-trace`). Hệ quả là các hình vẽ chuyên ngành bị "nhốt" trong từng template slide toàn màn hình, không tái sử dụng được như linh kiện độc lập.
3. **Khoảng trống ở `mdx-book-studio`:**
   - Rất mạnh về **vỏ sách học thuật** (`Definition`, `Theorem`, `ExerciseView`, `SolutionsTabs`, `reader-gate`, `paged.css`, `SimulationView`), nhưng ngoài `<FastFigure>` (`SceneIR`), sách chưa có bộ **component đặc thù theo miền** (như bảng biến thiên, bảng xét dấu, mạch điện, cấu tạo nguyên tử, biểu đồ thống kê chuẩn) dùng chung ngôn ngữ hiển thị với Slide và Video.

---

## 2. Kiến trúc Mục tiêu: Bộ Khung Chung 4 Tầng (Tận dụng Điểm mạnh & Giữ Nguyên Đặc thù)

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ TẦNG 3: 3 ỨNG DỤNG CHUYÊN BIỆT (Giữ nguyên đặc thù từng đầu ra)              │
│  • slidekit-studio  : Slide 1280×720, Layouts, StepContext, 32T / 42A        │
│  • remotion-studio  : Video 1920×1080 / 9:16, Timeline, useSafeFrame()       │
│  • mdx-book-studio  : Sách MDX, Exercise/Solutions, reader-gate, paged.css   │
├──────────────────────────────────────────────────────────────────────────────┤
│ TẦNG 2: @webdocs/domain-visuals (MỚI — Kho Component Miền Thuần, Không phụ   │
│         thuộc Remotion/SlideKit/Next, nhận progress = 1 & VisualThemeTokens) │
│  • math/      (VariationTable, SignTable, NumberLine, CoordinatePlane, ...)  │
│  • physics/   (ElectricCircuit, ForceVector, EnergyLevelDiagram, ...)        │
│  • chemistry/ (BohrAtom, OrbitalDiagram, MoleculeDiagram, TitrationBench...) │
│  • charts/    (BarChart, BoxPlotChart, HistogramChart, ScatterRegression...) │
│  • code/      (CodeWindow, CodeDiff, ExecutionWatchPanel, TraceTable...)     │
│  • adapters/  (Hợp nhất adapter chuyển dữ liệu từ 12 gói js-compute)         │
├──────────────────────────────────────────────────────────────────────────────┤
│ TẦNG 1: @webdocs/scene-renderer (ĐÃ CHUẨN HÓA — Lõi vẽ SceneIR 12/12 prim)   │
│  • UnifiedSceneView, theme-bridge (8 interface ↔ 12 compute WCAG AA),        │
│    viewport, playback, latex-overlay, hit-test, fallbackSvg                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ TẦNG 0: js-compute-packages (12 gói Toán – Vật lý – Hóa học thuần TS/ESM)    │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Nguyên tắc bảo toàn đặc thù từng công cụ
- **`slidekit-studio` (chuyên Slide):** Giữ nguyên `1280×720`, 3 style (`academic-editorial`, `obsidian-kinetic`, `blueprint-studio`), `SlideDeck`, `SlideStage`, `StepContext`, 32 transitions, 42 animations, và quy tắc tách `.compute.ts` / `.interface.tsx`.
- **`remotion-studio` (chuyên Video):** Giữ nguyên `useSafeFrame()`, `Sequence`, `StageLayout`, `svg-foreign-object` KaTeX, và toàn bộ API `@lib/*` hiện có (chỉ chuyển phần lõi vẽ SVG thuần sang tiêu thụ `@webdocs/domain-visuals` để không phá vỡ 151 tests hiện có).
- **`mdx-book-studio` & `fastdocs` (chuyên Sách):** Giữ nguyên kiến trúc biên dịch build-time + `disk-cache`, `reader-gate` (`free`/`paid`), 3 theme sách (`classic`, `modern`, `notebook`), `paged.css` + `fallbackSvg` in ấn, và `SimulationView`.

---

## 3. Lộ trình Triển khai Chi tiết (5 Giai đoạn)

### Giai đoạn 1 — Thiết kế & Khởi tạo Gói Dùng Chung `@webdocs/domain-visuals` (P0) ✅
- [x] **Bước 1.1 — Khởi tạo `js-interface-packages/domain-visuals/`:**
  - Tạo `package.json` (`@webdocs/domain-visuals`), `tsconfig.build.json`, subpath exports: `./theme`, `./math`, `./physics`, `./chemistry`, `./charts`, `./code`, `./adapters`.
  - Định nghĩa hợp đồng **`VisualThemeTokens`** chung (map trực tiếp từ `UnifiedThemeResolution` của `@webdocs/scene-renderer`) và prop chuẩn **`progress?: number`** (mặc định `1` cho Slide/Sách tĩnh; nhận `0..1` từ `useSafeFrame()` cho Video).
- [x] **Bước 1.2 — Trích xuất nhóm component miền cốt lõi đầu tiên (Wave 1 — 15 component đại diện 5 miền):**
  - `math/`: `VariationTableView`, `SignTableView`, `NumberLineView` (tách lõi thuần khỏi `remotion-studio/src/libs/math/`).
  - `physics/`: `ForceVectorView`, `ElectricCircuitView`, `EnergyLevelView`.
  - `chemistry/`: `BohrAtomView`, `OrbitalBoxView`, `EnergyProfileView`.
  - `charts/`: `BoxPlotView`, `HistogramView`, `ScatterRegressionView`.
  - `code/`: `CodeWindowView`, `CodeDiffView`, `TraceTableView`.
- [x] **Bước 1.3 — Hợp nhất bộ Compute Adapters (`@webdocs/domain-visuals/adapters`):**
  - Gom các adapter thuần (không phụ thuộc React/Remotion) từ `remotion-studio/src/adapters/jsCompute.tsx` và `slidekit-studio/src/slide-kit/compute/adapters.ts` về 1 nguồn chung cho đủ 12 gói Toán – Vật lý – Hóa học.
  - Viết unit test (SSR-safe `renderToStaticMarkup` + WCAG AA contrast) và build `dist/`.

---

### Giai đoạn 2 — Tái cấu trúc Đúng Chiều & Bổ sung Component Miền cho `slidekit-studio` (P0) ✅
- [x] **Bước 2.1 — Tách rõ Slide Shell/Layouts vs Domain Components (Sửa điểm "bị ngược"):**
  - Tổ chức rõ 2 nhóm export trong `src/slide-kit/`:
    - **`layouts/` (Hiển thị đặc thù Slide):** Khung bố cục slide thuần (`LessonIntro`, `SplitComparison`, `VisualSpotlight`, `StepDerivation`, `PillarGrid`, `TimelineEvolution`, `BentoShowcaseGrid`, `MarginaliaLayout`, `BeforeAfterCompare`, `QuotePullBlock`, `CalloutBox`...) — không gắn cứng môn học.
    - **`domains/` (Component đặc thù theo Miền):** `domains/math`, `domains/physics`, `domains/chemistry`, `domains/charts`, `domains/code` — bọc `@webdocs/domain-visuals` với `SlideTheme` + `StepContext` + `UnifiedSceneView`.
  - Giữ **re-export tương thích ngược** ở `primitives/` và `slides/` (có chú thích `@deprecated` nội bộ nếu cần) để 100% Live Deck và Slide Catalog hiện tại không bị gãy.
- [x] **Bước 2.2 — Nâng cấp các mẫu slide môn học dùng `domains/`:**
  - Cho `function-analysis`, `algorithm-trace`, `physics-force-diagram`, `physics-experiment-lab`, `chemistry-molecular`, `chemistry-reaction` tiêu thụ component từ `domains/*` thay vì vẽ SVG/JSX thủ công rải rác.
- [x] **Bước 2.3 — Kiểm chứng `slidekit-studio`:**
  - Chạy `npm.cmd run lint`, toàn bộ test `src/slide-kit/**/*.test.ts`, và `npm.cmd run build`.

---

### Giai đoạn 3 — Kết nối `remotion-studio` với `@webdocs/domain-visuals` (P1) ✅
- [x] **Bước 3.1 — Chuyển các component Wave 1 trong `remotion-studio/src/libs/` sang bọc `@webdocs/domain-visuals`:**
  - Mỗi component trong `@lib/{math,physics,chemistry,charts,code}` đọc `useSafeFrame()` + `useVideoTheme()`, tính `progress` theo frame rồi gọi component thuần tương ứng của `@webdocs/domain-visuals`.
  - Giữ nguyên 100% tên export và props cũ để toàn bộ 151 tests (`contracts.test.tsx`, `variationTableAudit.test.tsx`, `signTableAudit.test.tsx`, `jsCompute.test.tsx`) tiếp tục pass.
- [x] **Bước 3.2 — Bổ sung adapter Hóa học & Vật lý từ `js-compute-packages` sang `@lib/chemistry` và `@lib/physics`:**
  - Kết nối kết quả tính toán từ 4 gói Hóa học & 4 gói Vật lý sang các component miền (`BohrAtom`, `EnergyProfile`, `TitrationBench`, `ElectricCircuit`, `EnergyLevelDiagram`) song song với `SceneIRCanvas`.
- [x] **Bước 3.3 — Kiểm chứng `remotion-studio`:**
  - Chạy `npm.cmd run lint`, `npm.cmd test` (100% pass), `npm.cmd run build`.

---

### Giai đoạn 4 — Bổ sung Component Miền cho `mdx-book-studio` & Đồng bộ `fastdocs` (P1) ✅
- [x] **Bước 4.1 — Tạo hệ thống Domain Visual Blocks cho Sách MDX:**
  - Trong `mdx-book-studio/src/reader/domains/`, xây dựng lớp bọc cho `@webdocs/domain-visuals` gắn với `useBookStyle()` (`classic`, `modern`, `notebook`) và tương thích in ấn `paged.css`.
  - Bổ sung thẻ MDX chuẩn (vd. `<DomainFigure domain="math|physics|chemistry|charts|code" component="..." data={...} />` hoặc mở rộng `<FastFigure>` hỗ trợ `view="scene" | "domain"`) có kiểm tra schema build-time và `reader-gate` đầy đủ.
- [x] **Bước 4.2 — Minh họa trên sách mẫu `books/fast-compute-showcase/`:**
  - Thêm ví dụ bảng biến thiên (`VariationTableView`), sơ đồ nguyên tử (`BohrAtomView`), biểu đồ hộp (`BoxPlotView`) dùng chung từ `@webdocs/domain-visuals`.
  - Cập nhật `compile-baseline.json`, chạy `npm.cmd run check` và `node scripts/sync-mdx-books.mjs --force` sang `fastdocs`.
- [x] **Bước 4.3 — Kiểm chứng `fastdocs`:**
  - Chạy `typecheck`, `vitest`, `next build` tại `fastdocs/`.

---

### Giai đoạn 5 — Mở rộng Wave 2 (Phủ Toàn bộ Miền) & Nghiệm thu Liên Dự án (P2) ✅
- [x] **Bước 5.1 — Tiếp tục trích xuất Wave 2 các component miền giàu giá trị nhất từ `remotion-studio` sang `@webdocs/domain-visuals`:**
  - Ưu tiên theo tần suất dùng chung trên Slide + Sách + Video: `CoordinatePlane`, `GeometryCanvas`, `GraphCanvas`, `PeriodicTableHighlight`, `MoleculeDiagram`, `TitrationBench`, `ElectrochemicalCell`, `RayOpticsBench`, `ThermoCycleDiagram`, `BarChart`, `LineChart`.
- [x] **Bước 5.2 — Nghiệm thu toàn hệ thống:**
  - Chạy kiểm thử toàn bộ `@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs` và cập nhật trạng thái `plan-016` + [docs/plans/README.md](README.md).
