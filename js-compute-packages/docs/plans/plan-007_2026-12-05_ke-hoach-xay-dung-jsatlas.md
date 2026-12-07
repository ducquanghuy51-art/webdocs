# Kế hoạch Xây dựng JSAtlas cho `fastcalc`, `fastgeo`, `fastgraph`, `faststat`

**Mã tài liệu:** `plan-007`  
**Ngày lập:** 2026-12-05  
**Căn cứ thiết kế:** [design-001_2026-12-05_app-interface-feasibility.md](../design/app-interface/design-001_2026-12-05_app-interface-feasibility.md)  
**Hệ quy chiếu giao diện:** `TeXAtlas` (`D:\Docs Business\TeX Packages\TeX-Compute Packages\TeXAtlas`)

---

## 1. Mục tiêu & Nguyên tắc Thiết kế

Xây dựng ứng dụng **JSAtlas** tại `JS-Compute Packages/JSAtlas/` với **giao diện và trải nghiệm tra cứu tương đồng 1:1 với TeXAtlas**, đồng thời tận dụng lợi thế 100% browser-safe của 4 thư viện (`fastgeo`, `fastcalc.js`, `@fastgraph/core`, `faststats-js`) để chạy thử code trực tiếp trên trình duyệt mà không cần backend compiler.

### Các quy chuẩn UI kế thừa từ TeXAtlas
1. **Bố cục 3 vùng (`App.tsx`):**
   - **Sidebar trái (`Sidebar.tsx` + `LibrarySwitcher.tsx`):**
     - Bộ chuyển đổi nhanh giữa 4 thư viện (`fastgeo`, `fastcalc.js`, `@fastgraph/core`, `faststats-js`).
     - Ô tìm kiếm lọc trực tiếp theo tên hàm/class/type/mô tả.
     - Cây phân cấp **2 nhóm lớn** trong mỗi thư viện:
       - `public`: API công khai dành cho người dùng cuối (theo các subpath `.`, `./core`, `./svg`, `./canvas`, `./themes`, `./errors`, `./ir`, `./codegen`, `./tikz`, ...).
       - `internal`: Hàm/tiện ích lõi nội bộ (`src/internal/`).
     - **Mặc định đóng** cả nhóm lớn lẫn nhóm con khi khởi tạo hoặc vừa chuyển thư viện; chỉ mở khi người dùng bấm hoặc khi đang tìm kiếm (`useLibraryExplorer.ts`).
   - **Thanh tiêu đề trên cùng (`TopBar.tsx`):**
     - Breadcrumb 4 cấp: `<Tên thư viện> / <Nhóm lớn> / <Nhóm API> / <Tên API>`.
     - Nút mở menu trên mobile và nút chuyển đổi Dark/Light theme (`useTheme.ts`).
   - **Vùng nội dung chính (`Main`):**
     - Khi chưa chọn API: hiển thị **`LibraryOverview.tsx`** (thống kê số nhóm/API, thẻ chuyển nhanh thư viện, và 1 ví dụ tiêu biểu chạy trực tiếp).
     - Khi đã chọn API: hiển thị **`ApiDetail.tsx`** gồm **5 phần chuẩn**:
       1. Định nghĩa / Bản chất API (Definition & Subpath export).
       2. Phụ thuộc module & API liên quan (có `targetId` để nhảy chéo nhanh giữa `public` và `internal`).
       3. Cú pháp sử dụng & bảng tham số / kiểu trả về (`signature`, `parameters[]`, `returnType`).
       4. Ví dụ code minh họa (highlight cú pháp JS/TS, nút sao chép, nút **chỉnh sửa trực tiếp** và Reset).
       5. Kết quả thực thi & render trực tiếp (`JsLiveRunner.tsx`).

---

## 2. Kiến trúc Thư mục `JSAtlas/`

```text
JS-Compute Packages/JSAtlas/
├── package.json                  # React 19, Vite, Tailwind CSS v4, TypeScript, Lucide React
├── tsconfig.json
├── vite.config.ts                # Workspace aliases trỏ trực tiếp 4 gói fast*.js
├── index.html
├── scripts/
│   ├── mwe-registry/             # Ví dụ MWE chạy được cho từng gói
│   │   ├── fastgeo.mjs
│   │   ├── fastcalc.mjs
│   │   ├── fastgraph.mjs
│   │   └── faststat.mjs
│   ├── sync-js-libraries.mjs     # Kết hợp docs/reference + mwe-registry -> src/data/libraries/*.ts
│   └── verify-examples.mjs       # Chạy kiểm chứng headless toàn bộ MWE (0 lỗi runtime)
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── types/
    │   └── atlas.ts              # JsLibrary, JsMajorGroup, JsGroup, JsApiItem
    ├── hooks/
    │   ├── useLibraryExplorer.ts # State quản lý thư viện, lazy load, cây đóng/mở, tìm kiếm
    │   └── useTheme.ts           # Quản lý Dark/Light mode
    ├── runtime/
    │   ├── workerRunner.ts       # Web Worker thực thi code JS + timeout guard (chống treo tab)
    │   └── codeHighlighter.ts    # Tách token highlight cú pháp JS/TS thuần
    ├── data/
    │   └── libraries/
    │       ├── index.ts          # Registry + lazy loader (`loadLibraryById`)
    │       ├── fastgeo.ts
    │       ├── fastcalc.ts
    │       ├── fastgraph.ts
    │       └── faststat.ts
    └── components/
        ├── layout/TopBar.tsx
        ├── sidebar/{LibrarySwitcher.tsx, Sidebar.tsx}
        ├── overview/LibraryOverview.tsx
        ├── detail/ApiDetail.tsx
        └── ui/{JsCodeBlock.tsx, JsLiveRunner.tsx}
```

