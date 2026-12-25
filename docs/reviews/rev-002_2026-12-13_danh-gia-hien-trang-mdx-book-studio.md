# Báo cáo `rev-002`: Đánh giá Chi tiết, Toàn diện Hiện trạng `mdx-book-studio`

**Ngày lập:** 2026-12-13  
**Tiền nhiệm (Trước đó):** [rev-001](rev-001_2026-12-12_danh-gia-thong-nhat-va-lech-pha-js-interface-packages.md) · [plan-010](../plans/plan-010_2026-12-13_dong-bo-webdocs-voi-cac-goi-js-compute-moi.md)  
**Kế nhiệm (Tiếp theo):** [plan-011](../plans/plan-011_2026-12-13_khac-phuc-triet-de-loi-mdx-book-studio.md)  
**Phạm vi rà soát:** `js-interface-packages/mdx-book-studio/`, `js-interface-packages/scene-renderer/`, `fastdocs/` (đồng bộ `mdx-books`)

---

## 1. Tóm tắt Điều hành (Executive Summary)

Qua kiểm thử thực tế trên `mdx-book-studio` (`Next.js 16.4.6 Turbopack` tại `demo/`), bộ test Vitest (`48` file / `1169` test) và phân tích mã nguồn hiển thị `<FastFigure>` (`FastSceneView` → `@webdocs/scene-renderer/UnifiedSceneView`), ứng dụng hiện vận hành tốt phần lõi biên dịch sách, `reader-gate`, `paged.css` và `FastFigure` cho 8 gói `js-compute-packages` ở build-time. Tuy nhiên, **có 2 lỗi runtime nghiêm trọng xuất hiện trực tiếp trên trình duyệt** (như ảnh chụp màn hình đính kèm) cùng **4 vấn đề kỹ thuật liên quan** cần xử lý triệt để:

| Mức độ | Vấn đề | Vị trí gốc | Hệ quả hiện tại |
| :--- | :--- | :--- | :--- |
| 🔴 **P0 (Crash Runtime)** | `Runtime TypeError: px.toFixed is not a function` khi di chuột qua `<FastFigure interactive />` | `scene-renderer/src/UnifiedSceneView.tsx` (`handlePointerMove` → `fastcalc/ir` `hitTestScene`) | Sập màn hình đọc sách Next.js khi hover vào hình có `viewport.padding` dạng object hoặc tọa độ `{ x, y }` |
| 🔴 **P0 (Console Error)** | `Encountered two children with the same key, 'axes'` | `scene-renderer/src/UnifiedSceneView.tsx` (`layers.map` dùng `key={layer.id}`) | Cảnh báo React trùng `key`, nguy cơ mất/nhân đôi layer SVG khi render `SceneIR` có nhiều layer cùng `id` |
| 🟠 **P1 (Thiếu hình vẽ)** | `UnifiedSceneView` chưa render `polygon`, `arrow`, `arc`, `symbol` | `scene-renderer/src/UnifiedSceneView.tsx` (`switch (prim.kind)`) | Hình tương tác từ 4 gói Vật lý bị thiếu mũi tên lực/vector, cung tròn hoặc vùng tô so với `fallbackSvg` |
| 🟠 **P1 (Lệch kiểm thử)** | `tests/compile-baseline.test.ts` lệch hash ở cuốn `books/derivative` | `mdx-book-studio/tests/compile-baseline.test.ts` | `npm.cmd run check` dừng ở bước `vitest` (`1167/1169` pass, 1 fail ở `compile-baseline.test.ts`) |
| 🟡 **P2 (Đồng bộ gốc)** | `npm.cmd run sync:mdx-books` lỗi lockfile tại `fastdocs` | `fastdocs/package-lock.json` & `scripts/sync-mdx-books.mjs` | `npm.cmd run check` tại gốc `d:\webdocs` dừng ở bước `npm install` và `status.mjs` báo lệch |
| 🟡 **P2 (Độ phủ test UI)** | Thiếu test React DOM cho `FastSceneView` với `SceneIR` cả 8 gói & sự kiện hover | `mdx-book-studio/tests/fast-scene-view.test.tsx` | Không phát hiện sớm lỗi `UnifiedSceneView` khi thêm engine Vật lý mới |

---

