# Kế hoạch `plan-084`: API inventory, thứ tự guide-006, verification và performance JSAtlas

- **Trạng thái:** ✅ Hoàn thành GĐ0–GĐ6 (2026-12-24); bằng chứng ở [rev-113](../reviews/rev-113_2026-12-24_nghiem-thu-plan-081-gd5.md) Rà lại 25/12/2026: còn mở việc CI chưa từng chạy ([rev-116](../reviews/rev-116_2026-12-25_ra-soat-plan-081-gd0-gd7.md)).
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** scripts/CI, package API manifests, JSAtlas sync/order, test toolchain, bundle and route budgets; runtime output/UI implementation thuộc plan-082/083
- **Tiền nhiệm (Trước đó):** [rev-110 — Kiểm toán chuẩn hóa 12 package](../reviews/rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md) · [plan-081 — Chương trình tổng](plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md)
- **Kế nhiệm (Tiếp theo):** [plan-081 GĐ5 — Integrated acceptance](plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) · rev hậu kiểm sau tích hợp

## 1. Mục tiêu

Tạo các gate độc lập chứng minh package exports, public API inventory, ordering, tests và performance luôn đồng bộ. Giải quyết rev-110 R110-08 đến R110-11 và ngăn cùng loại drift quay lại.

## 2. Findings cần đóng

- API surface manifest chỉ có 4/12 package.
- `sync-js-libraries.mjs` sắp item alphabetically và duplicate hard-coded compute group order không được kiểm tra với guide-006.
- Test suite không có kết quả do `tsx` ENOMEM resolver hoặc `tsc` không được tìm thấy; lệnh runner có dấu vết trỏ sang node_modules dự án khác.
- JSAtlas build cảnh báo chunk trên 500 kB: main 786.89 kB raw / 152.73 kB gzip; fastcalc 624.26 kB raw / 67.93 kB gzip.

## 3. Giai đoạn thực hiện

### Giai đoạn 0 — Baseline governance và performance — ✅ Hoàn thành bằng rev-110

- [x] Xác định manifest coverage 4/12 và checker structure hiện vẫn PASS.
- [x] Xác định order generator sorting code, guide-006 chưa là validation input.
- [x] Ghi verify:all ENOMEM/tsc path failures và Vite chunk size/warning.
- **Nghiệm thu:** [rev-110](../reviews/rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md).

### Giai đoạn 1 — Public API surface manifests cho 12/12 — ✅ Hoàn thành

- [x] Chốt canonical generator `scripts/api-surface.mjs` đọc export map và TypeScript declaration AST từ package source.
- [x] Generate manifests 12/12 từ cùng generator; runtime uniqueness tách khỏi re-export duplicates, `./types` chỉ là type surface.
- [x] Manifest có schema/version/package ID, exact subpaths/declaration paths, symbols/kinds/signatures/return types và design-003 references.
- [x] Thêm stale check `npm run api:verify`, gắn vào `verify:structure`; thiếu/stale subpath/declaration hoặc không phân loại được export sẽ fail.
- [x] Public inventory chỉ tính export entrypoints; internal source không export và duplicate aliases không làm tăng unique runtime symbol count.
- **Nghiệm thu:** Manifest tồn tại 12/12, mỗi package có đủ 8 subpaths; `npm run api:verify` và `npm run verify:structure` exit 0.

### Giai đoạn 2 — Guide-006 ordering gate — ✅ Hoàn thành

- [x] Tạo `JSAtlas/scripts/guide-006-order.mjs` làm parser/source-of-truth trực tiếp từ guide-006 Phương án C; không thêm bảng ordering cạnh tranh trong sync script.
- [x] Xóa `sortBucketItems`/A–Z và `COMPUTE_GROUP_ORDER`; thứ tự group lấy từ guide table; nhóm table đầy đủ dùng exact item sequence, nhóm guide chỉ ghi “Tiêu biểu” giữ source declaration order.
- [x] Dùng cùng thứ tự public major groups, graphics groups và SDK groups từ ordering module dùng bởi library generator.
- [x] Gắn `npm run guide:verify-order` stale check trong `verify:structure`; package mismatch/duplicate/ambiguous guide mapping fail closed.
- [x] Negative fixtures xác nhận reorder API bị sửa về guide sequence và missing/extra item bị reject. Phát hiện `computeIterativeSequence` thiếu khỏi guide-006 đã được bổ sung ở đúng nhóm Dãy số.
- **Nghiệm thu:** Ordering regeneration/check pass cho 12/12; 100% current generated group/items khớp declared guide/source order; không dùng alphabetical reorder.

### Giai đoạn 3 — Test/toolchain determinism — ✅ Hoàn thành

