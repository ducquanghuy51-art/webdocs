# Kế hoạch `plan-011`: Khắc phục Triệt để Các Lỗi Runtime, Hiển thị & Đồng bộ trên `mdx-book-studio`

**Trạng thái:** ✅ Hoàn thành (GĐ 1–4)  
**Ngày lập:** 2026-12-13  
**Tiền nhiệm (Trước đó):** [rev-002](../reviews/rev-002_2026-12-13_danh-gia-hien-trang-mdx-book-studio.md) · [plan-010](plan-010_2026-12-13_dong-bo-webdocs-voi-cac-goi-js-compute-moi.md)  
**Kế nhiệm (Tiếp theo):** *(Chưa có)*  
**Phạm vi:** `js-interface-packages/scene-renderer/`, `js-interface-packages/mdx-book-studio/`, `fastdocs/`, `scripts/`

---

## 1. Mục tiêu

Khắc phục triệt để toàn bộ các lỗi được phát hiện trong [rev-002](../reviews/rev-002_2026-12-13_danh-gia-hien-trang-mdx-book-studio.md):
1. Chấm dứt hoàn toàn lỗi `Console Error: Encountered two children with the same key` trong `UnifiedSceneView`.
2. Chấm dứt hoàn toàn lỗi `Runtime TypeError: px.toFixed is not a function` khi di chuột (`onPointerMove`) lên `<FastFigure interactive />` ở `mdx-book-studio` và `fastdocs`.
3. Đảm bảo hình tương tác qua `UnifiedSceneView` hiển thị đầy đủ `polygon`, `arrow`, `arc`, `symbol` khớp với `fallbackSvg`.
4. Đưa toàn bộ bộ test `mdx-book-studio` (`npm.cmd run check`) và quy trình đồng bộ gốc `npm.cmd run sync:mdx-books` / `npm.cmd run check` về trạng thái **xanh 100%**.

---

## 2. Lộ trình Triển khai Chi tiết (4 Giai đoạn)

### Giai đoạn 1 — Sửa Triệt để Lỗi Trùng Key & `hitTestScene` tại `@webdocs/scene-renderer` (P0) ✅
- [x] **Bước 1.1 — Đảm bảo React `key` duy nhất tuyệt đối trong `UnifiedSceneView.tsx`:**
  - Đã sửa `scopedScene.layers.map((layer, layerIdx) => ...)` dùng `key={`${layer.id}-${layerIdx}`}`.
  - Đã sửa tất cả primitive `key` dùng `key={`${prim.id ?? prim.kind}-${layerIdx}-${idx}`}` và `latexItems.map` dùng `key={`${item.id}-${idx}`}`.
- [x] **Bước 1.2 — Tự chủ `hitTestUnifiedScene()` thay cho `fastcalc/ir` `hitTestScene()`:**
  - Đã tạo `scene-renderer/src/hit-test.ts` (`hitTestUnifiedScene`) dùng `projectScenePoint()` đã chuẩn hóa (hỗ trợ cả `padding` object lẫn tọa độ `{ x, y } | [x, y]`, và đầy đủ primitive `line`, `arrow`, `polyline`, `polygon`, `circle`, `arc`, `rect`, `text`, `symbol`).
  - Đã export `hitTestUnifiedScene` tại `scene-renderer/src/index.ts` và thay thế hoàn toàn `hitTestScene` của `fastcalc/ir` trong `UnifiedSceneView.tsx`.
- [x] **Bước 1.3 — Kiểm thử P0 tại `scene-renderer`:**
  - Đã bổ sung unit test cho `hitTestUnifiedScene` trên cả 4 gói Vật lý và `SceneIR` có layer `'axes'` trùng lặp.
  - Đã chạy `npm.cmd run lint`, `npm.cmd run build`, `npm.cmd test` tại `js-interface-packages/scene-renderer/` (**6/6 passed**).

---

### Giai đoạn 2 — Bổ sung Render `polygon`, `arrow`, `arc`, `symbol` trong `UnifiedSceneView` (P1) ✅
- [x] **Bước 2.1 — Hỗ trợ `polygon` & `arrow`:**
  - Đã bổ sung nhánh `polygon` (tô `fill`, `stroke`, `strokeWidth`, `dash`) và nhánh `arrow` (thân + đầu mũi tên tam giác không cần `<marker id>` để tránh đụng ID SVG) trong `UnifiedSceneView.tsx`.
