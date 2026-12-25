# Kế hoạch 2 (`plan-008`): Tích hợp `js-compute-packages` vào `mdx-book-studio`

**Trạng thái:** ✅ Hoàn thành toàn bộ (Giai đoạn 1–5)  
**Ngày lập:** 2026-12-12  
**Tiền nhiệm (Trước đó):** [plan-007_2026-12-12_thong-nhat-hop-dong-hien-thi-sceneir-chung.md](plan-007_2026-12-12_thong-nhat-hop-dong-hien-thi-sceneir-chung.md)  
**Phạm vi:** `js-interface-packages/mdx-book-studio/`, đồng bộ gói `mdx-books` sang `fastdocs/`

---

## 1. Mục tiêu & Ràng buộc Kiến trúc Bắt buộc

Đưa khả năng tính toán & vẽ hình chính xác từ **`js-compute-packages`** (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`) vào quy trình viết sách của **`mdx-book-studio`** nhưng **tuyệt đối tuân thủ 3 nguyên tắc bảo mật & hiệu năng của `mdx-books`**:
1. **Thực thi tại Build-time (Compiler), không chạy engine nặng ở Client:** Khi chạy `book:build` / `book:publish`, compiler của `mdx-book-studio` gọi `fast*` để tính toán sẵn dữ liệu `SceneIR` JSON + SVG tĩnh dự phòng rồi đóng gói vào đầu ra sách.
2. **An toàn Cổng đọc (`reader-gate` & `fastdocs`):** Tài sản hình vẽ của bài học trả phí (`paid`) chỉ nằm trong thư mục/manifest của bài đó; khách chưa mua tuyệt đối không truy cập được `SceneIR` hay nội dung hình vẽ của bài khóa (giữ nguyên toàn bộ cam kết trong `tests/reader-gate.test.ts` và `fastdocs/tests/mdx-books-gate.test.ts`).
3. **Hiển thị thống nhất theo `plan-007`:** Tầng trình đọc (`src/reader/`) dùng `UnifiedSceneView` để hỗ trợ tự động 3 theme sách (`classic`, `modern`, `notebook`), công thức KaTeX sắc nét và bật/tắt từng bước dựng hình (`stepIndex`) cho lời giải toán/hình học.

---

## 2. Thiết kế Tích hợp Giữa Compiler và Reader

```text
  [Tác giả viết .mdx / .fig.ts]
         │  <FastFigure engine="fastgeo" src="./hinh-01.fig.ts" caption="..." interactive />
         ▼
  [src/compiler/] (Build-time)
         │  1. Thực thi module bằng fastcalc/fastgeo/fastgraph/faststats -> SceneIR + SVG
         │  2. Kiểm tra qua check-svg.ts & figure-palette.ts
         │  3. Lưu JSON SceneIR + SVG vào tài nguyên của đúng bài học (disk-cache.ts + publish.ts)
         ▼
  [src/core/blocks.ts] (Block dữ liệu sách)
         │  FastSceneBlock { kind: 'fast-scene', scene: SceneIR, fallbackSvg: string, interactive?: boolean, ... }
         ▼
  [src/reader/] (Runtime trình đọc)
         │  SceneIRView -> dùng UnifiedSceneView (plan-007)
         │  Ánh xạ theme sách (classic/modern/notebook) + nút Bước 1..N + fallback SVG khi in/PDF
```

---

## 3. Lộ trình Triển khai Chi tiết (5 Giai đoạn)

### Giai đoạn 1 — Khai báo Phụ thuộc & Hợp đồng Block (`src/core/`) ✅
- [x] **Bước 1.1:** Khai báo phụ thuộc `"fastcalc"`, `"fastgeo"`, `"fastgraph"`, `"faststats"` (trỏ `file:../../js-compute-packages/fast*` trong `devDependencies` để đóng gói sạch trong `pack:lib` mà không làm vướng `fastdocs`) trong `js-interface-packages/mdx-book-studio/package.json`.
- [x] **Bước 1.2:** Mở rộng `src/core/blocks.ts` và `src/core/document.ts` bổ sung kiểu khối `FastSceneBlock` (`kind: 'fast-scene'`, `engine`, `sceneRef`, `scene`, `fallbackSvg`, `caption`, `alt`, `width`, `steps?`, `interactive?`) và gắn `fastScene?: FastSceneBlock` vào `ContentBlock`.
- [x] **Bước 1.3:** Xác nhận `tsconfig.build.json` (`npm run build:lib`), `typecheck`, `tests/package.test.ts` & `tests/architecture.test.ts` đóng gói đầy đủ type/code mà không kéo mã Node-only hay phụ thuộc `fast*` ra ngoài `mdx-books/core` / `mdx-books/reader`.

### Giai đoạn 2 — Nâng cấp Pipeline Biên dịch (`src/compiler/`) ✅
- [x] **Bước 2.1 — Cú pháp MDX (`parse-lesson.ts`):** Đã hỗ trợ thẻ `<FastFigure ... />` (nhận `engine`, `preset` hoặc `src` trỏ tới `.fig.ts`, `alt`, `caption`, `interactive`) và báo `CompileError` tiếng Việt kèm `tệp:dòng:cột` khi sai thuộc tính/engine.
- [x] **Bước 2.2 — Thực thi & Kiểm định (`run-figure.ts`, `check-svg.ts`, `figure-palette.ts`):**
  - Đã cài đặt `runFastFigure` chạy `.fig.ts` và preset cho cả 4 gói (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`) trong tiến trình Node riêng lúc build-time để thu `SceneIR` và `fallbackSvg`.
  - Mở rộng `checkSvg(..., { allowDirectColors: true })` kiểm tra thẻ/thuộc tính SVG an toàn và `validateBookThemeContrast()` kiểm tra tương phản WCAG cho 3 theme sách (`classic`, `modern`, `notebook`).