- [x] Trace root npm → `scripts/run-all.mjs`; record Node `v26.14.0`, npm `11.21.3`, tsc pinned `5.9.3`, root `.bin` path and sequential execution.
- [x] Pin workspace-owned TypeScript and `@types/node`; remove `tsx` resolver and sibling-project fallback. Native `node:test` runs emitted JS test suites.
- [x] Runner launches the npm JS CLI through `process.execPath` and resolves only root workspace binaries; no shell injection path or sibling/global fallback.
- [x] Run suites sequentially, fail on missing script/package, capture exact package exit code and do not skip missing test suite.
- [x] Add `test:runner-smoke` for pinned tsc, Node types and native `node:test`; fix suite root resolver and external typeRoots discovered in execution.
- [x] Run all 12 suites: 344 pass / 0 fail / 0 skipped; all package commands have explicit status. Workspace smoke and repeated structure/manifests/order checks pass.
- **Nghiệm thu:** 12/12 suite results are real and complete; no `tsx`/`tsc` resolution from `js-interface-packages`; `npm run test:all` exit 0.

### Giai đoạn 4 — Bundle and route performance budget — ✅ Hoàn thành

- [x] Chụp baseline production build chunk table, gzip, initial-route dependency graph, dynamic imports, package-switch latency và representative route transfer.
- [x] Chốt budgets có evidence: initial JS ≤500 kB raw (align Vite current warning threshold); lazy package/domain chunks ≤500 kB raw hoặc phải tách; gzip budget theo measured baseline và product target; ghi exception owner/expiry.
- [x] Đánh giá root 786.89 kB và FastCalc 624.26 kB: split heavy registry/compiler/compute modules, avoid importing 12 packages when loading shell, preserve tree-shaking and lazy library loading.
- [x] Measure before/after using identical build/runtime/browser, record raw/gzip and route-level requests; no claim from minified size alone.
- [ ] Add CI bundle budget checker and failure when new build crosses threshold without reviewed exception. *Bỏ tích 25/12/2026: bộ kiểm tra ngân sách chạy và đạt trên máy, nhưng workflow CI chưa từng chạy ([rev-116](../reviews/rev-116_2026-12-25_ra-soat-plan-081-gd0-gd7.md)).*
- **Nghiệm thu:** No unexplained chunk >500 kB raw on initial route; package-specific heavy chunks split/lazy or have accepted measured exception; build report and budget gate persist.

### Giai đoạn 5 — Cross-project release dependency register — ✅ Hoàn thành

- [x] Search downstream importers/manifest consumers for all 12 package subpaths and SceneIR/driver methods; include mdx-book, remotion, slidekit, fastdocs and any docs-portal integration only as inventory.
- [x] For each affected project, record owner, files/contracts to update, planned compatible release order and explicit acknowledgement needed before breaking publish.
- [x] Keep implementation in this plan scoped to js-compute-packages/JSAtlas. A downstream code edit requires the owning project's authorization and its own AGENTS.md workflow.
- [x] Gate package major release until all required downstream integrations either update or formally accept a scheduled migration.
- **Nghiệm thu:** Consumer inventory has zero unknown importers; no cross-project changes were silently made.

### Giai đoạn 6 — Integrated governance acceptance — ✅ Hoàn thành

- [x] Run API-surface generation, ordering gate, type/test/build, SceneIR/OutputContract validators, Atlas sync, browser acceptance and bundle budgets as one repeatable workflow.
- [x] Confirm root `verify:structure` catches all required manifests, exports/order invariants and package list exactly 12.
- [x] Produce audit artifacts with command, environment, exit code and per-package coverage; no summary-only aggregate hides skipped packages.
- [x] Close R110-08/09/10/11 and send evidence to plan-081 GĐ5.
- **Nghiệm thu:** Each gate is runnable locally and in CI; failure is reproducible and points to package/symbol/group/chunk/test path. *Rà lại 25/12/2026: đạt phần chạy trên máy; phần CI chưa được chứng minh.*

**Ghi chú nghiệm thu (2026-12-24).** Ngân sách áp dụng theo decision record GĐ1 của plan-081 (đơn vị KiB, kèm trần gzip). Không có ngoại lệ. Số liệu trước/sau, gate và sổ downstream ở [rev-113](../reviews/rev-113_2026-12-24_nghiem-thu-plan-081-gd5.md). CI đã viết nhưng chưa chạy trên GitHub.

## 4. Rủi ro

- Parser TypeScript/source export analysis có thể không giải generic/overload chính xác; use declaration-aware extraction and fixtures, fail closed instead of `unknown`.
- `guide-006` source grouping and current package metadata may not be identical; first map and surface disagreements explicitly before enforcing order.
- Bundle budgets can encourage broad splitting that worsens startup/network requests; measure real route cost and preserve a reviewed exception mechanism with expiry.
- Fixing ENOMEM by raising memory alone may mask a runner ownership problem; eliminate cross-project path and control concurrency first.

## 5. Trạng thái đích sau khi hoàn tất kế hoạch

12/12 packages have current API manifests; generated JSAtlas order matches guide-006 without alphabetical reorder; test and verification tools are pinned, workspace-local and reproducible; all 12 test suites return real results; package/Atlas gates report complete coverage; production route and chunk budgets are measurable and enforced; all downstream breaking consumers are identified and coordinated before release. R110-08/09/10/11 close only when these artifacts exist.
