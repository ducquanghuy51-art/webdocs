# Audit Hiệu năng, Cấu trúc & Đề xuất Refactor `FastDocs` (`rev-029`)

- **Ngày đánh giá:** 2026-12-17
- **Trạng thái:** `Đã sửa & Kiểm chứng` *(theo [fix-rev-029](../../fastdocs/docs/plans/fix-rev-029_2026-12-17_toi-uu-hieu-nang-va-refactor-fastdocs.md))*
- **Phương pháp:** Đo trực tiếp trên dev server `http://localhost:3200` qua `browser` subagent + phân tích cấu trúc mã nguồn `fastdocs/src/` + đối chiếu chuẩn **Next.js 15 / React 19**.
- **Giới hạn đo lường đã ghi nhận:** `webview_browser` không hỗ trợ `page.evaluate(...)`, nên không thu được trực tiếp các chỉ số client-side **LCP / CLS / TTFB** từ Navigation/PerformanceObserver API hay đếm `console.warn`; số liệu thời gian tải và kích thước chunk được đo thực tế từ HTTP status, wall-clock load và `ETag` byte-length của dev server.
- **Tiền nhiệm (Trước đó):** [rev-028](rev-028_2026-12-16_danh-gia-tinh-trang-tich-hop-mdx-book-vao-fastdocs.md)
- **Kế nhiệm (Tiếp theo):** [fix-rev-029](../../fastdocs/docs/plans/fix-rev-029_2026-12-17_toi-uu-hieu-nang-va-refactor-fastdocs.md)

---

## 1. Kết quả Đo lường Thực tế (`http://localhost:3200`)

| Route | HTTP & Lỗi Console/Network | Thời gian tải Dev (Wall-clock) | Ghi chú tài nguyên |
| :--- | :--- | :--- | :--- |
| **`/`** | `200 OK` · `0` console error · `0` request `>=400` | Cold: timeout >20s; Warm: **DCL 7,691 ms / Load 9,142 ms** | `32` requests (`21` file `.woff2` tổng `466,428 bytes`; `main-app.js` dev `~16.17 MB`, `page.js` `~230.5 KB`) |
| **`/books`** | `200 OK` · `0` console error · `0` request `>=400` | **DCL 14,329 ms / Load 17,219 ms** | `page.js` dev `~154.1 KB` |
| **`/books/ly-thuyet-do-thi-olympic`** | `200 OK` · `0` console error · `0` request `>=400` | **DCL 16,128 ms / Load 18,666 ms** | `page.js` dev **`~3.74 MB`** (`316 kB` First Load JS ở bản `next build`) |

---

## 2. Danh sách Vấn đề Phát hiện & Mức độ Ưu tiên

### 🔴 Ưu tiên Cao (High)

