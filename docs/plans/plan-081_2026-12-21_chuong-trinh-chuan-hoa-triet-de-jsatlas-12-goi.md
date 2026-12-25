# Kế hoạch `plan-081`: Chương trình chuẩn hóa triệt để JSAtlas và 12 package

- **Trạng thái:** 🟡 GĐ0–GĐ8 đã thực hiện; còn mở **R110-08** (thứ tự 3 nhóm FastElectromagnetics). Hậu kiểm ở [rev-117](../reviews/rev-117_2026-12-25_hau-kiem-toan-dien-plan-081-gd8.md).
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** JSAtlas và 12 package trong `js-compute-packages`; downstream integrations được kiểm kê/điều phối trước breaking release, thay đổi code dự án khác cần kế hoạch và sự đồng thuận riêng
- **Tiền nhiệm (Trước đó):** [rev-110 — Kiểm toán chuẩn hóa toàn bộ 12 package JSAtlas](../reviews/rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md) · [plan-080 — GĐ1 hợp đồng SceneIR/SVG/Canvas](plan-080_2026-12-21_chuan-hoa-hop-dong-sceneir-va-renderer-12-goi.md)
- **Kế nhiệm (Tiếp theo):** [plan-082 — Runtime SceneIR và renderer 12 package](plan-082_2026-12-21_cutover-sceneir-svg-canvas-12-package.md) · [plan-083 — Catalog, MWE và output contracts JSAtlas](plan-083_2026-12-21_chuan-hoa-catalog-mwe-outputcontract-jsatlas.md) · [plan-084 — API inventory, ordering, verification và performance](plan-084_2026-12-21_governance-verification-performance-jsatlas.md) · rev hậu kiểm sau tích hợp

## 1. Mục tiêu chương trình

Đóng toàn bộ phát hiện rev-110 bằng một breaking cutover có chuẩn nguồn duy nhất. Kết thúc chương trình, 12 package source, generated catalog, JSAtlas worker/runner, API manifests, tests và docs phải mô tả cùng một public contract. Không còn legacy shape/alias/parser/fallback; không còn API “được coi là pass” chỉ vì MWE trả giá trị; mọi group và API ordering đều có gate khớp guide-006.

Các contract runtime dùng [design-003 — Hợp đồng chuẩn tắc SceneIR và Drivers SVG / Canvas](../../js-compute-packages/docs/design/api/design-003_2026-12-21_sceneir-svg-canvas-contract.md) làm nền. Nếu implementation discovery buộc phải chỉnh schema, phải cập nhật design-003 trước khi code và đồng bộ lại cả ba plan con; không giữ contract biến thể riêng theo package.

## 2. Điều kiện nghiệm thu tổng thể

