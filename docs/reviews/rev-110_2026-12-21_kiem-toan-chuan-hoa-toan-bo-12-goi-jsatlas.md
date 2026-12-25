# `rev-110` — Kiểm toán chuẩn hóa toàn bộ 12 package trong JSAtlas

- **Ngày:** 2026-12-21
- **Trạng thái:** 🔴 Cấu trúc workspace và build đạt; API graphics, SceneIR, metadata, MWE verification và API surface documentation chưa đạt chuẩn hóa 100%
- **Tiền nhiệm (Trước đó):** [rev-109 — Kiểm toán luồng đồ họa và giải nghĩa SVG / IR](rev-109_2026-12-21_kiem-toan-luong-do-hoa-va-svg-ir-jsatlas.md) · [plan-080 GĐ1 — Hợp đồng chuẩn tắc](../plans/plan-080_2026-12-21_chuan-hoa-hop-dong-sceneir-va-renderer-12-goi.md)
- **Kế nhiệm (Tiếp theo):** [plan-081 — Chương trình chuẩn hóa triệt để JSAtlas/12 gói](../plans/plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) · [plan-082 — Runtime SceneIR/SVG/Canvas](../plans/plan-082_2026-12-21_cutover-sceneir-svg-canvas-12-package.md) · [plan-083 — Catalog/MWE/OutputContract](../plans/plan-083_2026-12-21_chuan-hoa-catalog-mwe-outputcontract-jsatlas.md) · [plan-084 — Governance/verification/performance](../plans/plan-084_2026-12-21_governance-verification-performance-jsatlas.md)

## 1. Kết luận điều hành

JSAtlas đang tổng hợp đủ 12 package và cấu trúc package qua được `verify:structure`, nhưng hệ sinh thái **chưa chuẩn hóa end-to-end**. Có một bộ khung chung đáng kể—12 package có các subpath chính, build workspace thành công, registry có MWE cho cả 12—nhưng contract giữa package source, generated catalog, UI labels và verification còn các khoảng đứt rõ ràng.

Các blocker lớn nhất:

1. `SceneIR` vẫn có nhiều top-level schema; tên `IR`/`SceneIR` chưa ánh xạ thành một contract duy nhất.
2. Graphics API mới đồng nhất ở function/subpath; class parity chỉ **10/12**, tên SVG method chia **4/6**, và Canvas return contract chia **4 summary / 8 void**.
3. MWE mặc định vẫn có trường hợp kiểm tra `typeof` nhưng caption hứa scene/hình. `verify:examples` báo pass mà không so kết quả chạy với `outputContract`; phần generated-MWE verification còn chỉ quét bốn thư viện đầu tiên.
4. Catalog có **207** `outputContract.typeName = "unknown"`; chỉ **4/12** package có `docs/reference/api-surface.json`.

Vì vậy, trạng thái chính xác là: **12/12 package được gom và build, nhưng chưa có một chuẩn runtime/catalog/documentation/verification duy nhất bao phủ đủ 12/12**. Các finding này khớp phạm vi xử lý của plan-080; GĐ2–G7 chưa được thực hiện.

## 2. Phạm vi và phương pháp

Đã rà `fastgeo`, `fastcalc`, `fastgraph`, `faststats`, `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`, `fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`; generated catalogs và MWE registry của JSAtlas; `sync-js-libraries.mjs`, `verify-examples.mjs`, `LibrarySwitcher`; quy tắc guide-003/guide-006 và AGENTS.md.

Lệnh hiện trạng đã chạy:

| Lệnh | Kết quả |
| --- | --- |
| `npm run verify:structure` (trong `verify:all`) | PASS **12/12** theo guide-003: 8 subpaths, 12 themes, 12 error APIs, 9 IR APIs |
| Lint/typecheck toàn workspace | PASS **12/12** package |
| `npm run build:all` | PASS **12/12** package |
| `npm run atlas:verify` | Sync đủ 12 catalog; **611 registry MWE pass / 0 fail**; **539 generated MWE pass / 0 fail / 0 typeof stub trong phần được quét**; Library Examples **9 pass / 0 fail** |
| `npm run atlas:build` | TypeScript + Vite build PASS; có cảnh báo chunk JavaScript vượt 500 kB |
| Test suite trong `npm run verify:all` | **Không có kết quả test**: tiến trình dừng trước test đầu tiên với Node `uv_os_get_passwd returned ENOMEM`; resolver trỏ đến `js-interface-packages/slidekit-studio/node_modules/.bin/tsx.cmd` |
| `npm test` tại `fastgeo` | **Không có kết quả test**: package-local shell báo `tsc is not recognized`; đây là lỗi toolchain/path trong môi trường lệnh, chưa phải test assertion thất bại |

Hai lỗi chạy test không được tính thành test fail của package; chúng để lại khoảng trống xác minh. Build/typecheck và MWE verifier là các tín hiệu độc lập, không thay cho unit test suite.

## 3. Ma trận chuẩn hóa theo package

