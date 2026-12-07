# Đề xuất Các Hướng Đồng bộ Tiếp theo cho Hệ sinh thái `fast*.js`

Sau khi hoàn tất chuẩn hóa **100% cấu trúc thư mục và quy ước đặt tên tệp (10/10)** trên cả 4 dự án (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`), bước phát triển tự nhiên tiếp theo là chuyển từ **đồng bộ hình thức (structure & naming)** sang **đồng bộ chiều sâu kỹ thuật (API contracts, tooling, ecosystem & runtime behavior)**.

Dưới đây là 4 nhóm hướng đồng bộ chiến lược dựa trên phân tích thực tế mã nguồn và cấu hình hiện tại của 4 dự án.

---

## 1. Đồng bộ Hợp đồng API & Trải nghiệm Lập trình viên (API & Contract Layer)

Hiện tại 4 thư viện đã có kiến trúc tầng giống nhau (`core/`, `drivers/`, `errors/`, `internal/`), nhưng giao diện lập trình bên trong vẫn khác nhau:

| Khía cạnh | Hiện trạng giữa 4 dự án | Hướng đề xuất đồng bộ |
| :--- | :--- | :--- |
| **Tên gói (`package.json`)** | 4 kiểu khác nhau: `fastgeo`, `fastcalc.js`, `@fastgraph/core`, `faststats-js` | Quy chuẩn về **1 namespace thống nhất** (ví dụ scope `@fastmath/{geo,calc,graph,stat}` hoặc không scope `fastgeo`, `fastcalc`, `fastgraph`, `faststat`) khi phát hành phiên bản major kế tiếp. |
| **Hệ thống Lỗi (`src/errors/`)** | `FastGeoError` nhận `{ module, code, command, objectId, message }`; `FastCalcError`, `FastGraphError`, `FastStatsError` có cấu trúc options và helper `is*Error` khác nhau | Chuẩn hóa chung **Error Contract**: mọi lớp lỗi đều có `{ code, module?, message, details?, cause? }`, kèm cặp helper chuẩn `is<Lib>Error(err)` và `is<Lib>ErrorCode(code)`. |
| **Hệ thống Chủ đề (`themes`)** | `fastgeo.js` có 10 theme (`ams-classic`, `swiss-editorial`, `cinema-dark`, `blueprint-cad`...); `fastgraph.js` chia `geo-themes`, `scene-themes`, `tikz-themes`; `faststat.js` có `src/themes/` | Đồng bộ **1 bộ Token & 10 tên Theme chuẩn** (màu nền, nét vẽ, font, bảng màu tương phản) để khi kết hợp biểu đồ `faststat` + đồ thị `fastgraph` + hàm số `fastcalc` + hình học `fastgeo` trên cùng 1 trang/đề thi, giao diện đồng nhất 100%. |
| **Chữ ký `drivers/` (`svg`, `canvas`, `tikz`)** | Tham số options (`width`, `height`, `theme`, `padding`, `background`) và tên hàm xuất khác nhau giữa 4 thư viện | Chuẩn hóa giao diện xuất chung: `renderToSvg(scene, options)`, `renderToCanvas(scene, target, options)`, `renderToTikZ(scene, options)` với bộ `RenderOptions` thống nhất. |

---

## 2. Đồng bộ Chuỗi Công cụ & Quản trị Kho mã nguồn (Tooling & Workspace)

| Hạng mục | Hiện trạng thực tế | Đề xuất cụ thể |
| :--- | :--- | :--- |
| **1. Package Manager & Linter thực sự** | `fastcalc.js` dùng `pnpm` + `biome.json`; `fastgraph.js` & `faststat.js` dùng `npm` + `eslint.config.js`; `fastgeo.js` dùng `npm` + `lint-boundary.mjs` | Chốt **1 cặp duy nhất** cho toàn hệ sinh thái (khuyên dùng **`pnpm` + `Biome`** vì tốc độ lint/format nhanh gấp ~10–20 lần ESLint và hỗ trợ monorepo tự nhiên; hoặc **`npm` + `ESLint`** nếu ưu tiên không phụ thuộc CLI ngoài Node). |
| **2. `engines.node` & `sideEffects`** | `fastgeo.js` khai báo `>=20.11.0` (chưa có `sideEffects`); `fastcalc.js` là `>=20`; `fastgraph.js` & `faststat.js` là `>=20.0.0` (đều có `"sideEffects": false`) | Đồng bộ `"engines": { "node": ">=20.11.0" }` và `"sideEffects": false` trên cả 4 `package.json` để bundler (Vite/Webpack/Rollup) tree-shake tối đa cho `fastgeo.js`. |
| **3. Nâng cấp `fastgeo.js` lên TypeScript + `tsup`** | `fastcalc.js`, `fastgraph.js`, `faststat.js` đều dùng TS (`ES2022`, `NodeNext`, `strict: true`, `noUncheckedIndexedAccess: true`) + `tsup` + `publint` + `attw` | Chuyển `fastgeo.js` sang TypeScript + `tsup` (hoặc giữ JS nhưng bật `checkJs: true` với `tsconfig.json` + `publint` + `attw`) để 4/4 dự án có chung cơ chế kiểm tra kiểu và kiểm tra gói xuất bản. |
| **4. Kế thừa Cấu hình Gốc (Shared Configs)** | Mỗi repo tự lặp lại `tsconfig.json`, `eslint.config.js`, `.changeset/config.json`, `.github/workflows/` | Khi gom thành workspace/monorepo (xem Mục 3), tách `tsconfig.base.json`, `eslint.base.mjs` (hoặc `biome.base.json`) về thư mục gốc để sửa 1 nơi áp dụng cho cả 4 dự án. |

---

## 3. Lựa chọn Kiến trúc Mở rộng: Monorepo vs Multi-repo

Hiện tại cả 4 dự án nằm cạnh nhau trong `d:\0. Web Development\`. Có 2 hướng tổ chức tiếp theo:

1. **Hướng A — Hybrid Workspace (Khuyên dùng nếu vẫn giữ 4 repo độc lập nhưng phát triển chung):**
   - Thêm `pnpm-workspace.yaml` (hoặc `package.json` workspaces) ở `d:\0. Web Development\` chỉ để chạy lệnh hàng loạt (`pnpm -r test`, `pnpm -r build`, `pnpm -r lint`) và chạy [verify-structure.mjs](file:///d:/0.%20Web%20Development/verify-structure.mjs) làm pre-commit / CI gate chung.
2. **Hướng B — Full Monorepo (`packages/geo`, `packages/calc`, `packages/graph`, `packages/stat` + `packages/shared-themes`):**
   - Phù hợp nếu 4 thư viện bắt đầu **tái sử dụng chéo** (ví dụ `fastgraph` dùng `fastgeo` cho hình học lưới, hoặc cả 4 dùng chung `@fastmath/theme-tokens` và `@fastmath/svg-core`).
   - Giúp tránh trùng lặp mã nguồn giữa các `src/internal/` (ví dụ hàm `freeze`, `prng`, `color-utils`, `style-sanitizer` đang tồn tại song song ở nhiều repo).

---

## 4. Đồng bộ Chất lượng Kiểm thử, Tài liệu & AI Context

1. **Xử lý ngưỡng Coverage còn tồn đọng ở `fastcalc.js`:**
   - Trong lần kiểm tra trước, `pnpm run test:vitest` ở `fastcalc.js` báo thiếu branch coverage (`81.09%` < `92%` ở `src/internal/`, `77.82%` < `100%` ở `core/analysis/serialization/graphics`). Cần bổ sung unit tests cho các nhánh còn thiếu hoặc điều chỉnh ngưỡng coverage thực tế để `test:vitest` chạy xanh 100% trong CI.
2. **Mở rộng [verify-structure.mjs](file:///d:/0.%20Web%20Development/verify-structure.mjs) thành Bộ Kiểm toán Liên kết & Hợp đồng:**
   - Kiểm tra tự động **broken markdown links** trong toàn bộ `README.md` và `docs/*.md` của cả 4 dự án.
   - Kiểm tra tự động tính nhất quán giữa `package.json` `exports` và các tệp thực tế sau `build`.
3. **Cổng Tài liệu Hợp nhất (Unified Docs Portal):**
   - Dùng chung 1 cấu hình VitePress để build trang tài liệu tổng hợp cho cả 4 thư viện (4 mục `Geo`, `Calc`, `Graph`, `Stat`), tận dụng cấu trúc `docs/01-..08-` đã đồng bộ 100%.
4. **Chuẩn hóa `llms.txt` + `llms-full.txt`:**
   - Tạo `llms.txt` tổng ở thư mục gốc và chuẩn hóa cấu trúc `llms.txt` trong từng dự án theo cùng template (Summary → Entrypoints → Quick Examples → Error Codes), giúp AI agent phối hợp cả 4 thư viện chính xác khi sinh bài giảng, đồ thị hoặc đề thi STEM.

---

## 5. Lộ trình Ưu tiên Đề xuất

| Thứ tự | Hạng mục | Tác động | Độ rủi ro |
| :---: | :--- | :---: | :---: |
| **Ưu tiên 1** | Đồng bộ `"engines.node"`, `"sideEffects": false`, xử lý coverage `fastcalc.js/test:vitest`, nâng cấp `verify-structure.mjs` kiểm tra broken links | Cao | Rất thấp |
| **Ưu tiên 2** | Chốt 1 Package Manager + 1 Linter duy nhất (`pnpm` + `Biome` hoặc `npm` + `ESLint`) + thêm root workspace script | Cao | Thấp |
| **Ưu tiên 3** | Đồng bộ **10 Theme Tokens** và **RenderOptions (`svg`/`canvas`/`tikz`)** dùng chung giữa 4 thư viện | Rất cao | Trung bình |
| **Ưu tiên 4** | Đồng bộ **Error Contract**, cân nhắc nâng cấp `fastgeo.js` lên TypeScript + `tsup`, và gộp cổng VitePress Docs | Cao | Trung bình – Cao |