1. **`AUD-01` — Bundle trang `/books/[slug]` phình to (`3.74 MB` dev / `316 kB` prod First Load JS):**
   - **Nguyên nhân:** [MdxStartReading.tsx](file:///d:/webdocs/fastdocs/src/components/store/MdxStartReading.tsx) import từ barrel `mdx-books/reader` (`dist/lib/index.js`), kéo toàn bộ thư viện reader (các template sách, domain visuals, v.v.) vào trang chi tiết sách chỉ để hiển thị nút "Bắt đầu đọc" và tiến độ.
   - **Ảnh hưởng:** Tải JS dư thừa cho mọi khách xem trang bán sách; First Load JS tăng từ `194 kB` (`/books`) lên `316 kB` (`/books/[slug]`).

2. **`AUD-02` — Thời gian biên dịch & tải Dev rất chậm (`7.7s–18.7s`):**
   - **Nguyên nhân:** [package.json](file:///d:/webdocs/fastdocs/package.json#L6) chạy `"dev": "next dev -p 3200"` không bật `--turbopack` (đã ổn định ở Next.js 15), đồng thời [next.config.ts](file:///d:/webdocs/fastdocs/next.config.ts#L19) bật `transpilePackages: ["mdx-books"]` khiến Webpack phải biên dịch lại gói lớn mỗi lần chạm route.
   - **Ảnh hưởng:** Trải nghiệm phát triển chậm, lạnh trang đầu dễ vượt `20s`.

3. **`AUD-03` — Mô hình N+1 query & `force-dynamic` toàn trang trên Trang chủ (`/`):**
   - **Nguyên nhân:** [(store)/page.tsx](file:///d:/webdocs/fastdocs/src/app/(store)/page.tsx#L14) đặt `export const dynamic = "force-dynamic"` và ở dòng `33–38`, `51–57` gọi `repo.listPricingPlansForBook(b.id)` lặp qua từng cuốn sách/combo thay vì gom 1 truy vấn batch; chưa tận dụng `<Suspense>` streaming theo khuyến nghị Next.js 15.
   - **Ảnh hưởng:** Tăng TTFB và số lượng round-trip DB (khi chạy Supabase production).

### 🟡 Ưu tiên Trung bình (Medium)

4. **`AUD-04` — Component & Repository nguyên khối quá lớn (khó bảo trì, dễ re-render thừa):**
   - `local-json-repository.ts` (**841 dòng**) và `supabase-repository.ts` (**797 dòng**) gộp toàn bộ 11 bảng vào 1 lớp lớn.
   - `VietQrPanel.tsx` (**640 dòng**), `AuthForm.tsx` (**508 dòng**), `ReaderShell.tsx` (**455 dòng**), `(store)/library/page.tsx` (**403 dòng**), `AdminOrdersClient.tsx` (**368 dòng**), `MdxReaderShell.tsx` (**353 dòng**).
   - `ReaderShell.tsx` và `MdxReaderShell.tsx` có logic trùng lặp (chặn copy bài trả phí, thanh công cụ, mục lục drawer, tìm kiếm).

5. **`AUD-05` — Chưa chuẩn hóa Data-Fetching & Optimistic UI theo React 19:**
   - Các form/mutation client (`VietQrPanel`, `AuthForm`, `Admin*Client`) đang dùng pattern `useState(busy)` + `apiFetch` thủ công; chưa tận dụng `useActionState` / `useOptimistic` hoặc tách hook mutation dùng chung.

### 🟢 Ưu tiên Thấp (Low)

6. **`AUD-06` — Tải `21` tệp font `.woff2` (`466 KB`) trên trang chủ:**
   - [layout.tsx](file:///d:/webdocs/fastdocs/src/app/layout.tsx#L9-L29) nạp 3 họ font (`EB_Garamond`, `Be_Vietnam_Pro`, `JetBrains_Mono`) với nhiều weight/style; `JetBrains_Mono` được nạp toàn cục dù chủ yếu dùng ở trang đọc/admin. Có thể cắt giảm weight không dùng và bật `preload` chọn lọc.

---

## 3. Kế hoạch Refactor Đề xuất (3 Giai đoạn, Chờ Duyệt)

- **Giai đoạn A (Tác động lớn — Hiệu năng & Bundle):**
  1. Tách `MdxStartReading` (hoặc export subpath nhẹ `mdx-books/progress` trong `mdx-book-studio`) để `/books/[slug]` không kéo cả barrel `mdx-books/reader` (giảm First Load JS từ `316 kB` về gần `~195 kB`).
  2. Thêm script `"dev:turbo": "next dev --turbopack -p 3200"` (hoặc bật `--turbopack` cho `dev` nếu tương thích `mdx-books`) trong `fastdocs/package.json`.
  3. Thay N+1 `listPricingPlansForBook` ở `(store)/page.tsx` bằng hàm batch `listLowestPricesForBooks()` trên `AppRepository` và bọc phần dữ liệu động bằng `<Suspense>`.
- **Giai đoạn B (Tái cấu trúc Module & Giảm Trùng lặp):**
  1. Tách `VietQrPanel.tsx` (640 dòng) thành 3 phần: `VietQrPaymentCard`, `VietQrStatusBanner`, `VietQrConfirmModal` + hook `useOrderPolling`.
  2. Tách `AuthForm.tsx` (508 dòng) theo từng luồng (`PasswordAuthTab`, `MagicOtpTab`, `OAuthButtons`).
  3. Rút hook/component dùng chung cho `ReaderShell` và `MdxReaderShell` (`useReaderCopyGuard`, `ReaderTocDrawer`).
- **Giai đoạn C (Tinh gọn Font & Kiểm định Production):**
  1. Tối ưu subset/weight font ở `layout.tsx`, giảm số request `.woff2` ban đầu.
  2. Đo lại `next build` (bundle size từng route) + chạy `next start` kiểm tra lại Console/Network/tải trang.