| Package | `SvgDriver` | Method SVG class | `CanvasDriver` | Canvas function return | API surface manifest | `typeName: unknown` |
| --- | --- | --- | --- | --- | --- | ---: |
| `fastgeo` | Có | `renderToString` | Có | `CanvasRenderSummary` | Có | 15 |
| `fastcalc` | Có | `renderToString` | Có | `CanvasRenderSummary` | Có | 14 |
| `fastgraph` | Có | `renderToString` | Có | `CanvasRenderSummary` | Có | 10 |
| `faststats` | Có | `renderToString` | Có | `CanvasRenderSummary` | Có | 9 |
| `fastmechanicdynamics` | Có | `render` | Có | `void` | **Thiếu** | 8 |
| `fastthermodynamics` | Có | `render` | Có | `void` | **Thiếu** | 25 |
| `fastelectromagnetics` | Có | `render` | Có | `void` | **Thiếu** | 49 |
| `fastnuclearquantum` | Có | `render` | Có | `void` | **Thiếu** | 6 |
| `fastgeneralchemistry` | Có | `render` | Có | `void` | **Thiếu** | 30 |
| `fastinorganicchemistry` | **Thiếu** | — | **Thiếu** | `void` | **Thiếu** | 13 |
| `fastorganicchemistry` | **Thiếu** | — | **Thiếu** | `void` | **Thiếu** | 13 |
| `fastappliedchemistry` | Có | `render` | Có | `void` | **Thiếu** | 15 |
| **Tổng** | **10/12** | **4 `renderToString`, 6 `render`** | **10/12** | **4 summary, 8 `void`** | **4/12** | **207** |

