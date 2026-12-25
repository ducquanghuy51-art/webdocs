# Kế hoạch `plan-014`: Tích hợp 4 Gói Hóa học vào `@webdocs/scene-renderer`, Các Studio, `fastdocs` & `scripts/portal.mjs`

**Trạng thái:** ✅ Hoàn thành (GĐ 1–5)  
**Ngày lập:** 2026-12-14  
**Tiền nhiệm (Trước đó):** [plan-013](plan-013_2026-12-14_chuan-hoa-4-goi-hoa-hoc-js-compute-packages.md) · [plan-010](plan-010_2026-12-13_dong-bo-webdocs-voi-cac-goi-js-compute-moi.md)  
**Kế nhiệm (Tiếp theo):** *(Chưa có)*  
**Phạm vi:** `js-interface-packages/scene-renderer/`, `js-interface-packages/slidekit-studio/`, `js-interface-packages/remotion-studio/`, `js-interface-packages/mdx-book-studio/`, `fastdocs/`, `scripts/portal.mjs`, `docs/`

---

## 1. Bối cảnh & Mục tiêu

Sau khi hoàn tất [plan-013](plan-013_2026-12-14_chuan-hoa-4-goi-hoa-hoc-js-compute-packages.md), toàn bộ **12 gói** trong `js-compute-packages/` (4 Toán + 4 Vật lý + 4 Hóa học: `fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`) đã đạt chuẩn TypeScript strict, `12/12` lint/build/test, `JSAtlas` (581/581 Registry MWE pass, 0 stubs), và `docs-portal/`.

Kế hoạch này kế thừa khung chuẩn hóa của [plan-010](plan-010_2026-12-13_dong-bo-webdocs-voi-cac-goi-js-compute-moi.md) để mở rộng đồng bộ **4 gói Hóa học** sang các dự án giao diện, cổng đọc sách và trang chủ khởi động `scripts/portal.mjs`:

1. **`@webdocs/scene-renderer`:** Mở rộng `FAST_COMPUTE_PACKAGE_IDS` & `FastComputeDomain` (`chemistry`), kiểm chứng `SceneIR` (bao gồm `Viewport.padding` dạng mảng `[t, r, b, l]` ở `fastorganicchemistry` và object `{ top, right, bottom, left }` ở 3 gói còn lại).
2. **`slidekit-studio` (cổng `3002`):** Thêm dependencies/alias, adapter Hóa học, và Live Deck mẫu môn Hóa học.
3. **`remotion-studio` (cổng `3003`):** Thêm dependencies/alias, `jsCompute.tsx` adapter, và composition minh họa Hóa học.
4. **`mdx-book-studio` (cổng `3100`) & `fastdocs` (cổng `3000`):** Mở rộng `FAST_COMPUTE_ENGINES` & `PRESET_RUNNER`, bổ sung minh họa Hóa học vào `books/fast-compute-showcase/`, đóng gói `.tgz` và đồng bộ sang `fastdocs`.
5. **`scripts/portal.mjs` (cổng `3200`):** Cập nhật mô tả `JSAtlas` đủ 12 gói và nghiệm thu toàn hệ thống.

---

## 2. Lộ trình Triển khai Chi tiết (5 Giai đoạn)

### Giai đoạn 1 — Mở rộng `@webdocs/scene-renderer` cho 4 Gói Hóa học (P0) ✅
- [x] **Bước 1.1 — Cập nhật `js-interface-packages/scene-renderer/src/types.ts`:**
  - Đã mở rộng `FastComputeDomain = 'math' | 'physics' | 'chemistry'`, `FAST_COMPUTE_PACKAGE_IDS` và `FAST_COMPUTE_PACKAGES` lên đủ **12 gói** (thêm `fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`).
- [x] **Bước 1.2 — Chuẩn hóa `viewport.ts` với `SceneIR` Hóa học:**
  - Đã cập nhật `normalizeViewportPadding()` trong `src/viewport.ts` để hỗ trợ an toàn cả `number`, tuple `[top, right, bottom, left]` (từ `fastorganicchemistry`), và object `{ top, right, bottom, left }`.
- [x] **Bước 1.3 — Test & Build `@webdocs/scene-renderer`:**
  - Đã bổ sung test `SceneIR` thật từ cả 4 gói Hóa học vào `src/scene-renderer.test.ts`; chạy `npm.cmd run lint`, `build`, `test` tại `js-interface-packages/scene-renderer/`: **8/8 test đạt** (`exit code 0`).

---

### Giai đoạn 2 — Tích hợp 4 Gói Hóa học vào `slidekit-studio` (P1) ✅
- [x] **Bước 2.1 — Dependencies & Vite Alias:**
  - Đã thêm 4 gói Hóa học (`fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`) vào `slidekit-studio/package.json` và tạo liên kết junction trong `node_modules/`.
  - Đã mở rộng regex alias trong `slidekit-studio/vite.config.ts` cho đủ 12 gói `fast*`.