---

## 3. Khác biệt Trọng yếu so với TeXAtlas (Nâng cấp cho JS)

| Thành phần | TeXAtlas | JSAtlas |
| :--- | :--- | :--- |
| **Thực thi ví dụ** | Vite middleware `/api/compile-latex` + `pdflatex` + `.cache/renders` | **100% client-side** trong Web Worker (nhúng trực tiếp 4 gói ESM) |
| **Khung Preview (Mục 5)** | Ảnh PNG/SVG tĩnh từ PDF | **Đa tab tự động theo output:** `SVG` \| `Canvas` \| `JSON / Data` \| `Codegen (TikZ)` |
| **Chẩn đoán lỗi & Hiệu năng** | Thông báo lỗi biên dịch TeX | Hiển thị **thời gian chạy (ms)** và bắt lỗi chuẩn hóa từ `./errors` của từng gói |
| **Đổi theme đồ họa** | Chỉ có theme UI (Dark/Light) | Có thêm bộ chọn **theme render của thư viện** (`./themes`) ngay trên khung Preview |

---

## 4. Lộ trình Triển khai (4 Giai đoạn)

### Giai đoạn A — Khởi tạo App & Giao diện Chuẩn TeXAtlas
1. Khởi tạo `JSAtlas/` với Vite + React 19 + Tailwind CSS v4 + TypeScript + Lucide React.
2. Cấu hình `vite.config.ts` với workspace aliases cho `fastgeo`, `fastcalc.js`, `@fastgraph/core`, `faststats-js` (kèm toàn bộ subpath `./svg`, `./canvas`, `./errors`, `./themes`, ...).
3. Xây dựng `src/types/atlas.ts`, `useLibraryExplorer.ts`, `useTheme.ts`, `TopBar.tsx`, `Sidebar.tsx`, `LibrarySwitcher.tsx`, `LibraryOverview.tsx`, `ApiDetail.tsx`, `JsCodeBlock.tsx`.

### Giai đoạn B — Pipeline Đồng bộ Dữ liệu API & MWE Registry
1. Viết `scripts/sync-js-libraries.mjs` đọc dữ liệu từ `docs/reference/` của cả 4 gói (`api-surface.json`, `adapter-map.json`, TypeDoc) để tự động tạo khung nhóm `public` / `internal` và danh sách symbol.
2. Xây dựng `scripts/mwe-registry/{fastgeo,fastcalc,fastgraph,faststat}.mjs` bằng cách chuyển đổi các ví dụ trọng tâm từ `<package>/examples/` (đồ thị, giải tích, hình học, thống kê).
3. Áp dụng lazy-loading trong `src/data/libraries/index.ts` để chỉ tải dữ liệu JSON/TS của thư viện đang mở.

### Giai đoạn C — Live Sandbox Runner & Multi-Tab Preview
1. Xây dựng `JsLiveRunner.tsx` và `workerRunner.ts` (Web Worker + timeout guard ~3000ms) cho phép người dùng sửa code trực tiếp ở Mục 4 và xem kết quả cập nhật tức thì ở Mục 5.
2. Hỗ trợ hiển thị đồng thời nhiều loại đầu ra:
   - Chuỗi SVG render trực tiếp trong DOM.
   - Scene/Draw callback vẽ lên `<canvas>` thật.
   - Object/JSON/Table/TikZ codegen output.
   - Bắt và format lỗi từ `./errors`.

### Giai đoạn D — Kiểm chứng & Tích hợp Hệ sinh thái
1. Viết `scripts/verify-examples.mjs` chạy headless toàn bộ MWE của 4 gói, đảm bảo 100% ví dụ không lỗi runtime.
2. Thêm script `"atlas:dev"` và `"atlas:build"` vào `package.json` gốc của workspace.
3. Gắn liên kết điều hướng qua lại giữa `docs-portal/` (VitePress) và `JSAtlas/`.
