# Báo cáo So sánh Cấu trúc Thư mục các Dự án

Tài liệu này so sánh cấu trúc thư mục, tổ chức mã nguồn, kiểm thử, tài liệu và công cụ phát triển của 4 dự án con trong thư mục gốc `d:\0. Web Development`:
- `fastgeo.js`
- `fastcalc.js`
- `fastgraph.js`
- `faststat.js`

---

## 1. Tổng quan nhanh

| Tiêu chí | `fastgeo.js` | `fastcalc.js` | `fastgraph.js` | `faststat.js` |
| :--- | :--- | :--- | :--- | :--- |
| **Tên gói (`package.json`)** | `fastgeo` | `fastcalc.js` | `@fastgraph/core` | `faststats-js` |
| **Phiên bản** | `2.4.0` | `1.0.0` | `2.1.0` | `1.0.0` |
| **Ngôn ngữ mã nguồn** | JavaScript (`.js`) + `types.d.ts` | TypeScript (`.ts`) | TypeScript (`.ts`) | TypeScript (`.ts`) |
| **Module / Node** | ESM (`>=20.11.0`) | ESM (`>=20`) | ESM (`>=20.0.0`) | ESM (`>=20.0.0`) |
| **Package Manager** | Không khóa (`0` devDeps) | `pnpm@10.9.0` (`pnpm-lock.yaml`) | `npm` (`package-lock.json`) | `npm` (`package-lock.json`) |
| **Runtime Dependencies** | `0` | `0` | `0` | `0` |
| **Dev Dependencies** | `0` | `16` | `15` | `13` |
| **Tổng số tệp** *(trừ `node_modules`, `.git`, `dist`, `coverage`)* | `156` | `547` | `121` | `174` |
| **Số mục cấp gốc** | `12` | `31` | `23` | `27` |
| **Số entrypoints (`exports`)** | `3` (`.`, `./core`, `./draw`) | `7` (`.`, `./errors`, `./graphics`, `./serialization`, `./svg`, `./canvas`, `./types`) | `7` (`.`, `./errors`, `./table`, `./exam`, `./tikz`, `./svg`, `./canvas`) | `8` (`.`, `./core`, `./ir`, `./svg`, `./canvas`, `./codegen`, `./errors`, `./themes`) |

> **Điểm chung nổi bật:** Cả 4 dự án đều là thư viện ESM thuần (`"type": "module"`), không có runtime dependency (`dependencies: {}`), hướng tới Node.js `>=20`, và đều lưu vết quy hoạch/thiết kế thông qua các thư mục `api/` và `plans/`.

---

## 2. So sánh Thư mục Cấp gốc (Root Directory)

### 2.1. Bảng đối chiếu thành phần cấp gốc

| Nhóm | Thành phần | `fastgeo.js` | `fastcalc.js` | `fastgraph.js` | `faststat.js` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Mã nguồn & Build** | `src/` | ✅ | ✅ | ✅ | ✅ |
| | `dist/` | ❌ | ✅ | ✅ | ✅ |
| | `tsconfig.json` | ❌ | ✅ | ✅ | ✅ |
| | `tsconfig.build.json` / `tsconfig.type-tests.json` | ❌ | `type-tests` | ❌ | `build` |
| | `tsup.config.ts` | ❌ | ✅ | ✅ | ✅ |
| **Kiểm thử & QA** | `tests/` | ✅ | ✅ | ✅ | ✅ |
| | `vitest.config.ts` | ❌ | ✅ | ✅ | ✅ |
| | `playwright.config.ts` | ❌ | ✅ | ❌ | ✅ |
| | `coverage/` / `test-results/` | ❌ | ✅ / ✅ | ✅ / ❌ | ❌ / ✅ |
| | `qa_preview/` / `.test-dist/` / `.audit-bundles/` | `qa_preview/` | `.test-dist/`, `.audit-bundles/` | ❌ | ❌ |
| **Lint & Chất lượng** | `eslint.config.js` | ❌ | ❌ | ✅ | ✅ |
| | `biome.json` | ❌ | ✅ | ❌ | ❌ |
| | `.size-limit.json` | ❌ | ✅ | ✅ | ✅ |
| **Tài liệu & Quy hoạch** | `README.md` / `LICENSE` | ❌ / ❌ | ✅ / ✅ | ✅ / ✅ | ✅ / ✅ |
| | `CHANGELOG.md` / `MIGRATION.md` | ❌ / ❌ | ✅ / ✅ | ❌ / ❌ | ❌ / ✅ |
| | `docs/` | ✅ | ✅ | ✅ | ✅ |
| | `manuals/` | ❌ | ❌ | ❌ | ✅ |
| | `api/` | ✅ | ✅ | ✅ | ✅ |
| | `plans/` | ✅ | ✅ | ✅ | ✅ |
| | `design/` & `reviews/` | ✅ | ❌ | ❌ | ✅ *(rỗng)* |
| | `llms.txt` | ❌ | ❌ | ✅ | ✅ |
| | `.vitepress/` / `typedoc.json` | ❌ / ❌ | ❌ / `typedoc.json` | `.vitepress/` / ❌ | ❌ / ❌ |
| **Phát hành & CI** | `.github/` | ❌ | ✅ | ✅ | ✅ |
| | `.changeset/` | ❌ | ✅ | ✅ | ✅ |
| | `.gitignore` | ❌ | ✅ | ✅ | ✅ |
| **Ví dụ & Script** | `examples/` | ✅ | ✅ | ✅ | ✅ |
| | `scripts/` | ✅ | ✅ | ❌ | ❌ |

