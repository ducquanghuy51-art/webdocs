# Báo cáo Cấu trúc Thư mục Hiện tại của Các Thư viện `fast*.js`

**Ngày lập:** 2026-12-05  
**Phạm vi:** 4 thư viện trong workspace `fast-ecosystem-workspace` (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`).

---

## 1. Tổng quan Mức độ Đồng nhất

Cả 4 thư viện đều tuân thủ tốt bộ khung cấu trúc cốt lõi theo `PACKAGE-STRUCTURE-RULES.md`:
- Đều có các thư mục chuẩn: `.changeset/`, `.github/workflows/`, `api/`, `docs/` (đủ 8 bài hướng dẫn `01..08` + `README.md`), `examples/` (có `_shared/`, `apps/`, `README.md`), `plans/`, `scripts/`, `src/`, `tests/`.
- Đều có các tệp gốc chuẩn: `.gitignore`, `.size-limit.json`, `CHANGELOG.md`, `LICENSE`, `llms.txt`, `MIGRATION.md`, `package.json`, `README.md`, `tsconfig.json`.
- Trong `src/`, cả 4 gói đều tách biệt `core/`, `drivers/`, `errors/`, `internal/` và không dùng import chỉ chạy trên Node.js (`node:*`, `fs`, `path`).

---

## 2. Bảng So sánh Chi tiết giữa 4 Thư viện

| Thành phần | `fastgeo.js` (`fastgeo` v2.4.0) | `fastcalc.js` (`fastcalc.js` v1.0.0) | `fastgraph.js` (`@fastgraph/core` v2.1.0) | `faststat.js` (`faststats-js` v1.0.0) |
| :--- | :--- | :--- | :--- | :--- |
| **Entry `src/`** | `src/index.js` (JS thuần + `types/index.d.ts`) | `src/index.ts` (TypeScript) | `src/index.ts` (TypeScript) | `src/index.ts` (TypeScript) |
| **Build bundler** | Không dùng `tsup` (export thẳng `./src/*.js`) | `tsup.config.ts` -> `dist/` | `tsup.config.ts` -> `dist/` (`.mjs`) | `tsup.config.ts` -> `dist/` |
| **Subpath `exports`** | `.`, `./core`, `./drivers`, `./draw` | `.`, `./errors`, `./graphics`, `./serialization`, `./svg`, `./canvas`, `./types` | `.`, `./errors`, `./table`, `./exam`, `./tikz`, `./svg`, `./canvas` | `.`, `./core`, `./ir`, `./svg`, `./canvas`, `./codegen`, `./errors`, `./themes` |
| **Các module `src/`** | `core/`, `drivers/`, `errors/`, `internal/`, `themes/`, `types/` | `analysis/`, `core/`, `drivers/`, `errors/`, `graphics/`, `internal/`, `serialization/`, `types/` | `algorithms/`, `core/`, `drivers/`, `errors/`, `geometry/`, `internal/` | `codegen/`, `core/`, `drivers/`, `errors/`, `internal/`, `ir/`, `themes/` |
| **`docs/reference/`** | Có (`adapter-map.json`) | Có (TypeDoc HTML) | Không có | Không có |
| **`api/`** | 2 tệp (`api-001`, `api-002`) | 1 tệp (`api-001`) | 2 tệp (`api-001`, `api-002`) | 2 tệp (`api-001`, `api-002`) |
| **`plans/`** | `design/`, `reviews/`, `plan-001..003` | `plan-001..003` | `plan-001..003` | `plan-001..003` |
| **`examples/`** | `01-imo-2009-2010/`, `apps/` (chỉ có `README.md`) | `01..10`, `apps/` (4 apps) | `01..04`, `apps/` (2 apps) | `01..09`, `apps/` (3 apps) |
| **`tests/`** | `runtime/`, `types/`, `unit/` | `_helpers/`, `browser/`, `parity/`, `property/`, `runtime/`, `types/`, `unit/` | `property/`, `runtime/`, `types/`, `unit/` | `browser/`, `runtime/`, `types/`, `unit/` |
| **Linter / Lockfile** | Không có eslint/biome config riêng | `biome.json`, `pnpm-lock.yaml`, `vitest.config.ts`, `playwright.config.ts`, `typedoc.json`, `tsconfig.type-tests.json` | `eslint.config.js`, `package-lock.json`, `vitest.config.ts` | `eslint.config.js`, `package-lock.json`, `vitest.config.ts`, `playwright.config.ts`, `tsconfig.build.json` |
| **Thư mục tạm/build phụ** | Không | `.test-dist/` (tạo khi chạy test) | Không | Không |

---

## 3. Cây Thư mục Chi tiết Từng Thư viện (bỏ qua `node_modules/`, `dist/`, `coverage/`)

### 3.1. `fastgeo.js`
```text
fastgeo.js/
├── .changeset/ (config.json)
├── .github/workflows/
├── api/ (api-001, api-002)
├── docs/ (01..08, README.md, reference/adapter-map.json)
├── examples/ (_shared/, 01-imo-2009-2010/, apps/README.md, README.md)
├── plans/ (design/, reviews/, plan-001..003)
├── scripts/ (build-examples-bundle.mjs, check-examples-ui.mjs, check-examples.mjs, lint-boundary.mjs)
├── src/ (core/, drivers/, errors/, internal/, themes/, types/, index.js)
├── tests/ (runtime/, types/, unit/)
└── .gitignore, .size-limit.json, CHANGELOG.md, LICENSE, llms.txt, MIGRATION.md, package.json, README.md, tsconfig.json
```

### 3.2. `fastcalc.js`
```text
fastcalc.js/
├── .changeset/ (config.json)
├── .github/ (actions/, workflows/)
├── .test-dist/
├── api/ (api-001)
├── docs/ (01..08, README.md, reference/ TypeDoc HTML)
├── examples/ (_shared/, 01..10, apps/{nextjs-ssr, vite-canvas-renderer, vite-showcase, vite-svg-renderer}, README.md)
├── plans/ (plan-001..003)
├── scripts/ (audit-bundles.mjs, build-html-examples.mjs, release-publish.mjs, test-node.mjs, type-surface.mjs)
├── src/ (analysis/, core/, drivers/, errors/, graphics/, internal/, serialization/, types/, index.ts)
├── tests/ (_helpers/, browser/, parity/, property/, runtime/, types/, unit/)
└── .gitignore, .size-limit.json, biome.json, CHANGELOG.md, LICENSE, llms.txt, MIGRATION.md, package.json, playwright.config.ts, pnpm-lock.yaml, README.md, tsconfig.json, tsconfig.type-tests.json, tsup.config.ts, typedoc.json, vitest.config.ts
```

### 3.3. `fastgraph.js`
```text
fastgraph.js/
├── .changeset/ (config.json)
├── .github/workflows/
├── api/ (api-001, api-002)
├── docs/ (01..08, README.md)
├── examples/ (_shared/, 01..04, apps/{03-vite-worker-nphard, 04-nextjs-ssr-tikz}, README.md)
├── plans/ (plan-001..003)
├── scripts/ (check-exports.mjs)
├── src/ (algorithms/, core/, drivers/, errors/, geometry/, internal/, index.ts)
├── tests/ (property/, runtime/, types/, unit/)
└── .gitignore, .size-limit.json, CHANGELOG.md, eslint.config.js, LICENSE, llms.txt, MIGRATION.md, package-lock.json, package.json, README.md, tsconfig.json, tsup.config.ts, vitest.config.ts
```

### 3.4. `faststat.js`
```text
faststat.js/
├── .changeset/ (config.json)
├── .github/workflows/
├── api/ (api-001, api-002)
├── docs/ (01..08, README.md)
├── examples/ (_shared/, 01..09, apps/{nextjs-ssr, node-headless-svg, vite-canvas-interactive}, README.md)
├── plans/ (plan-001..003)
├── scripts/ (serve-examples.mjs, verify-examples.mjs)
├── src/ (codegen/, core/, drivers/, errors/, internal/, ir/, themes/, index.ts)
├── tests/ (browser/, runtime/, types/, unit/)
└── .gitignore, .size-limit.json, CHANGELOG.md, eslint.config.js, LICENSE, llms.txt, MIGRATION.md, package-lock.json, package.json, playwright.config.ts, README.md, tsconfig.build.json, tsconfig.json, tsup.config.ts, vitest.config.ts
```

---

## 4. Điểm Khác biệt Cần Lưu ý Để Chuẩn hóa Tiếp

1. **Ngôn ngữ nguồn & build (`fastgeo.js` vs 3 gói còn lại):** `fastgeo.js` dùng `src/index.js` + `src/types/index.d.ts` và không có `tsup.config.ts` / `build` script, trong khi `fastcalc.js`, `fastgraph.js`, `faststat.js` đều viết bằng TypeScript (`src/index.ts`) và build ra `dist/` qua `tsup`.
2. **Công cụ lint & lockfile chưa đồng nhất:** `fastcalc.js` dùng `biome.json` + `pnpm-lock.yaml`, `fastgraph.js` và `faststat.js` dùng `eslint.config.js` + `package-lock.json`, còn `fastgeo.js` chưa có cấu hình linter/lockfile riêng.
3. **Thư mục `plans/` cấp package vs cấp workspace:** Ở cấp workspace, `plans/` đã được chuyển vào `docs/plans/`, nhưng bên trong từng package vẫn đang giữ `plans/` ở gốc package (và `verify-structure.mjs` hiện vẫn kiểm tra `<project>/plans/`).
4. **Mức độ đồng bộ `examples/apps/` và `docs/reference/`:** `fastgeo.js/examples/apps/` mới chỉ có `README.md`; `fastgraph.js` và `faststat.js` chưa có thư mục `docs/reference/`.