| Mã | Finding rev-110 | Trạng thái đích bắt buộc | Bằng chứng để đóng |
| --- | --- | --- | --- |
| R110-01 | SceneIR schemas khác nhau; IR/SceneIR nhập nhằng | 12/12 builder phát một envelope SceneIR versioned; `IR` chỉ module/subpath; mọi legacy shapes và đường đọc cũ bị xóa | Exact schema validator 12/12; negative fixtures reject từng legacy shape; source search không còn legacy branch |
| R110-02 | SVG/Canvas surface thiếu parity | 12/12 function pair + class pair cùng signature/method/options/error contract; Canvas summary cùng shape | API parity gate 12/12; class/function parity tests và cross-medium render matrix |
| R110-03 | MWE hứa hình nhưng chỉ kiểm tra export | Mọi graphics default example gọi API thật và trả output đúng contract; export smoke có loại scenario riêng, caption chính xác | OutputContract runtime validator quét mọi example của 12 package; zero graphics default `typeof` stub |
| R110-04 | Verifier không kiểm contract và generated MWE chỉ quét 4/12 | Từng output kind được validate; cả 12 generated catalog và registry/scenarios nằm trong coverage report | Positive/negative fixtures; report coverage 12/12 package × output kind; required mismatch fail exit code |
| R110-05 | 207 `typeName: unknown` | `unknown` = 0 trong public API catalog; `returnType`/fields lấy từ public declaration hoặc contract rõ | Catalog audit tự động đếm bằng 0; generated data sync idempotent |
| R110-06 | `CORE` không khớp import subpath | Import source và output kind tách trường/nhãn; không gán root role cho `/ir`, `/svg`, `/canvas` | Catalog semantic validator; browser assertions cho root, IR, SVG, Canvas |
| R110-07 | LibrarySwitcher đếm trên stub | Counts lấy từ catalog manifest đồng bộ và thống nhất với trang library đang tải | 12/12 option count khớp catalog; route/load switching không hiển thị 0 sai |
| R110-08 | Ordering guide-006 không có gate; item A–Z | Guide-006 là nguồn thứ tự; generator không đảo item theo alphabetical fallback | Automated ordering audit so sánh group/item keys với guide-defined order; negative fixture bắt A–Z reorder |
| R110-09 | API surface manifest chỉ 4/12 | 12/12 có manifest được generate từ declaration/exports; structure gate fail nếu thiếu hoặc stale | 12 manifest validate với package exports và public symbols; sync/build CI gate pass |
| R110-10 | Test result thiếu do ENOMEM/tsc resolution | Test runner toolchain được sở hữu bởi workspace, chạy tuần tự ổn định và không dựa vào node_modules dự án khác | 12/12 test suite chạy có exit status/evidence; runner path audit không trỏ sang `js-interface-packages` |
| R110-11 | JSAtlas chunks vượt 500 kB | Initial route và package chunks nằm trong budget được chốt từ baseline ở GĐ1; mọi ngoại lệ có đo đạc và owner | Bundle report trước/sau, route loading profile, budget gate tự động |

**Không được đóng chương trình nếu còn bất kỳ row nào chưa có bằng chứng.** Một successful typecheck/build hoặc 611 MWE pass không thay thế những gate riêng trong bảng.

## 3. Kế hoạch con và ranh giới trách nhiệm

| Kế hoạch | Phần rev-110 đóng | Phụ thuộc |
| --- | --- | --- |
| [plan-082](plan-082_2026-12-21_cutover-sceneir-svg-canvas-12-package.md) | R110-01, R110-02 và package-side schema/API contract | GĐ1 của plan-081, design-003 |
| [plan-083](plan-083_2026-12-21_chuan-hoa-catalog-mwe-outputcontract-jsatlas.md) | R110-03, R110-04, R110-05, R110-06, R110-07 và JSAtlas runtime/catalog | plan-082 canonical SceneIR/API |
| [plan-084](plan-084_2026-12-21_governance-verification-performance-jsatlas.md) | R110-08, R110-09, R110-10, R110-11 và ecosystem release gates | Baseline từ GĐ1; contract plan-082/083 |

## 4. Giai đoạn chương trình

### Giai đoạn 0 — Baseline có truy vết — ✅ Hoàn thành bằng rev-110

- [x] Ghi 12-package class/method/result matrix.
- [x] Chạy structure, lint/typecheck, package build, Atlas sync/examples và Atlas production build.
- [x] Ghi rõ package tests không có kết quả vì runner/toolchain failure; không suy diễn thành pass.
- [x] Ghi unknown type counts, API manifest coverage, MWE validator coverage, picker data source, ordering code và bundle size.
- **Nghiệm thu:** [rev-110](../reviews/rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md) lưu evidence và giới hạn.

### Giai đoạn 1 — Release contract, inventory và ownership — ✅ Hoàn thành

- [x] Chỉ định source-of-truth cho SceneIR schema, renderer symbols/options/errors, catalog metadata, guide-006 display order và API surface manifests.
- [x] Chốt policy semver major `3.0.0` cho cả 12 package đang ở `2.0.0`; cutover chỉ phát hành sau khi mọi downstream consumer có owner xác nhận và migration readiness.
- [x] Kiểm kê downstream source/dependency references trong workspace và ghi project owner/approver; không sửa downstream project.
- [x] Chốt initial-load và package-chunk raw/gzip budgets từ ngưỡng Vite và artifact snapshot hiện có; giao route interaction latency cho plan-084 GĐ4.
- [x] Chốt workspace root `js-compute-packages` là owner của test runner/config; policy suite tuần tự, không resolve tool từ sibling project.
- [x] Chốt artifact schema cho verification report: package, symbol, declared kind, actual kind, output checks, render checks, error, source links.
- [x] Ghi nhận owner/approver cho downstream projects qua xác nhận chủ dự án trong hội thoại; phạm vi migration cụ thể được ghi ở inventory và không sửa downstream project trong GĐ1.
- [x] Đo entry initial-load assets và package chunks từ artifact đang có; đặt raw/gzip budget tạm thời có số liệu cụ thể. Route interaction latency được giao plan-084 GĐ4.
- **Nghiệm thu:** Release contract, owner/approver inventory và initial-load/chunk baseline được ghi dưới đây; downstream code chưa bị sửa và major release vẫn phụ thuộc integrated acceptance.