### 2.2. Nhận xét về cấp gốc
- **`fastgeo.js`** có cấu trúc tối giản nhất (12 mục), không dùng bundler (`tsup`), không dùng TypeScript compiler, không có `.gitignore`, `README.md`, `LICENSE` hay `.github/`. Bù lại, dự án có các thư mục quản lý chất lượng thủ công/nội bộ như `design/`, `reviews/`, `qa_preview/` và tệp nén `fastgeo-imo-2009-2010.zip`.
- **`fastcalc.js`**, **`fastgraph.js`** và **`faststat.js`** theo chuẩn thư viện TypeScript hiện đại: dùng `tsup` để build ra `dist/`, `vitest` để test, `.changeset/` để quản lý phiên bản, `.size-limit.json` để kiểm soát kích thước bundle và `.github/` cho CI.
- **Công cụ lint khác nhau:** `fastcalc.js` dùng **Biome** (`biome.json`), trong khi `fastgraph.js` và `faststat.js` dùng **ESLint** (`eslint.config.js`). `fastgeo.js` tự viết script kiểm tra ranh giới import (`scripts/lint-boundary.js`).

---

## 3. So sánh Kiến trúc Mã nguồn (`src/`)

### 3.1. `fastgeo.js/src/` (JavaScript thuần + `.d.ts`)
- `index.js`, `types.d.ts`
- `core/` (10 mục): logic hình học lõi.
- `draw/` (16 mục): dựng hình, vẽ SVG/canvas.
- `themes/` (11 mục): bộ giao diện/phong cách hiển thị.

> Không có thư mục `errors/` hay `internal/` tách riêng; kiểm soát kiến trúc bằng `scripts/lint-boundary.js`.

### 3.2. `fastcalc.js/src/` (9 thư mục con + `index.ts`)
- `core/` (3): lõi tính toán.
- `analysis/` (8): giải tích (đạo hàm, tích phân, giới hạn, ODE, Taylor...).
- `graphics/` (11): đối tượng đồ họa 2D/3D.
- `renderers/` (3): bộ kết xuất (SVG, Canvas...).
- `serialization/` (7): chuyển đổi/tuần tự hóa dữ liệu.
- `errors/` (2): hệ thống lỗi chuẩn hóa.
- `types/` (4): định nghĩa kiểu TypeScript dùng chung.
- `internal/` (8): tiện ích nội bộ không export ra ngoài.

### 3.3. `fastgraph.js/src/` (7 thư mục con + `index.ts`)
- `core/` (10): cấu trúc đồ thị lõi.
- `algorithms/` (11): thuật toán đồ thị.
- `geometry/` (5): tính toán bố cục/tọa độ hình học cho đồ thị.
- `drivers/` (12): bộ xuất/vẽ (TikZ, SVG, Canvas, Table, Exam...).
- `errors/` (3): hệ thống lỗi.
- `internal/` (9): tiện ích nội bộ.

### 3.4. `faststat.js/src/` (8 thư mục con + `index.ts`)
- `core/` (11): tính toán thống kê & xác suất lõi.
- `ir/` (6): biểu diễn trung gian (Intermediate Representation) cho biểu đồ/cảnh.
- `drivers/` (2): bộ kết xuất (SVG, Canvas).
- `codegen/` (3): sinh mã từ IR/thống kê.
- `themes/` (5): hệ thống chủ đề hiển thị.
- `errors/` (3): hệ thống lỗi.
- `internal/` (5): tiện ích nội bộ.

### 3.5. So sánh mô hình phân tầng `src/`
- **Điểm hội tụ:** Bộ ba `fastcalc.js`, `fastgraph.js`, `faststat.js` đều tách rõ `errors/` và `internal/` khỏi phần public API.
- **Đặt tên tầng xuất (output layer):** `fastgeo.js` dùng `draw/`, `fastcalc.js` dùng `renderers/`, còn `fastgraph.js` và `faststat.js` thống nhất dùng `drivers/`.
- **Quản lý giao diện:** `fastgeo.js` và `faststat.js` có thư mục `themes/` riêng; `fastcalc.js` và `fastgraph.js` tích hợp trong `graphics/` hoặc `drivers/`.

---

## 4. So sánh Cấu trúc Kiểm thử (`tests/`)

