# Kế hoạch Triển khai Mục `Examples` Đa Góc nhìn cho Từng Thư viện trên `JSAtlas` (`plan-037`)

- **Ngày lập:** 2026-12-16
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–5)
- **Phạm vi:** `js-compute-packages/JSAtlas/` (`src/types/`, `src/hooks/`, `src/runtime/`, `src/components/`, `scripts/`) & `docs/guide/`
- **Tiền nhiệm (Trước đó):** [guide-005](../guide/guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md) · [plan-035](plan-035_2026-12-16_nang-cap-toan-dien-jsatlas-theo-guide-005-va-rev-023.md) · [plan-036](plan-036_2026-12-16_tai-cau-truc-phan-nhom-api-public-jsatlas-phuong-an-c.md)
- **Kế nhiệm (Tiếp theo):** *(Triển khai Giai đoạn 1–5 và nạp các ví dụ thực tế đầu tiên theo yêu cầu của chủ dự án)*

---

## 1. Mục tiêu & Yêu cầu Cốt lõi

1. Bổ sung mục **`Examples` (Ví dụ ứng dụng)** riêng cho từng thư viện trong 12 gói `js-compute-packages` trên `JSAtlas`, tách biệt với MWE 1-1 ở `ApiDetail` để sẵn sàng chứa các bài toán ứng dụng theo yêu cầu của chủ dự án.
2. Mỗi ví dụ bắt buộc có cơ chế hiển thị và kiểm chứng đồng bộ **4 góc nhìn code**:
   - **Toàn bộ code (`full`):** Ghép hoàn chỉnh phần import, tính toán và vẽ lên trình duyệt.
   - **Code tính toán sử dụng thư viện (`with-lib`):** Chỉ phần code gọi API của `fast*`.
   - **Code tính toán không sử dụng thư viện (`without-lib`):** Mã nguồn **JavaScript thuần** (0 `import`) tự cài đặt thuật toán/công thức tương đương để đối chiếu.
   - **Code vẽ lên trình duyệt (`render-browser`):** Chỉ phần code dựng `SceneIR` và render `SVG` / `CanvasDriver` / bảng dữ liệu lên trình duyệt.
3. Hỗ trợ **chế độ So sánh Song song** (`Dùng thư viện` vs `JS thuần`), **chạy thử trực tiếp trên trình duyệt** (cả JS thuần lẫn code `fast*` vẽ SVG/Canvas/Theme), và **kiểm định tự động trên Node thật** qua `atlas:verify`.

---

## 2. Lộ trình Triển khai Chi tiết (5 Giai đoạn)

### Giai đoạn 1: Hợp đồng Dữ liệu & Kho Lưu trữ `library-examples/` ✅
- [x] **1.1. Mở rộng `src/types/atlas.ts`:**
  - Thêm `LibraryExampleCodeTab` (`'full' | 'with-lib' | 'without-lib' | 'render-browser'`), `JsLibraryExampleSections` (`importsLib`, `computeWithLib`, `computeWithoutLib`, `renderBrowser`, `fullCode?`), `JsLibraryExample` (`id`, `title`, `summary`, `expectedOutput`, `tags?`, `relatedApiIds?`, `sections`).
  - Bổ sung `examples?: JsLibraryExample[]` vào `JsLibrary` và `exampleCount?: number` vào `JsLibraryStats` (nếu cần hiển thị trên ma trận).
- [x] **1.2. Thiết lập cấu trúc `JSAtlas/scripts/library-examples/`:**
  - Tạo helper `JSAtlas/scripts/library-examples/helpers.mjs` chuẩn hóa việc ghép `fullCode` từ `importsLib + computeWithLib + renderBrowser` (tránh lặp code khi authoring), và chuẩn hóa export danh sách ví dụ theo từng gói `<pkg>.mjs`.
  - Tạo sẵn module đăng ký/chỉ mục `JSAtlas/scripts/library-examples/index.mjs` ánh xạ 12 gói (`fastgeo` .. `fastappliedchemistry`), mặc định trả về `[]` cho các gói chưa nạp ví dụ theo yêu cầu.