#### GĐ1 decision record — source-of-truth và release constraints

| Contract area | Canonical source | Derived/consumer artifact | Decision |
| --- | --- | --- | --- |
| SceneIR envelope, version, package identity, fields and validation | [`design-003`](../../js-compute-packages/docs/design/api/design-003_2026-12-21_sceneir-svg-canvas-contract.md) | Package `./ir` declarations/builders and runtime validators | One schema only; exact package identity; no adapters or legacy fallback. |
| SVG/Canvas symbols, signatures, options, errors and results | [`design-003`](../../js-compute-packages/docs/design/api/design-003_2026-12-21_sceneir-svg-canvas-contract.md) | Package `./svg`, `./canvas`, `./types` exports and JSAtlas output-contract verifier | Source declarations must match design-003; SVG returns string, Canvas returns canonical summary. |
| Package identity and public entry points | Each package `package.json` `exports` plus public TypeScript declarations | `docs/reference/api-surface.json` generated by plan-084 | Package source is authoritative; generated manifest must be reproducible and stale-checked. |
| API catalog metadata and examples | Package public declarations/JSDoc plus JSAtlas `scripts/mwe-registry/*.mjs` | Generated `JSAtlas/src/data/libraries/*.ts` and runtime output verification | Generated catalog is never edited as source; output kind comes from declared contract and must match execution. |
| Public group/item display order | [guide-006](../guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md) | Shared ordering metadata and generated JSAtlas libraries | Guide order is authoritative; alphabetical sort cannot override it. |
| Test runner and suite execution | `js-compute-packages/package.json`, root lockfile and `scripts/run-all.mjs` | package scripts and CI | Workspace-owned pinned binaries; run package suites sequentially with explicit resolved path and exit status. |
| Verification evidence | This plan’s R110 acceptance matrix | Machine-readable report consumed by local/CI gates | Required fields: package, symbol, declared kind, actual kind, output checks, render checks, error and source links; no hidden skips. |

**Semver/release decision.** All 12 package manifests currently declare `2.0.0`. Removing legacy SceneIR input and changing render method/result contracts is a breaking public change, so the coordinated target is `3.0.0` for all 12 packages. The release window is “after downstream acknowledgement and integrated acceptance,” with no calendar date claimed. A package may not publish early on its own.

**Downstream consumer inventory (read-only discovery; no cross-project files changed).** Search scope was `js-interface-packages/` and `fastdocs/`, excluding `node_modules`, `dist`, `build` and lockfiles. Counts below are candidate source files containing direct package-name imports/references; exact API migration file lists are finalized by symbol-level search before GĐ7.