| Dự án | Runner / Công cụ | Cách phân chia thư mục trong `tests/` |
| :--- | :--- | :--- |
| **`fastgeo.js`** | Node test runner (`node --test`) | Chia **theo module**: `core/` (22), `draw/` (8), `themes/` (8), `integration/` (1) |
| **`fastcalc.js`** | Vitest + Playwright + `harness.mjs` | Chia **theo loại kiểm thử**: `unit/` (9), `property/` (3), `runtime/` (5), `types/` (3), `parity/` (4) |
| **`fastgraph.js`** | Vitest + Type tests | Chia **theo loại kiểm thử**: `unit/` (19), `property/` (1), `runtime/` (1), `types/` (1) |
| **`faststat.js`** | Vitest + Playwright | Chia **theo môi trường & loại**: `unit/` (11), `browser/` (2), `ssr/` (1), `types/` (1) |

- `fastgeo.js` bám sát cấu trúc 1-1 với `src/`.
- `fastcalc.js`, `fastgraph.js` và `faststat.js` phân loại theo chiến lược kiểm thử (unit, property-based, type-level, runtime/SSR/browser).

---

## 5. So sánh Tài liệu (`docs/`, `manuals/`, `api/`, `plans/`) và `examples/`

### 5.1. Tài liệu hướng dẫn (`docs/` & `manuals/`)
- **`fastgeo.js/docs/`**: Chỉ chứa 1 tệp `ADAPTER_MAP.json` (chưa có bộ tài liệu hướng dẫn Markdown).
- **`fastcalc.js/docs/`**: Chia thành `guides/` và `reference/`, kết hợp `typedoc.json` để sinh API docs.
- **`fastgraph.js/docs/`**: Bộ 8 bài viết đánh số chuẩn hóa (`01-getting-started.md` đến `08-performance-ssr-migration.md`), tích hợp `.vitepress/`.
- **`faststat.js/manuals/`**: Dùng tên thư mục `manuals/` thay cho `docs/`, nhưng sử dụng **cùng cấu trúc 8 bài đánh số** (`01-getting-started.md` đến `08-performance-security-ssr.md`).

### 5.2. Tài liệu đặc tả & Kế hoạch (`api/`, `plans/`, `design/`, `reviews/`)
- Cả 4 dự án đều duy trì `api/` (1–2 tệp đặc tả API) và `plans/` (3 tệp kế hoạch triển khai theo từng giai đoạn).
- `fastgeo.js` là dự án có nội dung thực tế trong `design/` (1 tệp) và `reviews/` (1 tệp); `faststat.js` tạo sẵn 2 thư mục này nhưng hiện đang để trống.
- `fastgraph.js` và `faststat.js` bổ sung `llms.txt` ở thư mục gốc để hỗ trợ AI/LLM đọc ngữ cảnh thư viện.

### 5.3. Thư mục `examples/`
- **`fastgeo.js/examples/`** (7 mục): Các trang HTML tĩnh (`imo-2009-p2.html`, `imo-2009-p4.html`, `imo-2010-p2.html`, `imo-2010-p4.html`, `index.html`), `fastgeo.bundle.js` và `assets/`.
- **`fastgraph.js/examples/`** (6 thư mục): Các dự án mẫu theo kịch bản đánh số `01-node-quickstart/` đến `05-visual-drivers-gallery/` (bao gồm Vite worker, Next.js SSR TikZ).
- **`faststat.js/examples/`** (17 mục): Hệ thống ví dụ đánh số `01-` đến `09-` kèm `_shared/`, `nextjs-ssr/`, `node-headless-svg/`, `vite-canvas-interactive/`, `scripts/`, `tsconfig.base.json`.
- **`fastcalc.js/examples/`** (20 mục): Quy mô lớn nhất, gồm `01-` đến `09-` (kèm thư mục build `.output/`), các script `.mjs` độc lập và các app mẫu (`nextjs-ssr/`, `vite-canvas-renderer/`, `vite-showcase/`, `vite-svg-renderer/`).

---

## 6. Tổng kết & Gợi ý Chuẩn hóa

1. **Mức độ trưởng thành về cấu trúc:**
   - `fastgeo.js` mang tính nguyên mẫu/nhẹ (pure JS, không bundler, không devDependencies).
   - `fastcalc.js`, `fastgraph.js`, `faststat.js` đã chuẩn hóa thành gói TypeScript hoàn chỉnh với `tsup`, `vitest`, `.changeset/`, `.size-limit.json`, `.github/`.
2. **Những điểm có thể đồng bộ nếu muốn thống nhất bộ 4 thư viện `fast*`:**
   - **Thống nhất tên thư mục tài liệu:** Chọn hẳn `docs/` (như `fastcalc.js`, `fastgraph.js`) hoặc `manuals/` (như `faststat.js`) thay vì dùng song song.
   - **Thống nhất linter & package manager:** `fastcalc.js` dùng `biome` + `pnpm`, trong khi `fastgraph.js` và `faststat.js` dùng `eslint` + `npm`.
   - **Dọn dẹp thư mục rỗng/tệp tạm:** `faststat.js` đang có `design/` và `reviews/` rỗng; `fastcalc.js` có `debug.log`, `.test-dist/`, `.audit-bundles/` ở gốc; `fastgeo.js` có `fastgeo-imo-2009-2010.zip` ở gốc.
   - **Bổ sung cho `fastgeo.js`:** Thêm `.gitignore`, `README.md`, `LICENSE` nếu dự án dự kiến phát hành hoặc dùng chung quy trình với 3 dự án còn lại.