## 2. Phân tích Chi tiết 2 Lỗi Trên Trình Duyệt (Từ Ảnh Chụp Thực tế)

### 2.1. Lỗi 1: Trùng React `key` `'axes'` trong `UnifiedSceneView`
- **Biểu hiện trong ảnh 1 (`1/5`):**
  ```text
  Console Error: Encountered two children with the same key, `axes`.
  ../scene-renderer/dist/UnifiedSceneView.js (78:71)
  > 78 | return scopedScene.layers.map((layer) => (_jsx("g", { "data-layer": layer.id, ... }, layer.id)))
  ```
- **Nguyên nhân gốc:**
  - Tại [UnifiedSceneView.tsx](../../js-interface-packages/scene-renderer/src/UnifiedSceneView.tsx#L127-L128), vòng lặp `scopedScene.layers.map((layer) => <g key={layer.id} ...>)` giả định mọi `layer.id` trong một `SceneIR` đều duy nhất.
  - Tuy nhiên, một số hàm dựng `SceneIR` (hoặc khi ghép nhiều layer) sinh ra nhiều hơn một layer cùng `id: "axes"` (hoặc cùng `prim.id`, cùng `item.id` ở `latexItems`).
  - Các nhánh `line`, `polyline`, `circle`, `rect`, `text` bên trong cũng dùng `key={prim.id ?? ...}` và `latexItems.map` dùng `key={item.id}`, đều có rủi ro trùng tương tự.

### 2.2. Lỗi 2: `Runtime TypeError: px.toFixed is not a function` khi Hover (`handlePointerMove`)
- **Biểu hiện trong ảnh 2 (`4/5`):**
  ```text
  Runtime TypeError: px.toFixed is not a function
  ../../js-compute-packages/fastcalc/dist/ir/index.js (118:37) @ toViewportPoint
  Call Stack:
  - toViewportPoint (fastcalc/dist/ir/index.js:118:37)
  - primitiveDistancePx (fastcalc/dist/ir/index.js:420:52)
  - hitTestScene (fastcalc/dist/ir/index.js:448:23)
  - handlePointerMove (../scene-renderer/dist/UnifiedSceneView.js:61:33)
  ```
- **Nguyên nhân gốc:**
  - Ở `plan-010` GĐ 2 & GĐ 4, `UnifiedSceneView.tsx` đã thay thế `toViewportPoint` khi **render** bằng `projectScenePoint()` (có `normalizeViewportPadding()`), **nhưng `handlePointerMove` tại dòng 95 vẫn gọi `hitTestScene(scopedScene, [px, py], hitTestTolerancePx)` nhập trực tiếp từ `fastcalc/ir`**.
  - Hàm `hitTestScene` của `fastcalc/ir` gọi ngược lại `toViewportPoint` nội bộ của `fastcalc`, vốn giả định `viewport.padding` là `number` và `pt` là `[number, number]`.
  - Khi người dùng di chuột qua hình tương tác có `viewport.padding` dạng `{ top, right, bottom, left }` (như từ `fastelectromagnetics`) hoặc primitive có tọa độ `{ x, y }` / thiếu `at`, phép cộng `viewport.padding + ...` cho ra chuỗi `"[object Object]NaN"` → ném `TypeError: px.toFixed is not a function`.
  - Ngoài ra, dòng `totalW = metrics.width + extraPad * 2` trong `handlePointerMove` đang tính `extraPad` đúng, nhưng nếu `scopedScene` dùng `padding` không đối xứng (`left !== right`), tọa độ con trỏ `[px, py]` cũng cần khớp với `projectScenePoint()`.

---

## 3. Phân tích Các Vấn đề Liên quan trong `mdx-book-studio` & Tầng Hiển thị

### 3.1. Thiếu Render Các Primitive Hình học & Vật lý trong `UnifiedSceneView`
- Trong [UnifiedSceneView.tsx](../../js-interface-packages/scene-renderer/src/UnifiedSceneView.tsx#L138-L272), `switch (prim.kind)` mới hỗ trợ `line`, `polyline`, `circle`, `rect`, `text`.
- Các gói Vật lý mới (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`) còn xuất ra các primitive:
  - `polygon` (vùng tô công chu trình Carnot, mặt phẳng nghiêng, khối vật lý)
  - `arrow` (vector lực, vận tốc, điện trường $\vec{E}$, từ trường $\vec{B}$, chuyển dời mức năng lượng Bohr)
  - `arc` (góc, quỹ đạo tròn/cung tròn)
  - `symbol` (ký hiệu linh kiện mạch điện hoặc hạt)
- Khi hiển thị bằng `UnifiedSceneView` ở `FastSceneView`, các primitive này bị rơi vào `default: return null`, làm bản tương tác trên web bị thiếu chi tiết so với `fallbackSvg` (bản in / SVG gốc từ driver của gói).

### 3.2. Tình trạng Build, Test & Đồng bộ `mdx-book-studio` ↔ `fastdocs`
1. **Bộ test Vitest (`48` file, `1169` test):**
   - `46/48` file (`1167/1169` test) đạt, bao gồm toàn bộ test compiler `<FastFigure>` (`tests/fast-figure.test.ts`), `reader-gate`, `publish`, `prune`, `library`.
   - `tests/compile-baseline.test.ts` báo 1 lỗi ở `derivative`: biên dịch 2 lần trong cùng tiến trình khớp nhau 100% (`second.parts === first.parts`), chỉ khác hash tổng ghi sẵn trong `tests/support/compile-baseline.json` (`f69788...` vs `8c1f91...`). Cần kiểm tra nguyên nhân thay đổi ở `books/derivative` (SVG/highlight/fast* sau nâng cấp) và cập nhật baseline có kiểm soát.
2. **Độ phủ test `FastSceneView` (`tests/fast-scene-view.test.tsx`):**
   - Chưa test render `FastSceneView` với `SceneIR` thật từ cả 8 gói trong `books/fast-compute-showcase`, chưa mô phỏng sự kiện `pointerMove` trên `<svg>` để bắt lỗi `hitTestScene`, và chưa kiểm tra `console.error` trùng `key`.
3. **Đồng bộ `fastdocs` (`scripts/sync-mdx-books.mjs`):**
   - `fastdocs/package-lock.json` bị lỗi cấu trúc (`Cannot destructure property 'package' of 'node.target' as it is null`) khi chạy `npm install file:vendor/mdx-books-0.34.1.tgz`, khiến `npm.cmd run sync:mdx-books` và `npm.cmd run check` tại gốc `d:\webdocs` không hoàn tất tự động được nếu chưa xử lý lockfile.
4. **Cảnh báo nhỏ khi chạy `demo/` (`Next.js 16.4.6 Turbopack`):**
   - Trong `mdx-book-studio/demo`, badge hiển thị `Next.js 16.4.6 (stale) Turbopack`; cần kiểm tra cache `.next/` và đảm bảo `transpilePackages: ["shiki", "@webdocs/scene-renderer"]` luôn nhận bản `dist/` mới nhất của `@webdocs/scene-renderer` sau khi sửa.

---

## 4. Kết luận & Hướng Xử lý Đề xuất

Mọi nguyên nhân gốc đều đã được khoanh vùng chính xác. Để khắc phục **triệt để** và ngăn tái diễn khi bổ sung các gói mới trong tương lai (như nhóm Hóa học), cần triển khai theo lộ trình 4 giai đoạn tại [plan-011](../plans/plan-011_2026-12-13_khac-phuc-triet-de-loi-mdx-book-studio.md):
1. **GĐ 1 (P0):** Vá triệt để `UnifiedSceneView` (unique keys + tự chủ `hitTestUnifiedScene` không phụ thuộc `fastcalc/ir`).
2. **GĐ 2 (P1):** Bổ sung render `polygon`, `arrow`, `arc` (và fallback `symbol`) trong `UnifiedSceneView` để hình tương tác khớp 100% với `fallbackSvg`.
3. **GĐ 3 (P1–P2):** Xử lý `compile-baseline.test.ts` ở `mdx-book-studio` và bổ sung test DOM cho `FastSceneView` + `UnifiedSceneView` (hover + 8 engine + không trùng key).
4. **GĐ 4 (P2):** Khắc phục đồng bộ `fastdocs` (`package-lock.json` / `sync:mdx-books`), rebuild toàn bộ `.mdx-books` và chạy `npm.cmd run check` tại gốc `d:\webdocs` đạt 100%.