- [x] **Bước 2.3 — Cache & Publish (`disk-cache.ts`, `read-book.ts`):**
  - Dùng `withDiskCache("fastfig", ...)` theo hash nguồn `.fig.ts`.
  - Gắn `fastScene` vào `ContentBlock` của từng `LessonDocument` (`free` / `paid`) để cơ chế xuất bản & cổng đọc tách biệt hoàn toàn tài sản bài trả phí khỏi khách chưa mua.

### Giai đoạn 3 — Xây dựng `SceneIRView` trong Trình đọc (`src/reader/`) ✅
- [x] **Bước 3.1:** Đã tạo `src/reader/fast-scene-view.tsx` dùng `UnifiedSceneView` từ `@webdocs/scene-renderer` (`plan-007`), nối với `BookStyleProvider` / `BookTheme` (`classic` → `book-classic`, `modern` → `book-modern`, `notebook` → `book-notebook`).
- [x] **Bước 3.2:** Đã bổ sung thanh điều khiển bước dựng hình gọn nhẹ (`Trước` / `Sau` / `Xem từng bước` / `Xem tất cả`) khi `SceneIR` có từ 2 `layers` trở lên, kèm hover inspect (`interactive`).
- [x] **Bước 3.3:** Đã tích hợp khối `FastFigure` vào `src/reader/block-view.tsx` (dùng `data-block="figure"`), export `FastSceneView` tại `src/reader/index.ts`, và thêm quy tắc `@media print` trong `src/reader/themes/paged.css` để ẩn nút điều khiển và hiện `fallbackSvg` khi in.

### Giai đoạn 4 — Đóng gói, Đồng bộ sang `fastdocs` & Kiểm thử Bảo mật ✅
- [x] **Bước 4.1:** Đã chạy `npm.cmd run sync:mdx-books` tại `d:\webdocs`, cập nhật `scripts/sync-mdx-books.mjs` (`install file:vendor/${tgz}`) để `fastdocs/node_modules/mdx-books` luôn giải nén đúng bản `.tgz` mới.
- [x] **Bước 4.2:** Đã kiểm thử trong `mdx-book-studio/tests/`:
  - `tests/fast-figure.test.ts` (**5/5 passed**): biên dịch `<FastFigure>` với cả 4 gói (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`) và kiểm thử rò rỉ cổng đọc (`reader-gate`: bài `paid` chứa `<FastFigure>` bị khóa `locked`, không rò rỉ `SceneIR` hay nhãn qua `gate.lesson` và `gate.search`).
  - `tests/fast-scene-view.test.tsx` (**3/3 passed**), `tests/example-host.test.ts` (**6/6 passed**), `tests/reader-gate.test.ts` (**26/26 passed**).
- [x] **Bước 4.3:** Đã chạy kiểm thử bên `fastdocs`: `npm.cmd run typecheck` (**Pass**), `npm.cmd test` (**62/62 passed**, gồm `tests/mdx-books-gate.test.ts` **15/15**), `npm.cmd run build` (`next build` **Pass**).

### Giai đoạn 5 — Viết Sách Mẫu Minh họa & Nghiệm thu Toàn hệ thống ✅
- [x] **Bước 5.1:** Đã tạo sách mẫu `js-interface-packages/mdx-book-studio/books/fast-compute-showcase/` minh họa đủ 4 loại hình từ `fastcalc` (`integral-area.fig.ts`), `fastgeo` (`euler-triangle.fig.ts`), `fastgraph` (`shortest-path.fig.ts`), `faststats` (`score-distribution.fig.ts`); biên dịch thành công qua `npm.cmd run book:build -- books/fast-compute-showcase`.
- [x] **Bước 5.2:** Đã chạy `npm.cmd run check` tại `d:\webdocs` (`46/48` file test, `1166/1168` tests passed tại `mdx-book-studio`; chỉ còn 2 lỗi nền cũ là `derivative` baseline hash và `git ENOENT` trong `publish-ids`), cộng với `next build demo` tại `mdx-book-studio` (**Pass**) và `fastdocs` `typecheck` + `62/62` tests + `next build` (**Pass**). Giao diện trực quan trên `mdx-book-studio` (`http://localhost:3100`) và `fastdocs` (`http://localhost:3000`) đã sẵn sàng mở xem.
- [x] **Bước 5.3:** Đánh dấu hoàn thành `plan-008` và cập nhật [docs/plans/README.md](README.md).
