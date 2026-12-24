# Kế hoạch `plan-017`: Nâng cấp Tính Khoa học, An toàn DOM & Đồng bộ Sâu 12/12 `js-compute-packages` trong `js-interface-packages`

**Ngày lập:** 2026-12-14  
**Trạng thái:** ✅ Hoàn thành (GĐ 1–3)  
**Phạm vi:** `@webdocs/domain-visuals`, `@webdocs/scene-renderer`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`  
**Tiền nhiệm (Trước đó):** [rev-006](../reviews/rev-006_2026-12-14_tai-danh-gia-component-hien-thi-va-tich-hop-js-compute-sau-plan-015-016.md) · [plan-016](plan-016_2026-12-14_kien-truc-khung-chung-va-component-theo-mien-js-interface-packages.md)  
**Kế nhiệm (Tiếp theo):** —

---

## 1. Mục tiêu Cốt lõi

Giải quyết triệt để **7 điểm cải thiện** được chỉ ra trong [rev-006](../reviews/rev-006_2026-12-14_tai-danh-gia-component-hien-thi-va-tich-hop-js-compute-sau-plan-015-016.md) (Mục 4 & 5) nhằm nâng cao tính khoa học, an toàn DOM khi nhúng nhiều hình trên cùng trang, độ chặt kiểm định ở build-time và độ đồng bộ 12/12 gói `js-compute-packages` trên cả 3 studio (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`/`fastdocs`).

---

## 2. Lộ trình Triển khai Chi tiết (3 Giai đoạn)

### Giai đoạn 1 — An toàn DOM SVG & Kiểm định Schema `<DomainFigure>` (P0) ✅
- [x] **Bước 1.1 — Khử trùng ID `<defs>` / `<marker>` trong `@webdocs/domain-visuals`:**
  - Thay các ID hardcode (`vt-arrow`, `fv-arrow`, `el-arrow`, `gc-arrow`) trong `VariationTableView`, `ForceVectorView`, `EnergyLevelView`, `GraphCanvasView` bằng ID duy nhất theo instance (`idPrefix?: string` hoặc `useId().replace(/:/g, '')`).
  - Viết unit test render 2 instance cùng loại trên cùng DOM để xác nhận không trùng `id` và `markerEnd="url(#...)"` trỏ đúng instance.
- [x] **Bước 1.2 — Thêm Schema Kiểm định từng Component cho `<DomainFigure>`:**
  - Tạo `@webdocs/domain-visuals/schemas` (thuần TypeScript, không kéo React) định nghĩa các trường bắt buộc và kiểu dữ liệu cơ bản cho đủ **26 component**.
  - Nối vào `mdx-book-studio/src/compiler/parse-lesson.ts` để báo lỗi chính xác từng trường bị thiếu/sai kiểu ngay tại `tệp:dòng:cột` khi chạy `book:check` / `compileBook`.
- [x] **Bước 1.3 — Kiểm chứng Đợt 1:**
  - Chạy `npm.cmd run lint`, `npm.cmd run build`, `npm.cmd test` tại `domain-visuals/` và `typecheck` + `vitest run tests/domain-figure.test.tsx tests/architecture.test.ts` tại `mdx-book-studio/`.

---

### Giai đoạn 2 — Chuẩn Ký hiệu Khoa học KaTeX & Hoàn thiện Compute 12/12 (P1) ✅
- [x] **Bước 2.1 — Hỗ trợ KaTeX tùy chọn trong `@webdocs/domain-visuals`:**
  - Thêm prop `latexMode?: 'none' | 'dom-overlay' | 'svg-foreign-object'` (mặc định `'none'` giữ tương thích ngược SSR gọn nhẹ) và helper `MathLabel` dùng `katex` (`trust: false`) cho các component nhiều ký hiệu toán–lý–hóa (`VariationTableView`, `SignTableView`, `EnergyLevelView`, `EnergyProfileView`).
- [x] **Bước 2.2 — Phủ đủ 12/12 Compute Adapters trong `@webdocs/domain-visuals/adapters`:**
  - Bổ sung adapter thuần cho **7 gói còn lại**: `fastgeo` → `GeometryCanvasView`, `fastmechanicdynamics` → `ForceVectorView`, `fastthermodynamics` → `ThermoCycleDiagramView`, `fastelectromagnetics` → `ElectricCircuitView`, `fastinorganicchemistry` & `fastorganicchemistry` → `MoleculeDiagramView`, `fastappliedchemistry` → `TitrationBenchView` / `ElectrochemicalCellView`.
- [x] **Bước 2.3 — Cầu nối Compute Build-time cho `<DomainFigure>` (`mdx-book-studio` & `fastdocs`):**
  - Mở rộng `<DomainFigure>` trong `src/core/blocks.ts`, `src/compiler/parse-lesson.ts` và `src/compiler/run-figure.ts` hỗ trợ thuộc tính `engine` + `src` (tùy chọn thay cho `data='...'`) để chạy tính toán thực từ `js-compute-packages` ở build-time.
  - Bổ sung ví dụ minh họa vào `books/fast-compute-showcase/`, cập nhật `compile-baseline.json`, chạy `npm.cmd run check`, đồng bộ `node scripts/sync-mdx-books.mjs --force` sang `fastdocs` và kiểm chứng `typecheck` + `vitest` + `next build` tại `fastdocs/`.

---

### Giai đoạn 3 — Đồng bộ Đầy đủ Studio & Kiểm chứng Parity Tự động (P1/P2) ✅
- [x] **Bước 3.1 — Phủ `domains/*` sang đủ 3 phong cách & `StepContext` ở `slidekit-studio`:**
  - Kết nối `domains/*` cho đủ **12 variant còn lại** (`obsidian-kinetic` và `blueprint-studio`) của 6 purpose môn học (`function-analysis`, `physics-force-diagram`, `physics-experiment-lab`, `chemistry-molecular`, `chemistry-reaction`, `algorithm-trace`).
  - Bổ sung prop `animateOnStep?: boolean` gắn `useSlideStep()` (tôn trọng `printMode` và `useReducedMotion()`) cho các `Slide*` wrapper.
- [x] **Bước 3.2 — Đưa `Domain*` vào Showcase `remotion-studio` & Hội tụ Lõi Hình học:**
  - Đăng ký nhóm `@webdocs/domain-visuals` (`Domain*`) vào `src/showcase/registry.tsx` để xem và kiểm tra trực tiếp trên Showcase `:3003`.
  - Chia sẻ lõi tính toán hình học/bố cục giữa `src/libs/*` và `@webdocs/domain-visuals` (giữ nguyên 100% export cũ và 154/154 tests pass).
- [x] **Bước 3.3 — Visual Parity Test, Test `FastSceneCanvas` & Nghiệm thu Toàn hệ thống:**
  - Trong `@webdocs/scene-renderer`: viết test đối chiếu cấu trúc phần tử SVG giữa `UnifiedSceneView` và `renderSvg()` cho đủ 12/12 gói `js-compute-packages`.
  - Trong `slidekit-studio`: bổ sung unit test cho `FastSceneCanvas` với mock `Canvas2DContextLike` trong `compute-adapters.test.ts`.
  - Nghiệm thu toàn bộ 6 gói (`@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`) và cập nhật trạng thái `plan-017` + [docs/plans/README.md](README.md).
