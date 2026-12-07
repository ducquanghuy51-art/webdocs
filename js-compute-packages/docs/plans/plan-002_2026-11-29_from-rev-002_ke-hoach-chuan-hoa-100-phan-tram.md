# Kế hoạch Chuẩn hóa 100% Cấu trúc Hệ sinh thái `fast*.js`

Kế hoạch này được xây dựng trực tiếp từ kết quả kiểm toán trong [rev-002_2026-11-29_danh-gia-cau-truc-thu-muc.md](file:///d:/0.%20Web%20Development/rev-002_2026-11-29_danh-gia-cau-truc-thu-muc.md), nhằm đưa cả 4 dự án (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`) đạt **100% đồng nhất** từ cấp gốc đến từng thư mục con (`src/`, `tests/`, `docs/`, `api/`, `plans/`, `examples/`, `scripts/`), xóa bỏ hoàn toàn tình trạng tệp rải rác và phân mảnh công cụ.

---

## 1. Quy chuẩn Kiến trúc 100% Đồng nhất (Canonical Specification)

### 1.1. Cây thư mục chuẩn tuyệt đối

Mọi dự án trong hệ sinh thái **chỉ** được phép có cấu trúc chuẩn sau:

```text
<project>/
├── .changeset/
│   └── config.json
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── release.yml
├── api/                        # Chỉ chứa api-NNN_YYYY-MM-DD_<slug>.md
├── docs/                       # Bộ 8 bài chuẩn + README.md + reference/
│   ├── 01-getting-started.md
│   ├── 02-core-concepts.md
│   ├── 03-tutorials.md
│   ├── 04-recipes-integrations.md
│   ├── 05-api-reference.md
│   ├── 06-theming-extensibility.md
│   ├── 07-errors-troubleshooting.md
│   ├── 08-performance-security-ssr.md
│   ├── README.md
│   └── reference/              # TypeDoc HTML/JSON hoặc ADAPTER_MAP.json
├── examples/                   # Không để file code/html rải rác ở gốc (trừ README.md)
│   ├── _shared/                # Tiện ích/assets dùng chung giữa các ví dụ
│   ├── 01-<slug>/              # Các kịch bản mẫu đánh số liên tục (01..0N, không trùng)
│   ├── apps/                   # Các ứng dụng tích hợp đầy đủ (nextjs-ssr, vite-*)
│   └── README.md
├── plans/                      # Chỉ chứa plan-NNN_YYYY-MM-DD_<slug>.md (+ design/, reviews/ nếu có)
├── scripts/                    # Toàn bộ script hỗ trợ build/verify/audit
├── src/
│   ├── core/                   # Logic tính toán/lõi
│   ├── <domain-modules>/       # Module chuyên ngành (analysis, algorithms, geometry, ir, codegen...)
│   ├── drivers/                # Thống nhất tên drivers/ cho mọi tầng xuất (SVG, Canvas, TikZ...)
│   ├── themes/                 # Bộ giao diện/phong cách (nếu có)
│   ├── errors/                 # Mã lỗi & lớp Error (không đặt logic lỗi trong core/)
│   ├── internal/               # Tiện ích nội bộ không export
│   ├── types/                  # Kiểu dùng chung (hoặc types.d.ts với pure JS)
│   └── index.ts                # Entrypoint chính (index.js với pure JS)
├── tests/                      # Không để file .js/.mjs lẻ ở gốc tests/
│   ├── _helpers/               # Harness, fixtures, mocks dùng chung
│   ├── unit/                   # Unit tests (chia theo module con)
│   ├── types/                  # Type tests
│   ├── property/               # Property-based tests (nếu có)
│   ├── runtime/                # Node, ESM exports, SSR, integration tests
│   └── browser/                # Playwright browser tests (nếu có)
├── .gitignore
├── .size-limit.json
├── CHANGELOG.md
├── eslint.config.js            # Hoặc biome.json (chọn 1 công cụ duy nhất cho cả 4)
├── LICENSE
├── llms.txt
├── MIGRATION.md
├── package.json
├── package-lock.json           # Hoặc pnpm-lock.yaml (chọn 1 lockfile duy nhất cho cả 4)
├── playwright.config.ts        # Chỉ có khi dự án có tests/browser/
├── README.md
├── tsconfig.json               # Cấu hình TypeScript chuẩn (1 file duy nhất ở gốc nếu có thể)
├── tsup.config.ts              # Cấu hình build (với dự án TS)
└── vitest.config.ts            # Cấu hình test runner (với dự án dùng Vitest)
```

### 1.2. Chốt 4 quyết định kỹ thuật bắt buộc (Zero Ambiguity)

| Hạng mục | Quy chuẩn chốt 100% | Dự án phải chuyển đổi |
| :--- | :--- | :--- |
| **1. Package Manager** | **`pnpm`** (`pnpm-lock.yaml`, `"packageManager": "pnpm@10.9.0"`) | `fastgraph.js`, `faststat.js`, `fastgeo.js` chuyển từ `npm`/`package-lock.json` sang `pnpm` (hoặc ngược lại chọn `npm` thì chuyển `fastcalc.js` sang `npm`) |
| **2. Linter & Formatter** | **`ESLint` (`eslint.config.js`)** kết hợp circular check (`dpdm` / `madge`) | `fastcalc.js` chuyển từ `biome.json` sang `eslint.config.js` (hoặc ngược lại chọn `biome` thì chuyển `fastgraph.js`, `faststat.js` sang `biome.json`) |
| **3. Tên tầng xuất (`src/`)** | **`src/drivers/`** | `fastcalc.js` (`renderers/` → `drivers/`), `fastgeo.js` (`draw/` → `drivers/`) |
| **4. Tên tệp `docs/` (8 bài)** | `01-getting-started.md`, `02-core-concepts.md`, `03-tutorials.md`, `04-recipes-integrations.md`, `05-api-reference.md`, `06-theming-extensibility.md`, `07-errors-troubleshooting.md`, `08-performance-security-ssr.md` | Cả 4 dự án dùng chung chính xác 8 tên tệp này |

---

## 2. Lộ trình Thực thi Chi tiết (6 Giai đoạn)

### Giai đoạn A: Đồng bộ Công cụ & Tệp cấu hình gốc
1. **Thống nhất Package Manager & Lockfile:**
   - Sinh lockfile thống nhất cho cả 4 dự án và xóa lockfile cũ không khớp (`package-lock.json` hoặc `pnpm-lock.yaml`).
   - Cập nhật `.github/workflows/ci.yml` và `.github/workflows/release.yml` ở cả 4 dự án dùng cùng 1 package manager.
2. **Thống nhất Linter:**
   - Áp dụng 1 cấu hình linter duy nhất (`eslint.config.js` hoặc `biome.json`) cho cả 4 dự án.
   - Đảm bảo `fastgeo.js` vẫn giữ `scripts/lint-boundary.js` được gọi bên trong script `lint`.
3. **Chuẩn hóa `tsconfig*.json` & Tệp gốc:**
   - `fastcalc.js`: Gộp `tsconfig.type-tests.json` vào cấu hình `vitest` / `tsconfig.json` (hoặc chuẩn hóa cả `fastgraph.js`, `faststat.js` theo cùng 1 mẫu `tsconfig.json`).
   - `faststat.js`: Hợp nhất `tsconfig.build.json` vào `tsup.config.ts` / `tsconfig.json`.
   - `fastgeo.js`: Bổ sung `.size-limit.json` và `MIGRATION.md`.
   - `fastgraph.js`: Bổ sung `MIGRATION.md`, loại bỏ `.vitepress/` khỏi gốc (hoặc đưa cấu hình docs vào `docs/.vitepress/` nếu vẫn dùng VitePress).

---

### Giai đoạn B: Tái cấu trúc `examples/` (Xóa bỏ 100% file rải rác)

| Dự án | Thao tác chi tiết |
| :--- | :--- |
| **`fastcalc.js/examples/`** | - Gom 4 file `.mjs` rải rác (`calculus-complete.mjs`, `graphics-3d-and-layers.mjs`, `node-workflow.mjs`, `theme-showcase.mjs`) vào `00-node-scripts/` (hoặc tách thành `10-node-workflow/`, `11-theme-showcase/`...).<br>- Gom `index.html` vào `01-themes-gallery/` hoặc `examples/_shared/` (chỉ giữ `README.md` ở gốc `examples/`).<br>- Di chuyển 4 app (`nextjs-ssr/`, `vite-canvas-renderer/`, `vite-showcase/`, `vite-svg-renderer/`) vào `examples/apps/`.<br>- Cập nhật lại các đường dẫn trong `package.json` (`examples:*`) và `scripts/build-html-examples.mjs`. |
| **`faststat.js/examples/`** | - Di chuyển `nextjs-ssr/`, `node-headless-svg/`, `vite-canvas-interactive/` vào `examples/apps/`.<br>- Di chuyển `examples/scripts/` ra `faststat.js/scripts/`.<br>- Đưa `tsconfig.base.json` vào `examples/_shared/tsconfig.base.json` và cập nhật `extends` trong các ví dụ.<br>- Xóa `examples/node_modules/` khỏi cây thư mục (dùng workspace hoặc cài cục bộ khi chạy app). |
| **`fastgraph.js/examples/`** | - Đổi tên `05-visual-drivers-gallery/` → `06-visual-drivers-gallery/` để hết trùng số `05-`.<br>- Di chuyển `03-vite-worker-nphard/` và `04-nextjs-ssr-tikz/` vào `examples/apps/` (và đánh số lại `01`..`04` liên tục cho các ví dụ thuần). |
| **`fastgeo.js/examples/`** | - Di chuyển `imo-2009-p2.html`, `imo-2009-p4.html`, `imo-2010-p2.html`, `imo-2010-p4.html`, `index.html` vào `examples/01-imo-2009-2010/`.<br>- Di chuyển `fastgeo.bundle.js` và `assets/` vào `examples/_shared/`.<br>- Cập nhật `scripts/build-examples-bundle.mjs`, `scripts/check-examples.mjs`, `scripts/check-examples-ui.mjs`. |

---

### Giai đoạn C: Chuẩn hóa `api/`, `plans/` & `docs/`

1. **Chuẩn hóa `api/` (quy ước `api-NNN_YYYY-MM-DD_<slug>.md`):**
   - `fastgeo.js/api/`: Đổi `fastgeo_js_ts_api_reference.md` → `api-002_2026-11-24_fastgeo-js-ts-api-reference.md`.
   - `fastgraph.js/api/`: Đổi `API_SPECIFICATION.md` → `api-001_2026-11-26_fastgraph-api-specification.md` và `fastgraph_js_ts_api_reference_v2_0_0.md` → `api-002_2026-11-26_fastgraph-js-ts-api-reference-v2-0-0.md`.
2. **Chuẩn hóa `plans/`, `design/`, `reviews/`:**
   - `fastgeo.js`: Di chuyển `design/design_001_...` → `plans/design/design-001_...` và `reviews/rev-001_...` → `plans/reviews/rev-001_...`, sau đó xóa `design/` và `reviews/` ở cấp gốc.
3. **Chuẩn hóa `docs/` (100% cùng cấu trúc 8 bài + `README.md` + `reference/`):**
   - `fastgraph.js/docs/`: Đổi `06-theming-lifecycle-extensibility.md` → `06-theming-extensibility.md` và `08-performance-ssr-migration.md` → `08-performance-security-ssr.md`; thêm `docs/README.md`.
   - `faststat.js/docs/`: Đổi `06-extensibility-plugins.md` → `06-theming-extensibility.md`; thêm `docs/README.md`.
   - `fastcalc.js/docs/`: Chuyển nội dung `guides/renderers.md` vào bài `06-theming-extensibility.md` và hoàn thiện đủ 8 bài `01-`..`08-` ở gốc `docs/`, giữ `docs/reference/` cho TypeDoc, xóa `docs/guides/`.
   - `fastgeo.js/docs/`: Di chuyển `ADAPTER_MAP.json` vào `docs/reference/adapter-map.json`; bổ sung 5 bài còn thiếu (`03`, `04`, `06`, `07`, `08`) và `docs/README.md`.

---

### Giai đoạn D: Chuẩn hóa `src/` & `scripts/`

1. **`fastcalc.js/src/`:**
   - Đổi `src/renderers/` → `src/drivers/`.
   - Cập nhật `tsup.config.ts`, `package.json` (`exports` `./svg` và `./canvas` trỏ về `./dist/drivers/...`, giữ nguyên tên entrypoint công khai `./svg`, `./canvas`), `scripts/audit-bundles.mjs`, `scripts/type-surface.mjs` và các tệp import trong `src/`, `tests/`, `examples/`.
2. **`fastgeo.js/src/`:**
   - Đổi `src/draw/` → `src/drivers/` (giữ nguyên public export `./draw` trong `package.json` trỏ về `./src/drivers/index.js`, đồng thời thêm alias `./drivers` nếu cần).
   - Chuyển nội dung thực của `src/core/errors.js` sang `src/errors/index.js` (và cập nhật import trong `src/core/`).
   - Đưa `src/types.d.ts` vào `src/types/index.d.ts` (cập nhật `"types"` trong `package.json`).
   - Cập nhật `scripts/lint-boundary.js` khớp cấu trúc mới.
3. **`scripts/` ở gốc dự án:**
   - `faststat.js`: Chuyển `examples/scripts/*` ra `scripts/`.
   - `fastgraph.js`: Thêm `scripts/check-cycles.mjs` (hoặc dùng `dpdm` trực tiếp trong script `lint`) để đồng bộ có thư mục `scripts/` hoặc quy chuẩn chung.

---

### Giai đoạn E: Chuẩn hóa `tests/`

| Dự án | Thao tác chi tiết |
| :--- | :--- |
| **`fastcalc.js/tests/`** | - Di chuyển `tests/harness.mjs` → `tests/_helpers/harness.mjs` và cập nhật import trong các file test.<br>- Tách test Playwright (nếu có) vào `tests/browser/`. |
| **`fastgeo.js/tests/`** | - Đổi `tests/integration/` → `tests/runtime/`.<br>- Bổ sung `tests/types/` để kiểm tra `src/types/index.d.ts`.<br>- Cập nhật `package.json` (`test` script). |
| **`faststat.js/tests/`** | - Di chuyển `tests/ssr/` → `tests/runtime/ssr/` (đồng nhất tên `runtime/` với `fastcalc.js` và `fastgraph.js`). |
| **`fastgraph.js/tests/`** | - Kiểm tra giữ nguyên `unit/`, `property/`, `runtime/`, `types/` (đã khớp chuẩn). |

---

### Giai đoạn F: Kiểm toán Tự động & Nghiệm thu 100%

1. **Viết script kiểm tra cấu trúc tự động (`verify-structure.mjs`)** tại thư mục gốc `d:\0. Web Development\` kiểm tra tự động cả 4 dự án theo danh sách quy chuẩn Mục 1:
   - Không có tệp/thư mục ngoài danh sách cho phép ở cấp gốc.
   - `examples/` không chứa file `.js/.mjs/.html` rải rác ở gốc.
   - `api/` và `plans/` đúng regex `^(api|plan)-\d{3}_\d{4}-\d{2}-\d{2}_[a-z0-9-]+\.md$`.
   - `docs/` có đủ `01-`..`08-` + `README.md`.
   - `src/` có `core/`, `drivers/`, `errors/`, `internal/`.
   - `tests/` không chứa file lẻ ở gốc, chỉ có các thư mục chuẩn (`_helpers/`, `unit/`, `types/`, `property/`, `runtime/`, `browser/`).
2. **Chạy toàn bộ pipeline kiểm chứng** trên cả 4 dự án:
   - `lint` + `typecheck` + `test` + `test:types` + `build` + `verify:pkg` + `size` → **100% PASS**.

---

## 3. Lưu ý Quan trọng Trước Khi Bắt đầu

- **Thứ tự thực hiện:** Phải chạy tuần tự `A → B → C → D → E → F`. Không thực hiện Giai đoạn D (`src/`) trước khi chốt xong Giai đoạn A (công cụ & `tsconfig`).
- **Xác nhận 2 lựa chọn ở Giai đoạn A:** Trước khi chạy Giai đoạn A, cần chốt dứt điểm:
  1. **Package Manager:** `pnpm` hay `npm`?
  2. **Linter:** `ESLint` hay `Biome`?
