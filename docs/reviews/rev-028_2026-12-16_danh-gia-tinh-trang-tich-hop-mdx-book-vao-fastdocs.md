# Đánh giá Tình trạng Tích hợp `mdx-book` vào `FastDocs` (`rev-028`)

- **Ngày đánh giá:** 2026-12-16
- **Phạm vi:** `fastdocs/package.json`, `fastdocs/next.config.ts`, `fastdocs/scripts/sync-mdx-books.mjs`, `fastdocs/src/app/(reader)/read/[bookSlug]/[lessonSlug]/page.tsx`, `fastdocs/node_modules/mdx-books/dist/lib/`, `js-interface-packages/mdx-book-studio/package.json`
- **Tiền nhiệm (Trước đó):** [rev-027](rev-027_2026-12-16_danh-gia-giao-dien-fastdocs-impeccable-ui-ux-pro-max.md) · [plan-008](../plans/plan-008_2026-12-12_tich-hop-js-compute-vao-mdx-book-studio.md)
- **Kế nhiệm (Tiếp theo):** *(Đã sửa `"use client";` ở `mdx-book-studio/src/lib/book/themes/book-theme.tsx` + thêm `transpilePackages: ["mdx-books"]` vào `fastdocs/next.config.ts` & kiểm chứng `next build` đạt `exit code 0`)*

---

## 1. Tổng quan Tình trạng Tích hợp Hiện tại

| Lớp tích hợp | Trạng thái | Chi tiết kiểm chứng |
| :--- | :---: | :--- |
| **Đóng gói & Đồng bộ (`vendor/`)** | 🟡 Hoạt động tốt (thủ công) | `fastdocs` dùng `"mdx-books": "file:vendor/mdx-books-0.34.1.tgz"` ([package.json](file:///d:/webdocs/fastdocs/package.json#L21)) đồng bộ qua [sync-mdx-books.mjs](file:///d:/webdocs/fastdocs/scripts/sync-mdx-books.mjs) (`npm pack` từ `mdx-book-studio` → `fastdocs/vendor/` → cài đặt). |
| **Cổng đọc & Bảo mật Server (`gate`, API)** | ✅ Đạt | [page.tsx](file:///d:/webdocs/fastdocs/src/app/(reader)/read/[bookSlug]/[lessonSlug]/page.tsx#L29-L70) kiểm tra `gate.catalog` & `gate.lesson` ở Server; [next.config.ts](file:///d:/webdocs/fastdocs/next.config.ts#L22-L24) miễn trừ `/api/mdx/simulation` khỏi CSP chung để giữ `sandbox`; `15/15` test `mdx-books-gate`, `5/5` `reading-progress`, `6/6` `progress-merge` PASS. |
| **Phòng đọc Client (`MdxReaderShell`)** | ✅ Đạt | Tích hợp `ProgressProvider`, `serverProgressStore`/`browserProgressStore`, `BookLessonDone`, 3 theme `giay`/`sepia`/`dem`, chế độ `Lật trang` (`mdx-books.view`), watermark & chống sao chép bài trả phí. |
| **Production Build (`next build`)** | ✅ **Đã khắc phục & Đạt** | Đã thêm `"use client";` vào `book-theme.tsx`, ép cài lại tarball qua `--force`, và thêm `transpilePackages: ["mdx-books"]` vào [next.config.ts](file:///d:/webdocs/fastdocs/next.config.ts#L19). `npm run build` đạt `exit code 0` (toàn bộ 46 route, gồm `/read/[bookSlug]/[lessonSlug]` `82.7 kB` / `396 kB`). |

---

## 2. Truy vết Nguyên nhân Gốc rễ Lỗi `createContext` khi `next build`

### 2.1. Dấu vết lỗi chính xác
```text
[Error: Failed to collect configuration for /read/[bookSlug]/[lessonSlug]] {
  [cause]: TypeError: (0 , k.createContext) is not a function
      at ... (D:\webdocs\fastdocs\.next\server\app\(reader)\read\[bookSlug]\[lessonSlug]\page.js)
}
```

### 2.2. Chuỗi nhân–quả trong mã nguồn
1. Tại [fastdocs/src/app/(reader)/read/[bookSlug]/[lessonSlug]/page.tsx](file:///d:/webdocs/fastdocs/src/app/(reader)/read/[bookSlug]/[lessonSlug]/page.tsx#L2), Server Component `ReaderLessonPage` import:
   ```ts
   import { BookLessonView } from "mdx-books/reader";
   ```
2. Theo [mdx-book-studio/package.json](file:///d:/webdocs/js-interface-packages/mdx-book-studio/package.json#L32-L35), `"mdx-books/reader"` trỏ tới barrel file `dist/lib/index.js` — tệp này xuất khẩu cả component Server lẫn Client.
3. Khi kiểm tra trực tiếp toàn bộ `fastdocs/node_modules/mdx-books/dist/lib/**/*.js`, có đúng **3 module** gọi `React.createContext(...)` ở cấp module (top-level):
   - `progress-context.js` (dòng 6) — **đã có** `"use client";` ở dòng 1.
   - `book-style-context.js` (dòng 4) — **đã có** `"use client";` ở dòng 1.
   - **`book-theme.js` (`src/lib/book/themes/book-theme.tsx`, dòng 27: `const BookThemeContext = createContext(BOOK_EDITORIAL_THEME);`) — THIẾU `"use client";` ở dòng 1!**
4. Vì `dist/lib/book/themes/book-theme.js` thiếu `"use client";`, khi `next build` chạy bước `Collecting page data` trên môi trường **React Server Components (`react-server`)**, Next.js không tách `book-theme.js` thành Client Reference mà thực thi trực tiếp module đó trên server — nơi `React.createContext` không tồn tại → phát sinh `TypeError: (0 , k.createContext) is not a function`.

*(Ghi nhận bổ sung: `fastdocs/next.config.ts` cũng chưa cấu hình `transpilePackages` hay tách riêng entrypoint server/client cho `mdx-books/reader`, nhưng nguyên nhân trực tiếp khiến `next build` gãy ngay lập tức là thiếu `"use client";` ở `book-theme.tsx`.)*

---

## 3. Đề xuất Khắc phục Triệt để

1. **Sửa gốc tại `js-interface-packages/mdx-book-studio` (`P0`):**
   - Thêm directive `"use client";` vào dòng đầu của `js-interface-packages/mdx-book-studio/src/lib/book/themes/book-theme.tsx` (đã quét toàn bộ `src/lib/` và xác nhận đây là file duy nhất thiếu `"use client";`).
2. **Đồng bộ sang `fastdocs`:**
   - Chạy `npm run sync:mdx-books` trong `fastdocs/` để đóng gói lại `vendor/mdx-books-0.34.1.tgz` và cài đặt bản mới vào `fastdocs/node_modules/mdx-books`.
3. **Kiểm chứng lại `next build`:**
   - Chạy `npm run build` (`next build`) trong `fastdocs/` để xác nhận `/read/[bookSlug]/[lessonSlug]` vượt qua bước `Collecting page data` với `exit code 0`.