- [x] **Bước 2.2 — Hỗ trợ `arc` & fallback `symbol`:**
  - Đã bổ sung nhánh `arc` (`<path d="M ... A ...">`, hỗ trợ cả `world`/`screen` space) và nhánh `symbol` (vòng tròn + ký hiệu ngắn).
- [x] **Bước 2.3 — Kiểm thử & Build `@webdocs/scene-renderer`:**
  - Đã bổ sung test trong `scene-renderer/src/scene-renderer.test.ts` và chạy `npm.cmd run lint`, `npm.cmd run build`, `npm.cmd test` (**7/7 passed**).

---

### Giai đoạn 3 — Khắc phục `compile-baseline` & Tăng Độ phủ Test `mdx-book-studio` (P1–P2) ✅
- [x] **Bước 3.1 — Kiểm tra và xử lý `tests/compile-baseline.test.ts` (`books/derivative`):**
  - Đã chạy `npm.cmd run perf -- --write-baseline` ghi lại `tests/support/compile-baseline.json` cho đủ 8 cuốn (`block-samples`, `calculus-intro`, `calculus-models`, `derivative`, `derivative-showcase`, `fast-compute-showcase`, `modern-sample`, `notebook-sample`) và cập nhật `tests/compile-baseline.test.ts` khớp 8 cuốn.
- [x] **Bước 3.2 — Mở rộng `tests/fast-scene-view.test.tsx`:**
  - Đã bổ sung test render `FastSceneView` cho 4 gói Vật lý mới (`interactive={true}`), kiểm tra `hitTestUnifiedScene` và test layer trùng `key: "axes"` với spy `console.error` xác nhận **0 cảnh báo trùng key**.
- [x] **Bước 3.3 — Kiểm tra `mdx-book-studio`:**
  - Đã chạy `npm.cmd run book:build -- books/fast-compute-showcase` và `npm.cmd run check` (`typecheck`: 0 errors, `vitest`: **48/48 files, 1173/1173 tests passed**, `next build demo`: **✓ Compiled successfully**).

---

### Giai đoạn 4 — Sửa Đồng bộ `fastdocs`, Rebuild `.next` & Nghiệm thu Trình duyệt (P2)
- [x] **Bước 4.1 — Khắc phục `fastdocs/package-lock.json` & `scripts/sync-mdx-books.mjs`:**
  - Đã bổ sung `--no-package-lock` vào lệnh `npm install` trong `scripts/sync-mdx-books.mjs` để bỏ qua xung đột lockfile cũ ở `fastdocs`.
  - Đã chạy `npm.cmd run sync:mdx-books` và `npm.cmd run status` xác nhận: `✔ FastDocs đã gắn mdx-books 0.34.1` và `→ Khớp: FastDocs đang dùng bản mới nhất`.
- [x] **Bước 4.2 — Chạy kiểm tra toàn hệ thống từ gốc `d:\webdocs`:**
  - Đã chạy `npm.cmd run check` tại `d:\webdocs`: đạt cả `mdx-book-studio` (`typecheck`, `vitest` 48/48 files / 1173/1173 tests, `next build demo`) và `fastdocs` (`typecheck`, `vitest` 11/11 files / 62/62 tests, `next build`) — `✔ Đạt cả hai dự án: mdx-book-studio và fastdocs`.
- [x] **Bước 4.3 — Kiểm tra thực tế trên trình duyệt (`mdx-book-studio` demo cổng `3100`):**
  - Đã kiểm chứng trực tiếp tại `http://localhost:3100/books/fast-compute-showcase/fast-figures-demo`: **0 Console Error** (không còn lỗi trùng `key: 'axes'`), hover qua cả 4 hình Vật lý (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`) hoạt động mượt (hiện tooltip `level_n_2` ở hình Bohr), **0 `Runtime TypeError: px.toFixed`**.
  - Đã đánh dấu hoàn thành `plan-011` và cập nhật bảng tại [docs/plans/README.md](README.md).