- [x] **1.3. Cập nhật `JSAtlas/scripts/sync-js-libraries.mjs`:**
  - Nạp `examples` từ `library-examples/index.mjs` vào từng `src/data/libraries/<pkg>.ts`.
  - Cập nhật `src/data/libraries/index.ts` (nếu cần) để expose số lượng `examples` ở metadata tổng hợp cho Sidebar & Overview.

### Giai đoạn 2: Định tuyến Hash & Điều hướng Sidebar / TopBar / Overview ✅
- [x] **2.1. Nâng cấp `src/hooks/useLibraryExplorer.ts`:**
  - Mở rộng `ParsedHash` và `parseAtlasHash` / `buildAtlasHash` để nhận diện thêm route:
    - `#/<pkg>/examples` → mở chế độ xem `Examples` của thư viện `<pkg>` (tự chọn ví dụ đầu tiên nếu có).
    - `#/<pkg>/examples/<exampleId>` → mở thẳng ví dụ `<exampleId>`.
  - Giữ tương thích hoàn toàn với `#/`, `#/ecosystem`, `#/<pkg>`, `#/<pkg>/<apiId>`.
  - Expose các state & action mới: `isExamplesView`, `selectedExampleId`, `selectedExample`, `openExamples(exampleId?)`.
- [x] **2.2. Cập nhật `src/components/sidebar/Sidebar.tsx`:**
  - Đặt nút/mục **`Examples (Ví dụ ứng dụng)`** nổi bật ngay phía trên 3 khối API (`1. Compute`, `2. Graphics`, `3. SDK`), hiển thị badge số lượng ví dụ hiện có của thư viện (VD: `0` hoặc `2`).
  - Khi đang ở chế độ `Examples` (hoặc khi thư viện có ví dụ), cho phép bấm chọn nhanh từng ví dụ ngay từ Sidebar hoặc chuyển sang `LibraryExamplesView`.
- [x] **2.3. Cập nhật `src/components/layout/TopBar.tsx` & `src/components/overview/LibraryOverview.tsx`:**
  - `TopBar`: Hiển thị breadcrumb `12 gói / <Thư viện> / Examples [/ <Tiêu đề ví dụ>]`.
  - `LibraryOverview`: Thêm nút/thẻ lối tắt **"Xem Examples ứng dụng"** ở phần đầu/nội dung tổng quan để truy cập `#/<pkg>/examples` chỉ với 1 click.

### Giai đoạn 3: Giao diện Trình diễn `LibraryExamplesView` (4 Góc nhìn Code + So sánh + Live Preview) ✅
- [x] **3.1. Tạo `src/components/examples/LibraryExamplesView.tsx` & nối vào `src/App.tsx`:**
  - Xử lý 2 trạng thái:
    - **Chưa có ví dụ (`examples.length === 0`):** Hiển thị empty-state rõ ràng, nêu tóm tắt thư viện đã sẵn sàng nhận ví dụ theo yêu cầu và cấu trúc 4 góc nhìn sẽ được trình diễn tại đây.
    - **Đã có ví dụ (`examples.length > 0`):** Thanh chọn danh sách ví dụ (tabs/cards hoặc list bên trái) + Split-view 2 cột (`>= 1280px`) giống `ApiDetail`.
- [x] **3.2. Bộ chuyển 4 Góc nhìn Code & Chế độ So sánh Song song:**
  - 4 Tab chọn góc nhìn:
    1. **`Toàn bộ code`** (`full`)
    2. **`Tính toán (Dùng thư viện)`** (`with-lib`)
    3. **`Tính toán (Không dùng thư viện)`** (`without-lib`)
    4. **`Vẽ lên trình duyệt`** (`render-browser`)
  - Nút **`So sánh (Dùng thư viện vs JS thuần)`**: Chia 2 cột hiển thị đồng thời `with-lib` và `without-lib`, kèm thống kê số dòng code (`LOC`), độ dài ký tự và nút chạy đối chiếu.
  - Hỗ trợ chế độ **Chỉnh sửa trực tiếp (Live Edit)** + **Reset** + **Copy** + phím tắt `Ctrl+Enter` giống `ApiDetail`.

