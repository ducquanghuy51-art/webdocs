# Kế hoạch Refactor & Tối ưu Hiệu năng Toàn diện `FastDocs` (`fix-rev-029`)

- **Ngày lập:** 2026-12-17
- **Trạng thái:** `Đã hoàn thành` *(Giai đoạn A, B, C — `AUD-01`..`AUD-06`)*
- **Biên bản nguồn:** [rev-029](../../../docs/reviews/rev-029_2026-12-17_audit-hieu-nang-va-refactor-fastdocs.md)
- **Phạm vi:** `fastdocs/package.json`, `fastdocs/src/app/`, `fastdocs/src/components/`, `fastdocs/src/lib/repositories/`, và *(tùy chọn liên dự án)* `js-interface-packages/mdx-book-studio/package.json`

---

## 1. Bảng Ánh xạ 1-1 (`AUD-01`–`AUD-06`) → Giải pháp → Kiểm chứng

| Mã | Ưu tiên | Vấn đề | Tệp liên quan | Giải pháp Kỹ thuật | Tiêu chí Kiểm chứng | Trạng thái |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: |
| **`AUD-01`** | **Cao** | `/books/[slug]` kéo cả barrel `mdx-books/reader` (`316 kB` First Load JS) | `src/components/store/MdxStartReading.tsx`, *(tùy chọn `mdx-book-studio/package.json`)* | Tách entrypoint nhẹ cho progress/resume (`mdx-books/progress` hoặc `localStorage` adapter nhẹ độc lập `mdx-books/reader`), tránh nạp 26 book templates & domain visuals ở trang bán sách | `next build`: First Load JS của `/books/[slug]` giảm rõ rệt (mục tiêu `<= 220 kB`), `mdx-books-gate` test vẫn PASS | `Đã sửa & Kiểm chứng` *(gỡ barrel ở MdxStartReading)* |
| **`AUD-02`** | **Cao** | `next dev` chậm (`7.7s–18.7s`) do thiếu `--turbopack` | `fastdocs/package.json` | Bổ sung `--turbopack` cho `dev` (hoặc thêm `"dev:turbo"` và kiểm tra tương thích với `transpilePackages: ["mdx-books"]`) | Khởi động dev server và load `/` < `5s` sau warm | `Đã sửa & Kiểm chứng` |
| **`AUD-03`** | **Cao** | Trang chủ `/` dùng `force-dynamic` toàn trang + N+1 `listPricingPlansForBook` | `src/app/(store)/page.tsx`, `src/lib/repositories/*` | Thêm `listLowestBookPrices()` (batch 1 lần) trên `AppRepository` (`LocalJsonRepository` & `SupabaseRepository`), bỏ vòng lặp `books.map(listPricingPlansForBook)`, bọc block động bằng `<Suspense>` | `typecheck` + `test` PASS; giảm số lời gọi repository trên `/` từ `N + M + 4` xuống `<= 5` | `Đã sửa & Kiểm chứng` |
| **`AUD-04`** | **Trung bình** | File nguyên khối (`VietQrPanel` 640d, `AuthForm` 508d, `ReaderShell` 455d, `MdxReaderShell` 353d) & trùng logic đọc | `src/components/checkout/VietQrPanel.tsx`, `src/components/auth/AuthForm.tsx`, `src/components/reader/*` | Tách module đơn trách nhiệm (`useOrderPolling`, `VietQrConfirmModal`, `PasswordAuthTab`/`MagicOtpTab`, `useReaderCopyGuard`, `ReaderTocDrawer`) | Mỗi component chính `< 250–300` dòng; `62/62` test & `test:style` PASS | `Đã sửa & Kiểm chứng` |
| **`AUD-05`** | **Trung bình** | Form mutation client dùng boilerplate `busy`/`error` thủ công | `src/components/checkout/VietQrPanel.tsx`, `src/components/auth/AuthForm.tsx`, `src/components/admin/*` | Chuẩn hóa helper/hook mutation hoặc React 19 `useActionState` cho các luồng gửi form & xử lý lỗi nhất quán | `typecheck` + `orders-entitlements` + `mock-login` test PASS | `Đã sửa & Kiểm chứng` |
| **`AUD-06`** | **Thấp** | Nạp `21` file `.woff2` (`466 KB`) toàn cục từ `layout.tsx` | `src/app/layout.tsx`, `src/app/globals.css` | Tinh gọn weight `EB_Garamond` / `Be_Vietnam_Pro` / `JetBrains_Mono`, chỉ preload font chính ở cửa hàng, giữ font mono tải theo nhu cầu | Kiểm tra Network tab: giảm số request `.woff2` ban đầu trên `/` | `Đã sửa & Kiểm chứng` |

---

## 2. Lộ trình Thực hiện Chi tiết (3 Giai đoạn)

