# Kế hoạch Đồng bộ Toàn diện Hệ sinh thái `fast*.js`

Kế hoạch này cụ thể hóa các hướng đề xuất trong [rev-004_2026-11-29_de-xuat-dong-bo-tiep-theo.md](file:///d:/0.%20Web%20Development/rev-004_2026-11-29_de-xuat-dong-bo-tiep-theo.md) thành lộ trình triển khai **4 Đợt (Waves)** có thứ tự ưu tiên rõ ràng, tiêu chí nghiệm thu định lượng và kiểm soát rủi ro chặt chẽ cho cả 4 dự án (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`).

---

## Tổng quan Lộ trình 4 Đợt

| Đợt | Trọng tâm | Mức độ rủi ro | Mục tiêu đầu ra |
| :--- | :--- | :---: | :--- |
| **Đợt 1** | Metadata gói, Quality Gates & Coverage | Rất thấp | `engines.node` & `sideEffects` đồng bộ; `verify-structure.mjs` kiểm tra broken links; `fastcalc.js/test:vitest` xanh 100% |
| **Đợt 2** | Root Workspace, Công cụ duy nhất & `llms.txt` | Thấp | Root workspace điều phối 4 dự án; 1 PM + 1 Linter duy nhất; `llms.txt` chuẩn hóa toàn hệ sinh thái |
| **Đợt 3** | Error Contract, 10 Theme Tokens & RenderOptions | Trung bình | Cùng chuẩn lỗi, cùng bảng 10 theme và cùng chữ ký options `svg`/`canvas`/`tikz` |
| **Đợt 4** | TypeScript cho `fastgeo.js`, Docs Portal & Package Scope | Trung bình – Cao | 4/4 dự án build qua `tsup` + `publint` + `attw`; 1 cổng VitePress chung; lộ trình scope `@fastmath/*` |

---

## Đợt 1: Metadata Gói, Quality Gates & Coverage (Ưu tiên 1)

### 1.1. Đồng bộ `package.json` Metadata
- **Hành động:**
  - Chuẩn hóa `"engines": { "node": ">=20.11.0" }` ở cả 4 dự án (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`).
  - Bổ sung `"sideEffects": false` vào [fastgeo.js/package.json](file:///d:/0.%20Web%20Development/fastgeo.js/package.json) (3 dự án còn lại đã có).
  - Đảm bảo `"files"` trong cả 4 `package.json` đều bao gồm `dist` (hoặc `src` với `fastgeo.js`), `README.md`, `LICENSE`, `CHANGELOG.md`, `MIGRATION.md`.

### 1.2. Nâng cấp [verify-structure.mjs](file:///d:/0.%20Web%20Development/verify-structure.mjs) thành Quality Gate tổng hợp
- **Bổ sung 3 kiểm tra mới:**
  1. **Metadata check:** Kiểm tra `engines.node === ">=20.11.0"` và `sideEffects === false` trong `package.json` của 4 dự án.
  2. **Broken Markdown Links check:** Quét toàn bộ liên kết nội bộ `[...](...)` trong `README.md`, `MIGRATION.md`, `docs/*.md` của từng dự án; báo lỗi nếu tệp đích không tồn tại.
  3. **Exports Target check:** Kiểm tra mọi đường dẫn trong `package.json` `exports` đều tồn tại (trên `src/` hoặc `dist/`).

### 1.3. Xử lý Branch Coverage ở `fastcalc.js` (`test:vitest`)
- **Hiện trạng:** `pnpm run test:vitest` đang fail ngưỡng coverage nhánh (`81.09%` < `92%` ở `src/internal/`, `77.82%` < `100%` ở `core/analysis/serialization/graphics`).
- **Hành động:**
  1. Chạy báo cáo coverage chi tiết để xác định các file/nhánh chưa được phủ (ví dụ `graphics.ts`, `payloads.ts`).
  2. Bổ sung unit test cho các nhánh biên (edge cases, error branches) còn thiếu trong `tests/unit/`.
  3. Điều chỉnh ngưỡng trong `vitest.config.ts` về mức thực tế khả thi (ví dụ `85%`–`95%` tùy module) nếu có nhánh phòng thủ không thể kích hoạt từ public API, đảm bảo `pnpm run test:vitest` **PASS 100%**.

**Tiêu chí nghiệm thu Đợt 1:**
- `node verify-structure.mjs` **PASS** (bao gồm check metadata + broken links + exports).
- `pnpm run test:vitest` ở `fastcalc.js` **PASS**.

---

## Đợt 2: Root Workspace, Công cụ Duy nhất & `llms.txt` (Ưu tiên 2)

### 2.1. Thiết lập Hybrid Workspace ở Thư mục Gốc (`d:\0. Web Development\`)
- **Mục tiêu:** Chạy kiểm tra/build toàn hệ sinh thái bằng 1 lệnh duy nhất từ gốc mà vẫn giữ 4 dự án độc lập.
- **Tạo `d:\0. Web Development\package.json` (private root):**
  - Scripts điều phối:
    - `verify:structure`: `node verify-structure.mjs`
    - `lint:all`: chạy `lint` trên cả 4 dự án
    - `test:all`: chạy `test` trên cả 4 dự án
    - `build:all`: chạy `build` trên các dự án TS + `build:examples` trên `fastgeo.js`
    - `verify:all`: chạy tuần tự `verify:structure` → `lint:all` → `test:all` → `build:all`

### 2.2. Thống nhất 1 Package Manager & 1 Linter duy nhất
- **Lựa chọn khuyến nghị:** **`pnpm` + `Biome`** (hoặc **`npm` + `ESLint`** nếu không muốn cài `pnpm`).
- **Nếu chọn `pnpm` + `Biome`:**
  1. Tạo `pnpm-workspace.yaml` ở gốc trỏ tới `fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`.
  2. Tạo `biome.base.json` ở gốc; mỗi dự án dùng `biome.json` kế thừa (`"extends": ["../biome.base.json"]`).
  3. Chuyển `fastgraph.js` và `faststat.js` từ `eslint.config.js` + `package-lock.json` sang `biome.json` + `pnpm-lock.yaml` (giữ `dpdm` / `madge` trong `check:cycles`).
  4. Cập nhật `.github/workflows/{ci.yml,release.yml}` ở cả 4 dự án dùng `pnpm/action-setup` + `pnpm`.
- **Nếu chọn `npm` + `ESLint`:**
  1. Tạo `eslint.base.mjs` ở gốc; dùng chung cho cả 4 dự án.
  2. Chuyển `fastcalc.js` từ `biome.json` + `pnpm-lock.yaml` sang `eslint.config.js` + `package-lock.json`.
  3. Thêm `eslint` devDependency tối thiểu cho `fastgeo.js` (kết hợp `lint-boundary.mjs`).

### 2.3. Chuẩn hóa `llms.txt` toàn Hệ sinh thái
- Tạo `d:\0. Web Development\llms.txt` tổng quan cho cả 4 thư viện (`fastgeo`, `fastcalc`, `fastgraph`, `faststat`).
- Chuẩn hóa `llms.txt` trong từng dự án theo **cùng 1 template 5 mục**:
  1. `# <Package Name>` + mô tả 1 dòng
  2. `## Entrypoints`
  3. `## Core API & Quick Example` (3–5 dòng code mẫu thực tế)
  4. `## Error Codes & Troubleshooting`
  5. `## Documentation Index` (liệt kê `docs/01-`..`08-`)

**Tiêu chí nghiệm thu Đợt 2:**
- Lệnh `verify:all` từ thư mục gốc chạy thành công từ đầu đến cuối với **0 lỗi**.
- Cả 4 dự án dùng **cùng 1 Package Manager** và **cùng 1 Linter**.

---

## Đợt 3: Đồng bộ Error Contract, 10 Theme Tokens & RenderOptions (Ưu tiên 3)

### 3.1. Chuẩn hóa Error Contract (`src/errors/`)
- **Định dạng lớp lỗi thống nhất** (áp dụng cho `FastGeoError`, `FastCalcError`, `FastGraphError`, `FastStatsError`):
  - Thuộc tính bắt buộc trên instance: `name`, `code`, `message`, `module?`, `details?`, `severity` (`'error' | 'warning'`).
  - Export chuẩn từ `<pkg>/errors`:
    - Lớp lỗi chính (`Fast*Error`)
    - Hằng số mã lỗi (`FAST*_ERROR_CODES`)
    - Type guards: `isFast*Error(err)`, `isFast*ErrorCode(code)`
- **Tương thích ngược:** Giữ nguyên các thuộc tính đặc thù hiện có (như `command`, `objectId` của `FastGeoError` hay `ERROR_CODE_TO_TEX` của `faststats-js`) dưới dạng optional/bổ sung để không phá vỡ test cũ.

### 3.2. Chuẩn hóa Bộ 10 Theme Tokens (`src/themes/`)
- **Danh sách 10 ID theme chuẩn chung cho cả 4 thư viện:**
  1. `ams-classic`
  2. `swiss-editorial`
  3. `cinema-dark`
  4. `blueprint-cad`
  5. `chalkboard-atelier`
  6. `nordic-textbook`
  7. `manuscript-parchment`
  8. `risograph-studio`
  9. `obsidian-glass`
  10. `exam-universal`
- **Cấu trúc Theme Token chuẩn:**
  - `id`, `name`, `mode` (`'light' | 'dark'`)
  - `colors`: `{ background, foreground, primary, secondary, accent, grid, axis, muted }`
  - `stroke`: `{ width, gridWidth, axisWidth, dashArray }`
  - `typography`: `{ fontFamily, fontSize, labelSize }`
- **Triển khai:** Đồng bộ bảng token này vào `fastgeo.js/src/themes/`, `faststat.js/src/themes/`, `fastgraph.js/src/drivers/*-themes.ts` và `fastcalc.js/src/graphics/` (hoặc tách `src/themes/` cho `fastcalc.js` và `fastgraph.js`).

### 3.3. Chuẩn hóa Giao diện `drivers/` (`RenderOptions`)
- Thống nhất bộ tùy chọn cơ sở cho mọi hàm xuất SVG / Canvas / TikZ:
  - `width?: number`
  - `height?: number`
  - `padding?: number`
  - `theme?: ThemeId | ThemeToken`
  - `background?: string`
  - `responsive?: boolean`

**Tiêu chí nghiệm thu Đợt 3:**
- Có bộ test parity kiểm chứng cùng 1 `themeId` (trong 10 theme chuẩn) hoạt động hợp lệ trên cả 4 thư viện.
- Toàn bộ unit tests, type tests và browser tests đều **PASS**.

---

## Đợt 4: Nâng cấp `fastgeo.js`, Unified Docs Portal & Package Naming (Ưu tiên 4)

### 4.1. Đưa `fastgeo.js` lên Chuẩn Build & Typecheck Đồng bộ
- **Phương án 2 bước (an toàn, không gián đoạn):**
  - **Bước 4.1a:** Thêm `tsconfig.json` bật `allowJs: true`, `checkJs: true`, `strict: true` cho `fastgeo.js`, chạy `tsc --noEmit` để kiểm tra kiểu toàn bộ `src/*.js`.
  - **Bước 4.1b:** Thêm `tsup.config.ts` + `publint` + `attw` (hoặc chuyển dần `src/**/*.js` → `src/**/*.ts`) để `fastgeo.js` có `dist/`, `npm run build`, `npm run typecheck`, và `npm run verify:pkg` giống hệt 3 dự án còn lại.

### 4.2. Cổng Tài liệu Hợp nhất (Unified VitePress Portal)
- Tạo cấu hình VitePress dùng chung tại gốc (hoặc `docs-portal/`) đọc trực tiếp 4 thư mục `<project>/docs/01-..08-` làm 4 khu vực điều hướng (`/geo/`, `/calc/`, `/graph/`, `/stat/`).
- Loại bỏ `.vitepress/` riêng lẻ khỏi `fastgraph.js/docs/.vitepress/` sau khi cổng chung hoạt động.

### 4.3. Lộ trình Chuẩn hóa Tên gói (`package.json` `name`)
- Đánh giá phát hành dưới scope thống nhất ở bản major tiếp theo:
  - `fastgeo` → `@fastmath/geo`
  - `fastcalc.js` → `@fastmath/calc`
  - `@fastgraph/core` → `@fastmath/graph`
  - `faststats-js` → `@fastmath/stat`
- Cập nhật `MIGRATION.md` ở cả 4 dự án với bảng ánh xạ đổi tên và giữ gói cũ làm deprecated alias nếu đã publish lên npm.

**Tiêu chí nghiệm thu Đợt 4:**
- 4/4 dự án đều có `typecheck`, `build`, `publint --strict`, `attw`, `size-limit` xanh 100%.
- Cổng VitePress build tĩnh thành công không có broken links.

---

## 5. Rủi ro & Nguyên tắc Kiểm soát

1. **Breaking Changes ở Public API (Đợt 3 & 4):** Tuyệt đối giữ tương thích ngược bằng re-export/alias trong phiên bản minor hiện tại; chỉ xóa alias cũ ở phiên bản major tiếp theo và ghi đầy đủ vào `MIGRATION.md` + `.changeset/`.
2. **Thay đổi Lockfile & CI (Đợt 2):** Khi chuyển đổi Package Manager/Linter, phải thực hiện trên từng dự án một và chạy đủ `lint` + `test` + `build` trước khi chuyển sang dự án tiếp theo.
3. **Không làm chậm `fastgeo.js`:** Dù thêm `tsconfig.json`/`tsup` ở Đợt 4, vẫn phải đảm bảo `fastgeo.js` giữ **0 runtime dependencies** và giữ nguyên khả năng chạy thuần ESM trên Node `>=20.11.0`.
