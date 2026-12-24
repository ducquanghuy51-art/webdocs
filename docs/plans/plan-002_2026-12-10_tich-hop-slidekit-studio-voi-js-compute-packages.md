# Kế hoạch Tích hợp `Slidekit-Studio` với `js-compute-packages`

- **Mã kế hoạch:** `plan-002`
- **Ngày lập:** `2026-12-10`
- **Trạng thái:** ✅ **Hoàn thành** 4 bước (2026-12-10) — đã kiểm chứng 15/15 unit tests, `tsc --noEmit` và `vite build` pass.
- **Phạm vi:** Chỉ kết hợp `Slidekit-Studio` (`https://github.com/ducquanghuy51-art/Slidekit-Studio`) với `js-compute-packages` (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`). Tạm chưa tích hợp với `mdx-book` và `fastdocs` (cập nhật phạm vi so với [`plan-001`](plan-001_2026-12-10_tich-hop-slidekit-studio-vao-webdocs.md)).

---

## 1. Mục tiêu & Nguyên tắc Ranh giới Kiến trúc

### 1.1. Mục tiêu
Biến `Slidekit-Studio` (`src/slide-kit/` + `src/catalog/`) thành lớp trình diễn slide tương tác `1280×720` cho các bài toán Toán/STEM sử dụng trực tiếp nhân tính toán và đồ họa `SceneIR` của 4 thư viện `js-compute-packages` (`fastcalc`, `fastgeo`, `fastgraph`, `faststats` phiên bản `2.0.0`).

### 1.2. Nguyên tắc bắt buộc giữa 2 dự án
1. **Giữ `js-compute-packages` thuần túy 100% (`js-compute-packages/AGENTS.md`):**
   - Không thêm bất kỳ phụ thuộc React, DOM, Tailwind hay `Slidekit-Studio` vào `fastcalc-ver-2`, `fastgeo-ver-2`, `fastgraph-ver-2`, `faststats-ver-2`.
   - Mọi tính toán và dựng hình chỉ đi qua public `exports` chuẩn của từng gói: `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`.
2. **Giữ `src/slide-kit/` độc lập và thuần Client (`Slidekit-Studio/AGENTS.md`):**
   - Toàn bộ mã kết nối nằm ở phía `Slidekit-Studio` (đặt trong một tầng adapter riêng như `src/slide-kit/compute/`), có `'use client';` ở dòng đầu, không dùng Node API (`fs`, `path`).
   - Không import từ `src/catalog/` vào `src/slide-kit/`.
   - Giữ đúng hợp đồng sân khấu `1280×720` (`SlideStage`) và cấu trúc `(purpose, style)` độc lập.

---

## 2. Bản đồ Tích hợp Chi tiết theo 4 Gói `js-compute-packages`

### 2.1. `fastcalc` ↔ Khảo sát hàm số & Biến đổi từng bước
- **Nhóm slide đích trong `Slidekit-Studio`:**
  - `src/slide-kit/slides/function-analysis/`
  - `src/slide-kit/slides/step-derivation/`
  - `src/slide-kit/slides/worked-example/`
  - `src/slide-kit/slides/stem-geometry.ts` (`evaluateFunctionPreset`, `sampleFunctionCurve`)
- **API `fastcalc` sử dụng:**
  - Tính toán: `createFunction`, `evalMathExpr`, `computeDomain`, `computeIntegral`, `computeTaylor`, `computeLimit`, `formatSymbolicSteps`.
  - Đồ họa: `buildPlotScene` (`fastcalc/ir`) → `renderSvg` (`fastcalc/svg`) hoặc `renderCanvas` (`fastcalc/canvas`).
- **Cách kết hợp:**
  - Tạo adapter chuyển biểu thức hàm từ props của `function-analysis` sang `fastcalc` để tự động tìm tập xác định, cực trị, điểm đặc biệt và sinh SVG đồ thị sắc nét theo kích thước ô trên `1280×720`.
  - Dùng `formatSymbolicSteps` để đổ dữ liệu tự động vào `DerivationStep[]` của `step-derivation` và `worked-example`, đồng bộ với `StepProvider` (`Step 1 → 2 → 3`).

### 2.2. `fastgeo` ↔ Hình học phẳng/không gian & Chứng minh định lý
- **Nhóm slide đích trong `Slidekit-Studio`:**
  - `src/slide-kit/slides/theorem-proof/`
  - `src/slide-kit/slides/visual-spotlight/`
  - `src/slide-kit/slides/intuition-analogy/`
- **API `fastgeo` sử dụng:**
  - Dựng hình & vị từ: `createContext`, `createPoint`, `createLine`, `createCircumcenter`, `createOrthocenter`, `isCollinear`, `isConcyclic`, `assert*`.
  - Đồ họa theo lớp: `createFigure` / `buildScene`, `pointLayer`, `curveLayer`, `markLayer` (`fastgeo/ir`) → `renderSvg` (`fastgeo/svg`).
- **Cách kết hợp:**
  - Thay vì khai báo tọa độ SVG thủ công trên từng slide `theorem-proof`, cho phép truyền cấu hình hình học `fastgeo` (hoặc hàm dựng `SceneIR` theo từng bước `stepIndex`).
  - Mỗi bước bấm tiến trên `StepContext` tương ứng với việc bật thêm layer (`pointLayer`, `curveLayer`, `markLayer`) để minh họa từng bước chứng minh định lý trên slide.

### 2.3. `fastgraph` ↔ Mô phỏng thuật toán & Sơ đồ cấu trúc
- **Nhóm slide đích trong `Slidekit-Studio`:**
  - `src/slide-kit/slides/algorithm-trace/` (`AlgorithmTraceFrame`)
  - `src/slide-kit/slides/system-architecture/`
  - `src/slide-kit/slides/process-framework/`
  - `src/slide-kit/slides/stem-geometry.ts` (`resolveAlgorithmTraceFrame`)
- **API `fastgraph` sử dụng:**
  - Thuật toán: `createGraph`, `dijkstra`, `floydWarshall`, `solveMST`, `colorGraph`, `analyzeGraph`.
  - Đồ họa: `buildGraphScene` (`fastgraph/ir`) → `renderSvg` (`fastgraph/svg`).
- **Cách kết hợp:**
  - Sinh chuỗi `AlgorithmTraceFrame` trực tiếp từ kết quả chạy giải thuật của `fastgraph` (trạng thái đỉnh đã thăm, cạnh đang xét, bảng khoảng cách) thay cho dữ liệu trace viết tay.
  - Kết hợp `StepContext` để người thuyết trình bước qua từng vòng lặp thuật toán ngay trên slide `algorithm-trace`.

### 2.4. `faststats` ↔ Biểu đồ dữ liệu & Thống kê
- **Nhóm slide đích trong `Slidekit-Studio`:**
  - `src/slide-kit/slides/data-story-chart/`
  - Các primitive biểu đồ trong `src/slide-kit/primitives/` (`BarChart`, `LineChart`, `DonutChart`, `ScatterPlot`)
- **API `faststats` sử dụng:**
  - Thống kê: `createRaw`, `createGrouped`, `computeSummary`, `statMean`, `statMedian`, `statSDPop`, `statPearsonR`.
  - Đồ họa & xuất dữ liệu: `buildScene` (`faststats/ir`), `renderSvg` (`faststats/svg`), `exportForPlotEngine`.
- **Cách kết hợp:**
  - Cho phép truyền raw dataset vào slide `data-story-chart`, tự tính các chỉ số tóm tắt (`mean`, `median`, `SD`, hệ số tương quan `r`) để hiển thị thẻ KPI/callout đi kèm biểu đồ do `faststats` dựng.

---

## 3. Đồng bộ Giao diện, Theme & Xử lý Lỗi

1. **Ánh xạ Theme giữa `slide-kit` và `fast*/themes`:**
   - Mỗi style của `slide-kit` (`academic-editorial`, `obsidian-kinetic`, `swiss-grid`, `paper-blueprint`, ...) được ánh xạ sang một `ThemeSpec` qua `defineTheme` / `resolveTheme` (`./themes`).
   - Bảo đảm màu nền SVG trong suốt hoặc khớp surface của slide, đồng thời kiểm định `contrastRatio >= 4.5` (WCAG AA) cho nhãn, trục tọa độ và đường nét.
2. **Wrapper hiển thị chung trong `src/slide-kit/compute/`:**
   - **`<FastSceneSvg />`:** Nhận `SceneIR` (hoặc chuỗi SVG từ `renderSvg`), chuẩn hóa `viewBox` và co giãn sạch trong khung `1280×720` (không tràn container).
   - **`<FastSceneCanvas />`:** Bọc `renderCanvas(ctx2d, scene, opts)` với `devicePixelRatio` và `ResizeObserver` khi cần hiệu năng cao.
   - **Bắt lỗi an toàn:** Dùng `isFastCalcError`, `isFastGeoError`, `isFastGraphError`, `isFastStatsError` (`./errors`) để hiển thị khung báo lỗi gọn trong slide/Catalog khi biểu thức hoặc dữ liệu đầu vào không hợp lệ, tránh làm sập toàn bộ `SlideDeck`.

---

## 4. Lộ trình Thực thi (4 Bước)

- [x] **Bước 1 — Đưa `Slidekit-Studio` vào `webdocs` & Tách cổng:** *(✅ Hoàn thành — 2026-12-10)*
  - Đặt `Slidekit-Studio` tại `js-interface-packages/Slidekit-Studio/`.
  - Đổi cổng dev của `Slidekit-Studio` Catalog từ `3000` sang `3002` trong `package.json`.
  - Cài dependencies (`npm install --legacy-peer-deps`) và xác nhận `npm run lint` + `npm run build` chạy sạch.
- [x] **Bước 2 — Kết nối phụ thuộc với `js-compute-packages`:** *(✅ Hoàn thành — 2026-12-10)*
  - Build sẵn `dist/` của 4 gói trong `js-compute-packages` (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`).
  - Khai báo `fastcalc`, `fastgeo`, `fastgraph`, `faststats` (`file:../../js-compute-packages/*-ver-2`) trong `Slidekit-Studio/package.json`.