| Consumer project | Evidence in workspace | Required migration surface | Owner/contact | Status |
| --- | --- | --- | --- | --- |
| `js-interface-packages/remotion-studio` | `package.json` declares all 12 packages; 139 source files match package imports/references. Scene consumers include `src/lib/compute/**`, `src/lib/**` and showcase/examples. | Update imports/types and all SceneIR/renderer consumers; rebuild package adapters/examples against 3.0.0. | Project owner/approver confirmed by user in this conversation. | Acknowledged; migration belongs to later cutover |
| `js-interface-packages/slidekit-studio` | `package.json` declares all 12 packages; 23 source files match package imports/references. | Update compute adapters, template/example consumers and type references. | Project owner/approver confirmed by user in this conversation. | Acknowledged; migration belongs to later cutover |
| `js-interface-packages/mdx-book-studio` | `package.json` declares all 12 packages; 15 source files match package imports/references. `tests/fast-figure.test.ts` and `examples/**.fig.ts` include SceneIR/`fastgeo/ir` use. | Update figure compilers/rendering, fixtures, examples and public type assumptions. | Project owner/approver confirmed by user in this conversation. | Acknowledged; migration belongs to later cutover |
| `js-interface-packages/scene-renderer` | Six candidate source files reference compute packages; `package.json` declares `fastcalc`, while source/tests also import `fastgeo`, `fastgeo/ir` and `fastgeo/svg`. | Confirm and declare actual package dependencies; update renderer adapters/tests to canonical SceneIR and methods. | Project owner/approver confirmed by user in this conversation. | Acknowledged; dependency declaration mismatch tracked |
| `js-interface-packages/domain-visuals` | One candidate source file contains compute-package references; adapters/catalog include package compatibility metadata. | Determine which entries are runtime imports versus metadata and update only actual consumers. | Project owner/approver confirmed by user in this conversation. | Acknowledged; exact symbol migration resolved in cutover inventory |
| `fastdocs` | No direct package import found in scanned source files; repository may still contain documentation or generated references outside source files. | Include docs/build inputs in final symbol-level search; no migration asserted yet. | Not recorded in repository; acknowledgement required if consumer found. | Search not yet exhaustive by symbol |

These are **consumer identities**, not edits to those projects. The user confirmed in this conversation that they are owner/approver for all five downstream projects listed above. Later cross-project implementation must still follow each project’s `AGENTS.md`; final symbol-level file lists are part of cutover preparation, not a claim that downstream code has already migrated. The source search found no direct Fast package import in `fastdocs`; docs/generated references are checked again during release inventory.

**Bundle and verification baseline decisions.** Rev-110 records the largest application chunk at `786.89 kB raw / 152.73 kB gzip` and FastCalc at `624.26 kB raw / 67.93 kB gzip`; Vite’s warning threshold is `500 kB raw`. The existing JSAtlas `dist/index.html` snapshot directly loads `index-D4as-mXh.js` (`768.45 KiB raw / 150.67 KiB gzip`) and `index-CFyRCLNa.css` (`51.96 KiB raw / 9.26 KiB gzip`), for an initial direct-asset total of `820.41 KiB raw / 159.93 KiB gzip`. The existing FastCalc chunk is `609.62 KiB raw / 66.93 KiB gzip`. Baseline is the observed dist snapshot; no build or tests were rerun for this planning phase. Set the initial route budget at `≤500 KiB raw / ≤159.93 KiB gzip`, and each lazy package JS chunk at `≤500 KiB raw / ≤66.93 KiB gzip`; these are explicit first-cut budgets, with the gzip caps preventing regression from measured snapshot values. Vite’s `manualChunks`/dynamic import graph and package-switch latency are measured in plan-084 GĐ4 before optimization is accepted. Test execution policy is sequential at the workspace runner, with zero silently skipped packages and full runner-path/exit-code evidence.

**Verification report contract.** Each row identifies `packageId`, exported symbol, example/scenario ID, declared output kind, actual output kind, contract validation result, render result (including draw count where applicable), error code/details, skipped status/reason, and source/catalog links. Aggregate counts must expose denominators per package and output kind; any required skip or mismatch fails the gate.

**Bổ sung 2026-12-24.** Kiểm kê downstream ở mức symbol và danh sách chỗ phải sửa trước `3.0.0` ở [rev-112](../reviews/rev-112_2026-12-24_nghiem-thu-lai-plan-081-gd1-gd4.md). GĐ1–GĐ4 được chạy lại đạt trong cùng tài liệu.

### Giai đoạn 2 — Verification foundation trước breaking change — ✅ Hoàn thành