Public function exports `renderSvg` và `renderCanvas` có ở **12/12**. Tuy vậy signatures cũng không đồng nhất hoàn toàn: bốn package đồ họa/toán (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`) nhận `SceneIR | BuildSceneInput` và tự dựng scene; tám package domain chỉ nhận `SceneIR`. Các class bị thiếu ở inorganic/organic.

## 4. Findings theo mức độ

### P1 — Không có một SceneIR top-level contract duy nhất

Các declarations và builders khác nhau về `kind` (`'scene'`, `'SceneIR'`, `'scene-ir'` hoặc không có), version (`version: string`, `'2.0'`, không có), package identity (`package`, bỏ trống), theme (`theme`, đôi khi object `ThemeSpec`), viewport shape, top-level `latexLabels` và `meta`. JSAtlas worker hiện nhận một số dạng bằng duck-typing. Hai đối tượng `SceneIR` cùng tên không bảo đảm có thể trao đổi giữa packages.

`IR` còn là tên subpath/module (`pkg/ir`), còn `SceneIR` là một type được khai báo riêng ở từng package. Catalog/UI chưa giải thích ranh giới này nhất quán. Đây là bất tương thích dữ liệu, không chỉ là khác cách viết type.

### P1 — SVG/Canvas mới parity ở subpath/function, chưa parity ở class và result

- Tất cả 12 package có `./svg`, `./canvas`, `renderSvg`, `renderCanvas`.
- Class pair thiếu ở `fastinorganicchemistry` và `fastorganicchemistry`.
- `SvgDriver.renderToString()` có ở 4 package; 6 package dùng `.render()`.
- Canvas class/function trả `CanvasRenderSummary` ở bốn package; tám package trả `void`.
- Bốn package math nhận target/entity trực tiếp rồi dựng scene; tám package còn lại yêu cầu SceneIR đã dựng sẵn.

SVG string và Canvas drawing vốn có transport khác nhau; điểm thiếu chuẩn là tên/signature/options/error contract và summary Canvas không thống nhất.

### P1 — Default example có thể hứa hình nhưng không tạo output hình

Catalog hiện tại vẫn có `fastthermodynamics/buildPistonScene` với code:

```js
import { buildPistonScene } from 'fastthermodynamics/ir';
return { exported: typeof buildPistonScene, from: 'fastthermodynamics/ir' };
```

Caption của cùng item nói đầu ra là SceneIR sẵn sàng đưa vào `UnifiedSceneView` / `renderSvg`. Snippet không gọi builder và không trả SceneIR; runner chỉ có thể hiển thị JSON. Catalog còn gán `outputContract.kind = "scene-ir"`, `typeName = "unknown"`, và import `/ir` nhưng `entryPointRole = "core"`.

Đây là bằng chứng trực tiếp rằng `611 passed` không khẳng định mọi default example khớp `OutputContract` hoặc tạo preview như caption hứa.

### P1 — Verifier không kiểm tra đúng tầng contract và không quét hết generated examples

`verify-examples.mjs` kiểm tra MWE trả khác `undefined`, có textual check cho một số dạng `typeof` stub và một kiểm tra SVG hình học riêng cho FastGeo. Nó không lấy `outputContract.kind` để xác nhận runtime result là SceneIR/SVG/Canvas; không xác nhận Canvas drawCalls > 0; không validate envelope/version/packageId/layer schema.

Phần “generated MWE” chỉ lặp qua `fastgeo`, `fastcalc`, `fastgraph`, `faststats`. Vì thế `0 typeof stub` trong summary chỉ nói về 4 generated catalogs được quét; không phải 12. Registry MWE 611 cases chạy thành công vẫn không chứng minh default `exampleCode` của mọi API đúng loại output.

### P2 — 207 output contract không khai báo typeName cụ thể

Generated catalogs có **207** item `typeName: "unknown"`:

| Package | Số lượng | Package | Số lượng |
| --- | ---: | --- | ---: |
| `fastelectromagnetics` | 49 | `fastgeneralchemistry` | 30 |
| `fastthermodynamics` | 25 | `fastgeo` | 15 |
| `fastappliedchemistry` | 15 | `fastcalc` | 14 |
| `fastinorganicchemistry` | 13 | `fastorganicchemistry` | 13 |
| `fastgraph` | 10 | `faststats` | 9 |
| `fastmechanicdynamics` | 8 | `fastnuclearquantum` | 6 |

`unknown` xuất hiện cả ở contracts đồ họa như `buildPistonScene`; nó làm type label, signature và consumer guidance không đáng tin cậy. Chưa có phân tích mẫu số theo kind trong báo cáo này, nên không suy diễn tỷ lệ phần trăm.

### P2 — API surface source-of-truth chỉ có ở 4/12 package

`docs/reference/api-surface.json` tồn tại trong `fastgeo`, `fastcalc`, `fastgraph`, `faststats`. Thiếu ở mechanics, thermodynamics, electromagnetics, nuclear, general/inorganic/organic/applied chemistry. Workspace structure verifier vẫn báo PASS 12/12, nên gate hiện không phát hiện thiếu manifest này dù AGENTS yêu cầu cập nhật sau mỗi thay đổi public API.

### P2 — Picker tính số lượng từ stub rỗng

`JS_LIBRARIES` chứa FastGeo đầy đủ và 11 stub library với `majorGroups: []`. `LibrarySwitcher` tính số API cho option từ chính `libraries` prop; thư viện đã load cho trang chi tiết được giữ riêng. Do đó picker có thể hiện `0 API` cho package có catalog đang xem. Đây là sai lệch nguồn dữ liệu UI, không phải thiếu API trong package.

### P2 — Thứ tự group/item không có gate đồng bộ với guide-006

`sync-js-libraries.mjs` hard-code `COMPUTE_GROUP_ORDER` cho 12 package, rồi `sortBucketItems` sắp từng nhóm theo `name.localeCompare`. Root AGENTS yêu cầu cả group lẫn command order tuân theo guide-006 và cấm đảo mạch bằng sort A–Z. `verify:structure` hiện xác nhận guide-003, không xác nhận guide-006; bản thân sync script cũng không đọc guide-006. Dù danh sách group hard-code có thể đang gần thứ tự mong muốn, hiện không có source-of-truth/gate để chứng minh item order luôn khớp guide và không drift.

### P2 — Production bundle lớn và build phát cảnh báo chunk

JSAtlas build thành công nhưng Vite cảnh báo chunk trên 500 kB: chunk ứng dụng lớn nhất khoảng **786.89 kB raw / 152.73 kB gzip**; chunk `fastcalc` khoảng **624.26 kB raw / 67.93 kB gzip**. Chưa có baseline delta/route-level loading profile trong lượt kiểm toán, vì vậy đây là finding cần đo tiếp, chưa kết luận regression. Catalog 12 package + 2,000+ API làm eager loading/serialization cần được rà theo route.

## 5. Điểm đang đạt

- `verify:structure` xác nhận đủ 12 workspace package và bộ 8 subpaths theo guide-003.
- Lint/typecheck và package build đạt 12/12.
- `sync-js-libraries.mjs` sinh đủ 12 library modules; MWE registry có executable coverage rộng và summary 611/0.
- JSAtlas lint và production build thành công.
- API function/subpath SVG và Canvas đều hiện diện ở 12/12; vấn đề tập trung vào class/method/result parity và consumer contract.

Các điểm PASS trên không đóng các P1/P2 về SceneIR, metadata, picker, API surface hoặc validator.

## 6. Ưu tiên xử lý

1. Hoàn thiện cutover SceneIR canonical 12/12 theo `design-003`, xóa shape/heuristic cũ và xác minh builder → renderer.
2. Hoàn tất SVG/Canvas function/class/result parity; loại method alias cũ theo breaking cutover; bổ sung hai class còn thiếu.
3. Sửa generator/registry để default example thực thi API thật và `OutputContract` bị kiểm tra runtime cho cả 12 package/output kinds.
4. Sinh/duy trì API surface manifest cho 12/12; loại toàn bộ 207 `typeName: unknown`; tách source import badge khỏi output kind.
5. Cho LibrarySwitcher dùng manifest/count đã sync, thêm gate guide-006 cho group và item ordering.
6. Lặp lại test suite khi khắc phục toolchain ENOMEM/`tsc` path; đo performance route/chunk bằng baseline và cập nhật hậu kiểm.

## 7. Giới hạn kiểm toán

Browser matrix screen-reader/mobile không được chạy trong lượt này. Package test suite không có kết quả vì lỗi toolchain/môi trường nêu ở mục 2. MWE summary là evidence về script coverage hiện tại, không phải xác nhận trực quan từng API. Chunk size ghi theo output build hiện tại, chưa so với commit baseline.