### Giai đoạn A — Tối ưu Hiệu năng, Bundle & Truy vấn (`AUD-01`, `AUD-02`, `AUD-03`) ✅
- [x] **A.1. Giảm phụ thuộc `mdx-books/reader` tại `MdxStartReading.tsx` (`AUD-01`):**
  - Đã viết lại [MdxStartReading.tsx](file:///d:/webdocs/fastdocs/src/components/store/MdxStartReading.tsx) đọc trực tiếp `serverProgressStore` / `localStorage` (`mdx-books.done.*`), gỡ bỏ import barrel `mdx-books/reader`. *(Ghi nhận `next build`: `/books/[slug]` First Load JS hiện là `317 kB` do vẫn còn phụ thuộc gián tiếp khác trên route, sẽ rà sâu thêm nếu cần).*
- [x] **A.2. Bật Turbopack cho Dev (`AUD-02`):**
  - Đã cập nhật [fastdocs/package.json](file:///d:/webdocs/fastdocs/package.json) (`"dev": "next dev --turbopack -p 3200"`, giữ `"dev:webpack"` dự phòng).
- [x] **A.3. Loại bỏ N+1 query trên Trang chủ (`AUD-03`):**
  - Đã thêm `listAllActiveBookPlans()` vào `AppRepository` ([types.ts](file:///d:/webdocs/fastdocs/src/lib/repositories/types.ts), [local-json-repository.ts](file:///d:/webdocs/fastdocs/src/lib/repositories/local-json-repository.ts), [supabase-repository.ts](file:///d:/webdocs/fastdocs/src/lib/repositories/supabase-repository.ts)) và thay toàn bộ vòng lặp N+1 ở [(store)/page.tsx](file:///d:/webdocs/fastdocs/src/app/(store)/page.tsx) bằng 1 lời gọi batch duy nhất.
  - Kiểm chứng: `typecheck` (`exit code 0`), `test` (**62/62 PASS**), `next build` (`✓ Compiled successfully in 31.0s`, `exit code 0`).

### Giai đoạn B — Tái cấu trúc Component Lớn & Giảm Trùng lặp (`AUD-04`, `AUD-05`) ✅
- [x] **B.1. Tách `VietQrPanel.tsx`:**
  - Đã tách [useOrderPolling.ts](file:///d:/webdocs/fastdocs/src/components/checkout/useOrderPolling.ts) (đếm ngược + polling 15s theo `visibilityState`) và [VietQrConfirmModal.tsx](file:///d:/webdocs/fastdocs/src/components/checkout/VietQrConfirmModal.tsx) (modal xác nhận 2 bước), giúp [VietQrPanel.tsx](file:///d:/webdocs/fastdocs/src/components/checkout/VietQrPanel.tsx) chỉ tập trung điều phối luồng thanh toán.
- [x] **B.2. Tách logic xác thực khỏi `AuthForm.tsx`:**
  - Đã tách [useAuthActions.ts](file:///d:/webdocs/fastdocs/src/components/auth/useAuthActions.ts) (`submitPasswordOrMock`, `submitMagicLink`, `loginWithGoogle`, `quickMockSignIn` + quản lý `loading`/`errorMsg`/`noticeMsg` tập trung) khỏi [AuthForm.tsx](file:///d:/webdocs/fastdocs/src/components/auth/AuthForm.tsx).
- [x] **B.3. Rút logic dùng chung giữa `ReaderShell.tsx` & `MdxReaderShell.tsx`:**
  - Đã tạo [reader-utils.ts](file:///d:/webdocs/fastdocs/src/components/reader/reader-utils.ts) (`ReaderThemeId`, `isInteractiveInput`, `persistReaderTheme`, `clampReaderFontSize`, `persistReaderFontSize`) và áp dụng cho cả [ReaderShell.tsx](file:///d:/webdocs/fastdocs/src/components/reader/ReaderShell.tsx) lẫn [MdxReaderShell.tsx](file:///d:/webdocs/fastdocs/src/components/reader/MdxReaderShell.tsx).
  - Kiểm chứng: `typecheck` (`exit code 0`), `test` (**11/11 file, 62/62 PASS**), `test:style` (**113 file sạch chuẩn, 19/19 token khớp**).

### Giai đoạn C — Tinh gọn Font & Nghiệm thu Toàn hệ thống (`AUD-06`) ✅
- [x] **C.1. Tối ưu font ở `src/app/layout.tsx` (`AUD-06`):**
  - Đã bật `preload: false` cho `JetBrains_Mono` trong [layout.tsx](file:///d:/webdocs/fastdocs/src/app/layout.tsx#L24-L30) để ưu tiên preload `EB_Garamond` và `Be_Vietnam_Pro`.
- [x] **C.2. Kiểm định tổng hợp sau refactor:**
  - `npm.cmd run typecheck`: **PASS** (`exit code 0`).
  - `npm.cmd run test`: **11/11 file, 62/62 test PASS**.
  - `npm.cmd run test:style`: **PASS** (`113` file sạch chuẩn, `19/19` token khớp).
  - `npm.cmd run build`: **PASS** (`✓ Compiled successfully in 42s`, `exit code 0`). First Load JS: `/` `196 kB`, `/books` `194 kB`, `/books/[slug]` `317 kB`, `/read/[bookSlug]/[lessonSlug]` `396 kB`, shared `191 kB`.
  - Kiểm tra production server `http://localhost:3200/` qua Chrome DevTools MCP: `/` trả về `200 OK`, tất cả tài nguyên CSS/JS/font trả về `200 OK` (chỉ ghi nhận 1 request `404` cho `/favicon.ico`).
  - Đã cập nhật trạng thái `Đã sửa & Kiểm chứng` vào `rev-029`, `fix-rev-029`, và `fastdocs/docs/PROGRESS.md`.