- [x] **Bước 2.2 — Mở rộng `src/slide-kit/compute/adapters.ts` & `index.ts`:**
  - Đã bổ sung 4 adapter Hóa học (`computeFastGeneralBohr`, `computeFastInorganicComplex`, `computeFastOrganicMolecule`, `computeFastAppliedCft`), re-export tại `index.ts` và thêm test trong `compute-adapters.test.ts` (13/13 test đạt).
- [x] **Bước 2.3 — Slide Catalog & Live Deck Hóa học:**
  - Đã mở rộng `LiveDeckPackageBadge` trong `src/catalog/data/live-decks.ts` và thêm Live Deck `cau-tao-nguyen-tu-bohr` (`subject: 'chemistry'`) dùng `fastgeneralchemistry` vào `src/catalog/data/live-deck-registry.ts`.
  - Đã chạy `npm.cmd run lint`, `compute-adapters.test.ts` (13/13 đạt) và `npm.cmd run build` (`exit code 0`).

---

### Giai đoạn 3 — Tích hợp 4 Gói Hóa học vào `remotion-studio` (P1) ✅
- [x] **Bước 3.1 — Dependencies & Vite Regex Alias:**
  - Đã thêm 4 gói Hóa học (`fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`) vào `remotion-studio/package.json`, tạo junction trong `node_modules/`, và mở rộng regex alias trong `remotion-studio/vite.config.ts`.
- [x] **Bước 3.2 — Adapter & Composition Hóa học:**
  - Đã bổ sung 4 builder `SceneIR` (`buildFastGeneralBohrScene`, `buildFastInorganicComplexScene`, `buildFastOrganicMoleculeScene`, `buildFastAppliedCftScene`) trong `src/adapters/jsCompute.tsx` và test trong `src/adapters/jsCompute.test.tsx` (6/6 test đạt).
  - Đã tạo composition `ChemistryBohrAtom` (`src/examples/FastGeneralChemistry_01_NguyenTuBohr_buildBohrAtomScene.tsx`) và export tại `src/examples/index.ts`.
  - Đã chạy `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build`: đều `exit code 0`.

---

### Giai đoạn 4 — Tích hợp vào `mdx-book-studio` & Đồng bộ sang `fastdocs` (P1) ✅
- [x] **Bước 4.1 — Mở rộng `FAST_COMPUTE_ENGINES` & `run-figure.ts`:**
  - Đã thêm 4 gói Hóa học vào `mdx-book-studio/package.json` + tạo junction trong `node_modules/`.
  - Đã mở rộng `FAST_COMPUTE_ENGINES` trong `src/core/blocks.ts` lên 12 gói và cập nhật `PRESET_RUNNER` + thông báo lỗi trong `src/compiler/run-figure.ts`.
- [x] **Bước 4.2 — Mở rộng Sách mẫu `books/fast-compute-showcase/` & Đóng gói:**
  - Đã thêm 4 tệp `.fig.ts` (`bohr-atom-mg.fig.ts`, `complex-geometry.fig.ts`, `ethyl-acetate.fig.ts`, `crystal-field.fig.ts`) và mục 9–12 vào `lesson.mdx` của `fast-compute-showcase`.
  - Đã bổ sung test trong `tests/fast-figure.test.ts`, cập nhật `compile-baseline.json` (`npm.cmd run perf -- --write-baseline`), chạy `book:build` và `npm.cmd run pack:lib` (`mdx-books-0.34.1.tgz`).
- [x] **Bước 4.3 — Đồng bộ `fastdocs` & Khắc phục triệt để lỗi treo `sync:mdx-books`:**
  - Đã khắc phục lỗi `npm install` treo trong `scripts/sync-mdx-books.mjs` bằng giải nén trực tiếp `tar -xzf` sang `fastdocs/node_modules/mdx-books` (< 1 giây).
  - Đã chạy `typecheck` (**0 lỗi**), `vitest` (**11 files / 62 tests passed**) và `next build` (**✓ Compiled successfully in 19.3s**) tại `fastdocs/`.

---

### Giai đoạn 5 — Cập nhật `scripts/portal.mjs` & Nghiệm thu Toàn hệ thống (P2) ✅
- [x] **Bước 5.1 — Cập nhật `scripts/portal.mjs`:**
  - Đã cập nhật mô tả card `JSAtlas` trong `INTERFACE_APPS` từ 8 gói lên **12 gói Toán, Vật lý & Hóa học**.
- [x] **Bước 5.2 — Nghiệm thu toàn hệ thống `webdocs`:**
  - Đã chạy `node scripts/status.mjs` (`FastDocs` khớp `mdx-books 0.34.1`) và `node scripts/check.mjs` (`mdx-book-studio check` + `fastdocs typecheck/test/build` đạt `exit code 0`).
  - Đã cập nhật trạng thái hoàn thành vào `plan-014` và bảng tại [docs/plans/README.md](README.md).
