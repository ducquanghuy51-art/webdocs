# Kế hoạch `plan-015`: Chuẩn hóa `UnifiedSceneView` (12/12 Primitive) & Hợp nhất `FastSceneInteractive` (Phương án A)

**Trạng thái:** ✅ Hoàn thành (GĐ 1–3)  
**Ngày lập:** 2026-12-14  
**Tiền nhiệm (Trước đó):** [rev-004](../reviews/rev-004_2026-12-14_danh-gia-co-che-su-dung-va-hien-thi-js-compute-trong-js-interface-packages.md) · [plan-014](plan-014_2026-12-14_tich-hop-4-goi-hoa-hoc-vao-interface-va-fastdocs.md)  
**Kế nhiệm (Tiếp theo):** *(Chưa có)*  
**Phạm vi:** `js-interface-packages/scene-renderer/`, `js-interface-packages/slidekit-studio/`, kiểm chứng chéo tại `remotion-studio/`, `mdx-book-studio/` & `fastdocs/`

---

## 1. Mục tiêu

Triển khai **Phương án A** từ [rev-004](../reviews/rev-004_2026-12-14_danh-gia-co-che-su-dung-va-hien-thi-js-compute-trong-js-interface-packages.md) để toàn bộ `slidekit-studio`, `remotion-studio`, và `mdx-book-studio` dùng **chung một nguồn vẽ `UnifiedSceneView`** với độ phủ **12/12 primitive** tương đương `SvgDriver` của 12 gói `js-compute-packages`:

1. Không phá vỡ API public (`FastSceneInteractiveProps`, `UnifiedSceneRendererProps`).
2. Giữ nguyên cơ chế `fallbackSvg` cho bản in/SSR và `svg-foreign-object` / `dom-overlay` KaTeX.

---

## 2. Lộ trình Triển khai (3 Giai đoạn)

### Giai đoạn 1 — Hoàn thiện `UnifiedSceneView.tsx` (`@webdocs/scene-renderer`) (P0) ✅
- [x] **Bước 1.1 — Chuẩn hóa chiếu tọa độ `coordinateSpace`:**
  - Đã tạo và export `resolveScenePoint(scene, point, coordinateSpace)` trong `UnifiedSceneView.tsx` để hỗ trợ đồng đều cả `'world'` và `'screen'` trên mọi primitive (`line`, `polyline`, `circle`, `text`, `polygon`, `arrow`, `arc`, `symbol`, `ellipse`, `curved-arrow`).
- [x] **Bước 1.2 — Bổ sung 3 primitive còn thiếu (`ellipse`, `path`, `curved-arrow`):**
  - Đã bổ sung nhánh render `<ellipse>`, `<path>`, và `curved-arrow` (`<path>` Bezier bậc 2 + đầu mũi tên `<polygon>`) vào `UnifiedSceneView.tsx`.
- [x] **Bước 1.3 — Test & Build `@webdocs/scene-renderer`:**
  - Đã bổ sung test trong `src/scene-renderer.test.ts`; chạy `npm.cmd run lint`, `build`, `test` tại `js-interface-packages/scene-renderer/`: **8/8 test đạt** (`exit code 0`).

---

### Giai đoạn 2 — Hợp nhất `FastSceneInteractive.tsx` (`slidekit-studio`) về `UnifiedSceneView` (P0) ✅
- [x] **Bước 2.1 — Chuyển `FastSceneInteractive.tsx` sang bọc `UnifiedSceneView`:**
  - Đã ánh xạ `SlideComputeStyleId` → `InterfaceThemeName` và ủy quyền toàn bộ render SVG, KaTeX overlay, step playback, và hover `hitTest` xuống `UnifiedSceneView`, giữ nguyên `FastSceneInteractiveProps` và `extractInteractiveSceneMetadata`.
- [x] **Bước 2.2 — Kiểm chứng `slidekit-studio`:**
  - Đã chạy `npm.cmd run lint`, `compute-adapters.test.ts` (**13/13 test đạt**), và `npm.cmd run build` (`✓ built in 10.86s`, `exit code 0`).

---

### Giai đoạn 3 — Kiểm chứng Chéo & Hoàn tất Kế hoạch (P1) ✅
- [x] **Bước 3.1 — Kiểm chứng `remotion-studio` & `mdx-book-studio`:**
  - Đã chạy `vitest` cho `remotion-studio` (`src/adapters/jsCompute.test.tsx`: **6/6 tests**) và `mdx-book-studio` (`tests/fast-figure.test.ts` + `tests/fast-scene-view.test.tsx`).
- [x] **Bước 3.2 — Nghiệm thu & Cập nhật chỉ mục:**
  - Đã đánh dấu hoàn thành `plan-015` và cập nhật bảng tại [docs/plans/README.md](README.md).