- [x] Thực hiện nền tảng của [plan-084](plan-084_2026-12-21_governance-verification-performance-jsatlas.md): GĐ1 API surface generator, GĐ2 guide-006 ordering gate và GĐ3 test/toolchain determinism.
- [x] Xác nhận workspace-local test runner chạy tuần tự; 12 suite có exit status thực; manifest/order validators bắt stale/drift trước cutover.
- [x] Sửa đúng harness/toolchain blockers phát hiện khi chạy thật: test package-root resolver ở fastgeo/fastcalc/fastgraph/faststats, external `typeRoots` ở fastgraph/faststats, và polyline fixture fields sai ở 5 package domain.
- **Nghiệm thu:** 12/12 manifest check; ordering gate 12/12; structure 12/12; test-runner smoke pass; 344 package tests pass / 0 fail / 0 skipped. Contract checks mới cho canonical schema vẫn chờ GĐ3 runtime cutover.
- **Evidence:** `npm run api:verify`, `npm run guide:verify-order`, `npm run verify:structure`, `npm run test:runner-smoke` đều exit 0; `npm run test:all` exit 0. Runner path chỉ đến `js-compute-packages/node_modules/.bin/tsc.cmd`; không còn fallback sang sibling `node_modules`.

### Giai đoạn 3 — Package runtime cutover — ✅ Hoàn thành

- [x] Thực hiện [plan-082](plan-082_2026-12-21_cutover-sceneir-svg-canvas-12-package.md) cho 12/12 gói. SceneIR và SVG/Canvas đã cutover theo design-003.
- [x] Đóng R110-01 và R110-02 ở runtime 12 gói, bàn giao hợp đồng và API manifest cho JSAtlas.
- **Nghiệm thu:** [rev-111](../reviews/rev-111_2026-12-21_nghiem-thu-runtime-plan-082.md) ghi 344/344 test đạt, lint/build 12/12, kiểm tra SceneIR và API 12/12. Catalog JSAtlas còn chờ plan-083.

### Giai đoạn 4 — JSAtlas catalog and examples workstream — ✅ Hoàn thành

- [x] Thực hiện [plan-083](plan-083_2026-12-21_chuan-hoa-catalog-mwe-outputcontract-jsatlas.md) trên generator, registry, worker, UI counts, type metadata và preview states.
- [x] Đóng R110-03 đến R110-07; generated library data khớp runtime API mới.
- **Nghiệm thu:** Plan-083 validator và browser acceptance đạt; không còn preview/caption/catalog mismatch. Bằng chứng và giới hạn còn mở ở mục 5 của plan-083.

### Giai đoạn 5 — Governance, integrated verification và performance — ✅ Hoàn thành