- [x] **Bước 3 — Xây dựng `src/slide-kit/compute/` & Nối 4 nhóm Slide STEM:** *(✅ Hoàn thành — 2026-12-10)*
  - Viết `theme-mapper.ts` (ánh xạ `academic-editorial` / `obsidian-kinetic` / `blueprint-studio` sang `manuscript-parchment` / `obsidian-glass` / `blueprint-cad`, đạt WCAG AA >= 4.5), `FastSceneSvg.tsx`, `FastSceneCanvas.tsx`, `error-boundary.tsx` (`isAnyFastError`), và `adapters.ts` (`computeFastCalcPlot`, `computeFastGeoFigure`, `computeFastGraphTrace`, `computeFastStatsSummary`), re-export tại `src/slide-kit/index.ts`.
  - Tích hợp vào 4 nhóm slide trọng tâm (giữ tương thích ngược với props cũ): `FunctionAnalysisEditorial`, `TheoremProofEditorial`, `AlgorithmTraceEditorial`, `DataStoryChartEditorial`.
- [x] **Bước 4 — Kiểm thử & Trình diễn trong Catalog:** *(✅ Hoàn thành — 2026-12-10)*
  - Thêm bộ kiểm thử `src/slide-kit/compute/compute-adapters.test.ts` (6 test mới cho theme contrast, 4 adapters, và error guard).
  - Chạy kiểm tra đạt 100%: `15/15` unit tests (`compute-adapters.test.ts`, `stem-geometry.test.ts`, `catalog-integrity.test.ts`), `npm run lint` (`tsc --noEmit`), và `npm run build` (`vite build`).

---

## 5. Điểm cần Chủ dự án xác nhận trước khi thực thi

1. **Vị trí thư mục của `Slidekit-Studio`:** Đặt tại `js-interface-packages/Slidekit-Studio/` hay một thư mục khác?
2. **Cách liên kết gói `fast*`:** Dùng đường dẫn local `file:../../js-compute-packages/*-ver-2` (cập nhật ngay khi build `dist/`) hay đóng gói `.tgz` vào `vendor/`?
3. **Cổng dev cho `Slidekit-Studio` Catalog:** Có dùng cổng `3002` không?