### Giai đoạn 4: Nâng cấp Sandbox Web Worker (`sandboxWorker.ts` & `JsLiveRunner.tsx`) ✅
- [x] **4.1. Kiểm tra & bảo đảm `src/runtime/sandboxWorker.ts` chạy trơn tru JS thuần:**
  - Khi người dùng chạy tab `without-lib` (không có câu lệnh `import`), `transformImports` cho `specifiers.size === 0` thực thi trực tiếp không báo lỗi thiếu module, hỗ trợ `import` nhiều dòng cho `importsLib`, và thu cả `console.log` nếu snippet không có câu lệnh `return`.
- [x] **4.2. Cơ chế ánh xạ mã chạy cho 4 góc nhìn trong `LibraryExamplesView`:**
  - Tab `full`: Hiển thị `fullCode` và chạy `fullCode` trên `JsLiveRunner`.
  - Tab `with-lib`: Hiển thị `importsLib + computeWithLib` và chạy chính đoạn đó để xem dữ liệu tính toán thô (JSON/Metrics).
  - Tab `without-lib`: Hiển thị `computeWithoutLib` và chạy chính đoạn JS thuần đó để đối chiếu kết quả với `with-lib`.
  - Tab `render-browser`: Hiển thị **chỉ phần `renderBrowser`**, nhưng truyền cho `JsLiveRunner` mã thực thi `fullCode` (hoặc ghép ngầm `importsLib + computeWithLib + renderBrowser`) để bản vẽ SVG / CanvasDriver / SceneIR vẫn hiển thị đầy đủ ở cột phải kèm 12 `ThemeId`, Zoom/Fullscreen và tải `.svg`/`.png`.

### Giai đoạn 5: Kiểm định Tự động & Nghiệm thu Toàn hệ thống ✅
- [x] **5.1. Mở rộng `JSAtlas/scripts/verify-examples.mjs`:**
  - Bổ sung kiểm định cho mọi `JsLibraryExample` trong `library-examples/`:
    - Chạy thành công `fullCode` trên Node thật (`ok`).
    - Chạy thành công `importsLib + computeWithLib`.
    - Chạy thành công `computeWithoutLib` (JS thuần, không phụ thuộc `fast*`).
  - In tổng kết riêng cho `Library Examples verification summary: 0 passed, 0 failed`.
- [x] **5.2. Chạy kiểm định tổng hợp & kiểm tra trình duyệt:**
  - Chạy `npm.cmd run atlas:verify` (`Registry MWE: 611 passed, 0 failed`, `All non-stub MWE: 539 passed, 0 failed`, `remaining typeof stubs: 0`, `exampleCaption coverage: 0 libraries with captions === 0`, `Library Examples: 0 passed, 0 failed`) và `npm.cmd run atlas:build` (`tsc --noEmit` + `vite build` exit code `0`).
  - Mở trình duyệt kiểm tra thực tế hash `http://localhost:3000/#/fastgeo/examples` (Sidebar, TopBar breadcrumb, empty-state 4 góc nhìn, `F5` giữ nguyên route, 0 lỗi console).

---

## 3. Ghi chú Triển khai & Rủi ro cần tránh
- **Không tự ý bịa ví dụ cho 12 gói nếu chủ dự án chưa giao đề bài cụ thể**, hoặc chỉ thêm 1 ví dụ mẫu kiểm chứng khi chủ dự án yêu cầu/đồng ý; phần khung phải hoạt động sạch ở cả trạng thái 0 ví dụ lẫn N ví dụ.
- **Không phá vỡ 611 MWE hiện có:** Toàn bộ cơ chế `mwe-registry/` và `ApiDetail` giữ nguyên hoạt động và tiếp tục pass `atlas:verify`.
- **Giữ nguyên thứ tự phân nhóm `guide-006`:** Mục `Examples` đứng độc lập phía trên 3 khối API `Compute / Graphics / SDK`, không làm xáo trộn thứ tự các nhóm Compute đã khóa.