- [x] Hoàn tất plan-084 GĐ4–GĐ5: bundle baseline/budgets và downstream release register.
- [x] Đóng R110-08 đến R110-11; tạo gate ngăn drift tái diễn.
- **Nghiệm thu:** Plan-084 ordering/API-manifest/test-runner/performance gates sẵn sàng; downstream register đủ owner và budget gate có evidence. Đạt theo [rev-113](../reviews/rev-113_2026-12-24_nghiem-thu-plan-081-gd5.md); phát hành major còn chờ xác nhận downstream. *Rà lại 25/12/2026: các cổng đạt trên máy và trong CI ([PR #1](https://github.com/ducquanghuy51-art/webdocs/pull/1)).*

### Giai đoạn 6 — Integrated cross-package acceptance — ✅ Hoàn thành

- [x] Chạy đúng thứ tự: package lint/typecheck → package tests → package build → API/SceneIR validators → JSAtlas sync → all-output-kind examples → JSAtlas lint/build → browser matrix.
- [x] Xác nhận mọi generated catalog được sinh idempotent từ source mới và không còn stale module caches.
- [x] Browser-check representative graphics/output route ở từng domain; tất cả 12 package được route/sample smoke, SVG/Canvas/SceneIR/error/no-preview states được quan sát.
- [x] Đo route loading/bundle budget và so baseline; kiểm keyboard/accessible labels, responsive preview, counts và source badges.
- [x] Xác nhận upstream package export tables, `api-surface.json`, guides, MWE registry, catalog, examples, worker và UI đều trỏ cùng contract version.
- **Nghiệm thu:** Toàn bộ R110-01…R110-11 có evidence link; suite không có skipped package/kind; mọi exception đã bị xóa hoặc chương trình còn mở. Đạt theo [rev-114](../reviews/rev-114_2026-12-24_nghiem-thu-plan-081-gd6.md).

### Giai đoạn 7 — Breaking release/cutover gate — ✅ Hoàn thành ở phạm vi dùng trong kho

> **Quyết định của chủ dự án (25/12/2026):** 12 gói chỉ dùng trong kho này. Các việc phục vụ phát hành ra ngoài không áp dụng (➖). Nếu sau này phát hành, mở lại các mục ➖ và lỗi đóng gói ghi ở [rev-116](../reviews/rev-116_2026-12-25_ra-soat-plan-081-gd0-gd7.md).

- [x] Chuyển `scene-renderer` và ba studio sang SceneIR v1; còn mở ghi ở [rev-115](../reviews/rev-115_2026-12-24_chuyen-doi-downstream-sang-hop-dong-sceneir-v1.md).
- ➖ Thu xác nhận chuyển đổi từ owner của downstream consumers; phát hành migration notes chính xác cho đổi signature/type/schema. *Không áp dụng: không phát hành. Bốn dự án dùng gói đã chuyển và không còn lời gọi lỗi; `releaseAcknowledgement` giữ nguyên `pending`.*
- ➖ Tăng major version cho packages nếu public contract đổi theo semver; publish khi downstream readiness và các gates đã pass. *Không áp dụng: không publish; 12 gói giữ `2.0.0`.*
- [x] Không ship compatibility adapter/alias/fallback; old SceneIR input bị reject rõ với error code mới. *Cổng `sceneir` đạt 25/12/2026: dạng cũ bị từ chối ở cả SVG và Canvas (`INVALID_SCENE`).*
- **Nghiệm thu:** Downstream consumer inventory đủ 100%, release artifacts và migration notes thống nhất, không có public legacy path. *Đạt phần kiểm kê (4 dự án, 165 file import) và không có đường cũ; phần release artifacts và migration notes không áp dụng.*

### Giai đoạn 8 — Hậu kiểm toàn diện — 🟡 Đã hậu kiểm, còn R110-08

- [x] Tạo rev hậu kiểm mới với scorecard cho đủ 12 package, catalog, examples/output kinds, order, manifests, test infra, performance và browser/accessibility.
- [x] Đánh dấu trạng thái child plans, plan-081 và `docs/plans/README.md`; ghi giới hạn đo nếu còn.
- **Nghiệm thu:** Rev hậu kiểm chứng minh toàn bộ R110 rows đóng bằng evidence; trạng thái “hoàn thành” không dựa trên cam kết tương lai. *Chưa đạt 25/12/2026: 10/11 dòng đóng, R110-08 đạt một phần ([rev-117](../reviews/rev-117_2026-12-25_hau-kiem-toan-dien-plan-081-gd8.md)).*

## 5. Rủi ro và kiểm soát

| Rủi ro | Kiểm soát |
| --- | --- |
| Breaking schema/API làm hỏng consumer ngoài workspace | Consumer inventory/owner confirmation trong GĐ1/GĐ6; major-version release và migration notes; không thêm adapter |
| Layer semantics domain-specific bị làm phẳng khi canonical hóa | Chỉ cố định envelope và `SceneLayerBase`; payload union giữ type domain; cross-render subset có fixtures riêng |
| Generated catalog diverges khỏi source | Generate-only source of truth; deterministic sync; stale diff và unknown/type checks là gates |
| Test runner thiếu memory hoặc resolve dependency từ dự án khác | Workspace-owned pinned tool; sequential package schedule; log node/path/memory; retry không thay evidence gốc |
| Performance cải thiện ở build nhưng chậm ở route thực | Record initial/lazy route load, compressed size và browser timing; budget gate cho chunk và route |
| Guide order bị manual duplicate list làm lệch | Một declared ordering source; automated comparison; không alphabetical fallback |

## 6. Trạng thái đích sau khi hoàn tất chương trình

Sau GĐ8, toàn bộ findings R110-01…R110-11 phải đóng bằng các evidence nêu ở mục 2. Không còn API/class/schema/catalog variation theo package ngoài payload domain được định kiểu; không còn legacy code path; `typeName: unknown` = 0; API manifests = 12/12; default graphics MWE đều render đúng kind; verifier coverage = 12/12 × mọi kind; ordering gate khớp guide-006; switcher counts đúng; tests có kết quả chạy thực; JSAtlas bundle nằm trong budget đã phê duyệt. Bất kỳ mục nào thiếu evidence giữ trạng thái chương trình mở.
