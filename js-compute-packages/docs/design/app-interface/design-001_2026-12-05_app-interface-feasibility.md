# Đánh giá Khả năng Xây dựng App Interface (kiểu TeXAtlas) cho JS-Compute Packages

**Ngày đánh giá:** 2026-12-05  
**Tham chiếu đối chứng:** `D:\Docs Business\TeX Packages\TeX-Compute Packages\TeXAtlas`  
**Workspace mục tiêu:** `d:\Course Business\JS Packages\JS-Compute Packages` (`fast-ecosystem-workspace`)

---

## 1. Kết luận Tổng quan

**Khả thi rất cao — và thậm chí vượt trội hơn TeXAtlas về mặt kiến trúc vận hành.**

Toàn bộ 4 thư viện trong `JS-Compute Packages` (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`) đều:
1. **Không có runtime dependency** (`dependencies` rỗng ở cả 4 `package.json`).
2. **100% browser-safe ở tầng `src/`** (không có import `node:*`, `fs`, `path` trong `src/` của bất kỳ gói nào).
3. **Đã có sẵn driver đồ họa SVG và Canvas** (cùng các output cấu trúc như SceneIR, JSON, Table, Exam, TikZ codegen tùy gói) và đã có các app mẫu chạy trên Vite / Next.js / Web Worker trong `examples/apps/`.

Nhờ đó, một ứng dụng tra cứu + thử nghiệm tương tác (tạm gọi là **JSAtlas** hoặc **FastAtlas**) mô phỏng UX của **TeXAtlas** có thể chạy **100% client-side (static SPA)**, thực thi code trực tiếp trong trình duyệt với độ trễ tính bằng mili-giây, **không cần backend server biên dịch và không cần disk cache** như cơ chế `pdflatex` của TeXAtlas.

---

## 2. Phân tích Kiến trúc TeXAtlas (Hệ quy chiếu)

Qua khảo sát `TeXAtlas`, ứng dụng này được xây dựng trên nền **React 19 + Vite 8 + Tailwind CSS v4 + TypeScript + Lucide React + Motion + KaTeX**, với các đặc điểm cốt lõi:

### 2.1. Mô hình dữ liệu & phân cấp (`src/types/latex.ts`, `src/data/libraries/`)
- Quản lý **12 thư viện độc lập** (`LatexLibrary`), chuyển đổi qua `LibrarySwitcher` ở sidebar.
- Mỗi thư viện chia cứng thành **2 nhóm lớn (`LatexMajorGroup`)**:
  - `public`: Lệnh dành cho người dùng cuối.
  - `internal`: Lệnh ngầm/lõi được định nghĩa trong gói.
- Bên dưới nhóm lớn là các nhóm chuyên đề (`LatexGroup`) và từng mục tra cứu (`LatexCommand`).
- Mỗi mục chi tiết (`CommandDetail.tsx`) hiển thị **5 phần chuẩn**:
  1. Định nghĩa / bản chất (Definition).
  2. Phụ thuộc gói & phụ thuộc lệnh (có `targetId` để nhảy chéo giữa các mục, kể cả từ `public` sang `internal`).
  3. Cú pháp & bảng tham số (`signature`, `parameters[]`).
  4. Ví dụ code minh họa (highlight cú pháp, sao chép, và **chỉnh sửa trực tiếp**).
  5. Kết quả render trực tiếp (`LatexLiveRenderer.tsx`).

### 2.2. Cơ chế Render của TeXAtlas (`vite.config.ts` & `LatexLiveRenderer.tsx`)
- Vì trình duyệt không thể tự biên dịch LaTeX/TikZ thuần, `TeXAtlas` phải dựng middleware `/api/compile-latex` trong `vite.config.ts`:
  - Gọi process LaTeX ở máy chủ (`MAX_CONCURRENT_COMPILES = 2`).
  - Chuyển PDF thành ảnh PNG/DataURL và lưu cache trên ổ đĩa tại `.cache/renders/`.
  - Kèm LRU cache phía client (`CLIENT_CACHE_MAX = 150`) và `scripts/verify-renders.mjs` để kiểm tra toàn bộ MWE.
- **Hệ quả:** TeXAtlas phụ thuộc vào môi trường local/server có cài TeX Live; tốc độ phản hồi khi sửa code phụ thuộc vào thời gian spawn process biên dịch.

---

## 3. Hiện trạng JS-Compute Packages

Workspace `fast-ecosystem-workspace` hiện gồm 4 package chuẩn ESM (`"type": "module"`):

| Thư mục | Tên npm (`package.json`) | Phiên bản | Subpath `exports` chính | Tài liệu API hiện có | App mẫu (`examples/apps/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `fastgeo.js` | `fastgeo` | `2.4.0` | `.`, `./core`, `./drivers`, `./draw` | `src/types/index.d.ts`, `docs/reference/adapter-map.json`, `api/` | `README.md` (chưa có app Vite riêng) |
| `fastcalc.js` | `fastcalc.js` | `1.0.0` | `.`, `./errors`, `./graphics`, `./serialization`, `./svg`, `./canvas`, `./types` | `docs/reference/` (TypeDoc HTML), `api/` | `nextjs-ssr`, `vite-canvas-renderer`, `vite-showcase`, `vite-svg-renderer` |
| `fastgraph.js` | `@fastgraph/core` | `2.1.0` | `.`, `./errors`, `./table`, `./exam`, `./tikz`, `./svg`, `./canvas` | `docs/05-api-reference.md` (135 public symbols, 1319 dòng) | `03-vite-worker-nphard`, `04-nextjs-ssr-tikz` |
| `faststat.js` | `faststats-js` | `1.0.0` | `.`, `./core`, `./ir`, `./svg`, `./canvas`, `./codegen`, `./errors`, `./themes` | `docs/05-api-reference.md` (298 symbols, 3165 dòng) | `nextjs-ssr`, `node-headless-svg`, `vite-canvas-interactive` |

Ngoài ra, workspace đã có **`docs-portal/`** sử dụng **VitePress** để gộp tài liệu tĩnh (`docs/01..08`) của cả 4 gói thông qua `rewrites`.

---

## 4. So sánh Khả năng Áp dụng (TeXAtlas vs. JSAtlas)

| Khía cạnh | TeXAtlas (LaTeX) | JSAtlas (JS-Compute Packages) | Đánh giá |
| :--- | :--- | :--- | :--- |
| **Thực thi & Render trực tiếp** | Cần Vite middleware `/api/compile-latex` gọi TeX CLI + disk cache | Chạy **100% trong trình duyệt** bằng JS/ESM trực tiếp | **Thuận lợi hơn hẳn** — deploy static được (GitHub Pages / Vercel / Cloudflare) |
| **Tốc độ phản hồi khi sửa code** | ~0.5–3s (spawn process + convert ảnh) | **< 5ms** cho đa số API; có thể đẩy bài nặng sang Web Worker | **Trải nghiệm real-time**, hỗ trợ slider/tham số động |
| **Định dạng đầu ra (Preview)** | Ảnh PNG/SVG tĩnh từ PDF + KaTeX fallback | **Đa chế độ**: Live SVG, Live HTML5 Canvas, JSON/Numerical Result, SceneIR, LaTeX/TikZ Codegen | **Giàu thông tin hơn** — khớp với kiến trúc multi-driver của hệ sinh thái |
| **Phân cấp `public` / `internal`** | Macro người dùng vs macro nội bộ `.sty` | Public `exports` (`.`, `./svg`, `./canvas`, `./errors`, ...) vs `src/internal/` | **Tương thích hoàn toàn** |
| **Cross-jump phụ thuộc (`targetId`)** | Nhảy giữa các macro cùng thư viện | Nhảy giữa hàm/class, error code (`./errors`), và type/IR liên quan | **Rất hữu ích** cho debug & tra cứu |
| **Mức độ đồng bộ cấu trúc giữa 4 gói** | 9 gói Compute đồng nhất cấu trúc `.sty` + `mwe-registry` | `fastcalc.js`, `fastgraph.js`, `faststat.js` build ra `dist/`; riêng `fastgeo.js` export thẳng `./src/index.js` | **Cần chuẩn hóa nhẹ** cách import workspace trong bundler (alias Vite) |

---

## 5. Điểm Nghẽn & Rủi ro Kỹ thuật cần Lưu ý

1. **Thực thi code người dùng sửa trực tiếp (Live Sandbox):**
   - Trong TeXAtlas, người dùng sửa LaTeX và gửi lên server local.
   - Trong JSAtlas, người dùng sửa code JavaScript/ESM trên trình duyệt. Nếu dùng `new Function` / `AsyncFunction` trực tiếp trên main thread, một vòng lặp vô hạn (ví dụ khi sửa thuật toán đồ thị trong `fastgraph.js`) có thể làm treo tab.
   - **Giải pháp:** Chạy phần tính toán nặng (hoặc toàn bộ eval) trong **Web Worker** (học theo mẫu `fastgraph.js/examples/apps/03-vite-worker-nphard`) với timeout guard, rồi truyền kết quả SVG string / SceneIR / Canvas commands về main thread để vẽ.

2. **Chuẩn hóa dữ liệu đầu vào (Metadata Extraction) cho 4 gói:**
   - Số lượng API của JS-Compute Packages rất lớn (riêng `fastgraph.js` có 135 symbols, `faststat.js` có 298 symbols). Nhập tay toàn bộ như MWE registry sẽ tốn nhiều công sức và dễ lệch phiên bản.
   - **Giải pháp:** Kết hợp **trích xuất tự động** (dùng TypeScript Compiler API hoặc JSON từ TypeDoc/d.ts để lấy `signature`, `parameters`, `returnType`, `JSDoc`, `subpath`) + **bộ MWE thủ công** cho các ví dụ có đồ họa SVG/Canvas đẹp (tái sử dụng từ `examples/` sẵn có).

3. **Sự khác biệt nhỏ giữa `fastgeo.js` và 3 gói còn lại:**
   - `fastcalc.js`, `fastgraph.js`, `faststat.js` đều có bước `build` ra `dist/`, còn `fastgeo.js` export trực tiếp `./src/index.js` và dùng `src/types/index.d.ts`.
   - Khi cấu hình `vite.config.ts` của JSAtlas, nên trỏ workspace aliases trực tiếp (hoặc qua npm workspaces `fastgeo`, `fastcalc.js`, `@fastgraph/core`, `faststats-js`) để đảm bảo hot-reload khi phát triển.

4. **Phân vai với `docs-portal/` (VitePress):**
   - `docs-portal/` giải quyết tốt nhu cầu **đọc tài liệu hướng dẫn dài** (`01-getting-started` đến `08-performance-security-ssr`).
   - App interface kiểu TeXAtlas nên đóng vai trò **API Atlas & Interactive Playground** (tra cứu nhanh từng hàm/class/type/error + chạy thử SVG/Canvas tại chỗ), đặt thành một app riêng trong workspace (ví dụ `atlas/` hoặc `app-atlas/`) và liên kết chéo hai chiều với `docs-portal/`.

---

## 6. Kiến trúc Đề xuất cho JSAtlas

```text
JS-Compute Packages/
├── docs-portal/                  # VitePress: Hướng dẫn & khái niệm (01..08)
├── atlas/                        # App Interface kiểu TeXAtlas (React + Vite + Tailwind v4)
│   ├── scripts/
│   │   ├── extract-api.mjs       # Đọc .d.ts / src/exports để sinh skeleton metadata
│   │   ├── mwe-registry/         # Ví dụ chạy được (re-use từ examples/) cho từng gói
│   │   └── verify-mwe.mjs        # Chạy thử toàn bộ MWE headless để đảm bảo 0 lỗi runtime
│   └── src/
│       ├── types/api.ts          # JsLibrary, JsMajorGroup (public/internal), JsApiGroup, JsApiItem
│       ├── data/libraries/       # fastgeo.ts, fastcalc.ts, fastgraph.ts, faststat.ts
│       ├── runtime/
│       │   ├── sandboxWorker.ts  # Web Worker thực thi code JS + timeout guard
│       │   └── previewAdapters/  # Render SVG, HTML5 Canvas, JSON/SceneIR, TikZ/Codegen
│       └── components/
│           ├── layout/           # TopBar (breadcrumb 4 cấp + theme toggle)
│           ├── sidebar/          # LibrarySwitcher + Sidebar (mặc định đóng, lọc từ khóa)
│           ├── overview/         # LibraryOverview (thống kê API + featured live demo)
│           └── detail/           # ApiDetail (5 phần chuẩn + Live Multi-Tab Preview)
```

### Đề xuất mở rộng UI so với TeXAtlas (Phù hợp với JS)
- **Preview đa tab ở mục 5:** `SVG` | `Canvas` | `Data / JSON` | `Codegen (TikZ/LaTeX)` (tự động ẩn các tab không áp dụng cho API đó).
- **Hiển thị Execution Metrics & Error Inspector:** Hiển thị thời gian chạy (ms) và bắt lỗi chuẩn hóa từ `./errors` (mã lỗi, gợi ý khắc phục) ngay trong khung preview.
- **Tích hợp Theme Switcher của chính các gói:** Cho phép đổi theme render (ví dụ `fastcalc.js`, `fastgeo.js`, `faststat.js` đều có hệ thống `themes`) ngay trên thanh preview.

---

## 7. Lộ trình Triển khai Đề xuất

1. **Giai đoạn 1 — Khung App & Pipeline Dữ liệu (MVP):**
   - Khởi tạo `atlas/` (Vite + React + Tailwind v4 + TypeScript), tái sử dụng layout 3 vùng (TopBar, Sidebar + LibrarySwitcher, Main Detail/Overview) từ TeXAtlas.
   - Viết `extract-api.mjs` quét 4 gói để sinh khung `public` / `internal` groups.
   - Dựng `sandboxRunner` chạy in-browser với tab `SVG`, `Canvas`, `JSON`.
2. **Giai đoạn 2 — Phủ MWE & Verification:**
   - Chuyển đổi các ví dụ trọng tâm từ `examples/` của cả 4 gói vào `mwe-registry/`.
   - Viết `verify-mwe.mjs` chạy trong Node/Vitest để đảm bảo 100% ví dụ trong Atlas chạy không lỗi khi release package.
3. **Giai đoạn 3 — Web Worker & Tích hợp `docs-portal`:**
   - Bọc phần eval vào Web Worker với timeout guard (đặc biệt cho `fastgraph.js`).
   - Gắn link điều hướng hai chiều giữa `docs-portal/` và `atlas/`.
