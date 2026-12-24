# Kế hoạch `plan-036`: Tái cấu trúc Phân nhóm API Public `JSAtlas` theo Phương án C (Kiến trúc 4 Tầng Zero-Maintenance)

- **Mã tài liệu:** `plan-036`
- **Ngày lập:** 2026-12-16
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4)
- **Tiền nhiệm (Trước đó):** [rev-024](../reviews/rev-024_2026-12-16_danh-gia-cach-phan-nhom-api-public-jsatlas.md) · [guide-006](../guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md) · [plan-035](plan-035_2026-12-16_nang-cap-toan-dien-jsatlas-theo-guide-005-va-rev-023.md)
- **Kế nhiệm (Tiếp theo):** *(chưa có)*
- **Phạm vi:** `js-compute-packages/JSAtlas/` (`scripts/sync-js-libraries.mjs`, `src/types/atlas.ts`, `src/components/sidebar/Sidebar.tsx`, `src/components/detail/ApiDetail.tsx`, `src/components/overview/LibraryOverview.tsx`, `src/data/libraries/*.ts`), `docs/guide/guide-005_*.md`, `docs/guide/guide-006_*.md`.

---

## 1. Mục tiêu Kiến trúc & Tiêu chuẩn Hiệu năng

Triển khai trọn vẹn **Phương án C** từ [guide-006](../guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md) và khắc phục toàn bộ **6 lỗi kiến trúc sâu** đã chỉ ra trong [rev-024](../reviews/rev-024_2026-12-16_danh-gia-cach-phan-nhom-api-public-jsatlas.md):

1. **Zero-Runtime-Overhead ($O(1)$ tại trình duyệt):** Mọi phép phân nhóm, dựng đồ thị thực thể, sắp xếp ưu tiên Entry-point và hợp nhất đa-subpath đều thực hiện **100% tại build-time** trong `sync-js-libraries.mjs`. Ứng dụng React chỉ render cấu trúc JSON tĩnh đã chuẩn bị sẵn.
2. **Độ phức tạp Build-time Tuyến tính $O(F + S)$:** Tránh parse AST TypeScript nặng nề nhiều lần; dùng bộ chỉ mục 1-lượt (single-pass index) đọc `src/index.ts`, `.d.ts` và JSDoc cache để toàn bộ lệnh `sync:libraries` trên cả 12 gói hoàn tất dưới **3 giây**.
3. **Chi phí Bảo trì ~0 (Self-Organizing Pipeline):** Khi kỹ sư thêm hàm mới vào `src/compute/<doi-tuong>.ts` hoặc `core/factories.ts` và export ra `src/index.ts`, hệ thống tự động xếp vào đúng nhóm đối tượng thông qua **Source-Module Index → Entity Type-Graph → `@atlasGroup` → `capabilities/`**.
4. **Cân bằng Thông tin theo Luật Miller ($7 \pm 2$) & Hick–Hyman:** Mỗi nhóm `Compute` giữ quy mô lý tưởng **4–15 lệnh**, có cờ kiểm soát tự động (Miller Guardrail) cảnh báo ngay nếu có nhóm phình to hoặc rơi vào fallback chung.
5. **Quy ước Đặt tên & Nhận diện 3 Thành phần (`<Gói> · <Mục-đích> · <Đối-tượng>`):** Mọi lệnh phải phân biệt rõ ràng **thuộc gói nào**, **mục đích gì** (`create`, `compute`, `solve`, `analyze`, `simulate`, `check`, `scene`, `render`, `table`), và **thao tác trên đối tượng nào** (`Equation`, `ProjectileMotion`, `CarnotCycle`...), vừa phục vụ hiển thị/tìm kiếm tức thì trên `JSAtlas` vừa làm **Naming Linter** kiểm soát chất lượng đặt tên ở 12 gói.

---

## 2. Thiết kế Pipeline Phân loại 4 Tầng (Deterministic & Precedence-Safe)

Thay thế chuỗi 11 khối `if` regex dễ gãy trong `classifyApiSymbol()` bằng pipeline thuần túy sau khi đã có `outputContract` và chỉ mục `.d.ts`:

```text
Symbol + Subpaths + OutputContract + SourceModule + EntityTypeGraph
   │
   ├─[Tầng 1: Ranh giới Cứng (Type-Level & Subpath Truth)]
   │    ├─ kind === 'type' ──────────────────────────► Khối 3: sdk-types (ẩn ở Public)
   │    ├─ subpath '/themes' | THEME_* | isWcagAA ───► Khối 3: sdk-themes (gom 4a+4b+4c)
   │    ├─ subpath '/errors' | Fast*Error | *_CODES ─► Khối 3: sdk-errors (bỏ regex /error/i lỏng)
   │    ├─ CANONICAL_CONFIG_SET (VERSION, createContext) ► Khối 3: sdk-config
   │    ├─ subpath '/svg','/canvas','/ir' hoặc scene-ir/svg:
   │    │    ├─ build*Scene | *Layer ────────────────► Khối 2: graphics-scenes
   │    │    └─ renderSvg | renderCanvas | Builder ──► Khối 2: graphics-drivers
   │    └─ outputContract.kind === 'table' | '/serialization' | toCsv | encodeJson
   │         └───────────────────────────────────────► Khối 2: graphics-tables-io
   │
   ├─[Tầng 2: Source-Module Driven (O(F) từ src/index.ts)]
   │    └─ Tra map `symbol -> sourceModule` (vd: compute/equations, compute/intervals)
   │         └─ Ánh xạ qua `MODULE_TOPIC_LABELS` ──► Khối 1: compute-<topic>
   │
   ├─[Tầng 3: Entity Type-Graph Clustering (O(S) từ .d.ts)]
   │    └─ Nếu symbol ở core/factories.ts hoặc chưa khớp module:
   │         └─ Lấy returnType / firstParamType (vd: CarnotCycle, GasState, IntervalSetEntity)
   │         └─ Nối vào nhóm đối tượng của thực thể đó ──► Khối 1: compute-<topic>
   │
   └─[Tầng 4: JSDoc @atlasGroup & capabilities/<pkg>.mjs Fallback]
        ├─ Đọc `/** @atlasGroup <Tên nhóm> */` nếu có
        ├─ Tra `CAPABILITIES_MAP[pkg].supported[].apiIds`
        └─ Fallback cuối: `compute-general` (kèm cảnh báo CI)
```

### Khắc phục 3 Lỗi Kỹ thuật Cốt lõi Song song:
- **Fix First-Subpath-Wins:** Lưu `exportSubpaths: string[]` cho mọi API thay vì drop trùng ngay tại `seenSymbols`. Nếu API export ở cả root `.` và subpath chuyên biệt (ví dụ `fastcalc` và `fastcalc/themes`), ưu tiên giữ `subpath` chuẩn theo vai trò nhưng hiển thị đủ tất cả đường dẫn import hợp lệ trên `ApiDetail`.
- **Fix `Sidebar.tsx` `matchesOutputFilter` & `stats.computeCount`:** Thay thế check hậu tố cũ `['compute-metrics', 'compute-algorithms', 'compute-predicates']` bằng `item.pillarKind === 'compute'` hoặc `outputContract.kind` (`math-value`, `metrics`, `entity`, `boolean`).
- **Entry-Point Priority Sorting:** Trong mỗi nhóm `Compute`, sắp xếp các **API trọng tâm (`entryPointRole: 'core'`)** (có MWE tay hoặc thuộc nhóm `solve*`/`compute*`/`create*` chính) lên đầu trước các helper cấp thấp, thay vì xếp `A–Z` phẳng.
- **Chuẩn Phân rã Tên Lệnh 3 Thành phần (`ApiSemanticIdentity`):**
  - Tự động trích xuất từ tên hàm + gói + module nguồn thành bộ 3:
    - `packagePrefix`: `geo` (`fastgeo`), `calc` (`fastcalc`), `graph` (`fastgraph`), `stat` (`faststats`), `mech` (`fastmechanicdynamics`), `thermo` (`fastthermodynamics`), `em` (`fastelectromagnetics`), `nuc` (`fastnuclearquantum`), `gchem` (`fastgeneralchemistry`), `ichem` (`fastinorganicchemistry`), `ochem` (`fastorganicchemistry`), `achem` (`fastappliedchemistry`).
    - `intent`: động từ mục đích chuẩn (`create` | `compute` | `solve` | `analyze` | `simulate` | `convert` | `check` | `scene` | `render` | `format` | `sdk`).
    - `targetObject`: đối tượng xử lý (ví dụ `IdealGas`, `CarnotCycle`, `ProjectileMotion`, `Equation`, `Derivative`).
  - **Chiến lược An toàn (Zero-Breakage):** Không đổi tên vật lý hàng loạt gây vỡ `slidekit-studio`, `remotion-studio`, `mdx-book-studio` khi chưa có codemod đồng bộ; thay vào đó:
    1. Chuẩn hóa hiển thị nhãn `[<pkg>] <intent> · <Object>` trên `JSAtlas` (Sidebar, Search, ApiDetail).
    2. Bổ sung **Naming Linter** vào `sync-js-libraries.mjs` để phát hiện và cảnh báo các tên hàm mơ hồ thiếu thành phần mục đích/đối tượng (ví dụ `s`, `p`, `num`, `calc`, `solve` đứng trơ) làm danh sách đề xuất đổi tên/alias có kiểm soát.

---

## 3. Lộ trình Triển khai 4 Giai đoạn

### Giai đoạn 1: Nâng cấp Schema & Bộ Chỉ mục Build-time (`Source-Module` + `Entity Type-Graph`) ✅
- [x] **Bước 1.1:** Mở rộng [atlas.ts](../../js-compute-packages/JSAtlas/src/types/atlas.ts) (`JsApiItem` thêm `exportSubpaths?: string[]`, `entryPointRole?: 'core' | 'helper'`, `semanticIdentity?: { packagePrefix: string; intent: string; targetObject: string }`; `JsMajorGroup` thêm `pillarKind?: 'compute' | 'graphics' | 'sdk' | 'internal'`).
- [x] **Bước 1.2:** Viết `buildSourceModuleIndex(pkgDir)` trong [sync-js-libraries.mjs](../../js-compute-packages/JSAtlas/scripts/sync-js-libraries.mjs) đọc `src/index.ts` (và `export * from '...'` 1–2 cấp) + cache JSDoc `@atlasGroup` trong 1 lượt duyệt $O(F)$.
- [x] **Bước 1.3:** Viết `buildEntityClusterIndex(schemaIndex, moduleIndex)` liên kết kiểu trả về của `create*` với kiểu tham số đầu vào của `compute*`/`solve*`/`is*`, đồng thời đổi luồng `syncPackage()` chạy `inferOutputContract()` **trước** phân nhóm và lưu đủ `exportSubpaths[]`.
- [x] **Kiểm chứng GĐ 1:** `sync:libraries` chạy `5.78s` (gồm khởi động `npm`, `0` lỗi parse trên cả 12 gói) và `tsc --noEmit` PASS.

### Giai đoạn 2: Cấu hình `MODULE_TOPIC_LABELS` & Tối ưu Phân bố 12 Gói (Miller Guardrail) ✅
- [x] **Bước 2.1:** Định nghĩa bảng ánh xạ `MODULE_TOPIC_LABELS` chuẩn hóa cho các module nguồn của 12 gói + `fallbackMathTopic()` cho `fastgeo`, `fastgraph`, `faststats`, chuyển `syncPackage()` sang **3 Khối (`1. Tính toán & Mô hình`, `2. Đồ họa, Bảng biểu & Xuất dữ liệu`, `3. Hạ tầng SDK & Hợp đồng Kiểu`)**.
- [x] **Bước 2.2:** Bổ sung `Miller Guardrail` và **Naming Linter** (`<Gói> · <Mục-đích> · <Đối-tượng>`) vào cuối `sync-js-libraries.mjs`: đảm bảo **0 rò rỉ `type` vào Khối 1–2**, **0 hàm tính sai số khoa học bị hút vào `sdk-errors`**, và khắc phục barrel `index.ts` trong `buildSourceModuleIndex`.
- [x] **Bước 2.3:** Áp dụng sắp xếp `entryPointRole: 'core'` lên đầu mỗi nhóm, sau đó mới theo `A–Z`, và đồng bộ `stats.computeCount`.
- [x] **Kiểm chứng GĐ 2:** `npm.cmd run atlas:verify` PASS 100% (`611 passed, 0 failed` Registry MWE; `539 passed, 0 failed, 0 stubs` Generated MWE; `0` gói thiếu `exampleCaption`) và phân bố nhóm 12 gói đã tách gọn theo đối tượng (xóa bỏ túi `3b` 102 lệnh).

### Giai đoạn 3: Nâng cấp UI/UX (`Sidebar.tsx`, `LibraryOverview.tsx`, `ApiDetail.tsx`) ✅
- [x] **Bước 3.1:** Cập nhật [Sidebar.tsx](../../js-compute-packages/JSAtlas/src/components/sidebar/Sidebar.tsx):
  - Sửa `matchesOutputFilter(item, 'compute')` dùng `pillarKind` / `outputContract.kind` (bỏ hardcode 3 hậu tố cũ).
  - Hiển thị cấu trúc 3 Khối rõ ràng (`1. Tính toán & Mô hình`, `2. Đồ họa & Xuất dữ liệu`, `3. Hạ tầng SDK`), thu gọn mặc định Khối 3 ở chế độ `Public`, ẩn tuyệt đối mọi `item.kind === 'type'` ở chế độ `Public` khi không tìm kiếm.
  - Gắn badge tinh gọn `CORE` cho `entryPointRole === 'core'` và hiển thị phụ đề ngữ nghĩa `<intent> · <targetObject>` (hoặc `[<packagePrefix>]` khi tìm kiếm).
- [x] **Bước 3.2:** Cập nhật [ApiDetail.tsx](../../js-compute-packages/JSAtlas/src/components/detail/ApiDetail.tsx) hiển thị tất cả `exportSubpaths[]` hợp lệ + badge `<packagePrefix> · <intent> · <targetObject>` ở header, và cập nhật [LibraryOverview.tsx](../../js-compute-packages/JSAtlas/src/components/overview/LibraryOverview.tsx) đồng bộ thẻ trụ cột theo 3 Khối mới.
- [x] **Kiểm chứng GĐ 3:** `npm.cmd run atlas:build` (`tsc --noEmit` + `vite build`) PASS 0 lỗi (`✓ built in 27.34s`).

### Giai đoạn 4: Kiểm chứng Trình duyệt, Cập nhật Tài liệu & Khóa Chỉ số ✅
- [x] **Bước 4.1:** Kiểm tra trực quan trên trình duyệt tại `http://localhost:3000` cho đại diện cả 3 môn (`fastcalc`, `fastthermodynamics`, `fastorganicchemistry`):
  - Xác minh Sidebar chế độ `Public` gọn gàng (3 Khối, `Types` ẩn), các nhóm đối tượng hiển thị đủ `create* + compute* + solve*`, phần `Đồ họa` tách riêng rành mạch, bộ lọc `Tính toán` / `Tất cả` hoạt động chính xác, badge `CORE` và `[calc] solve · Equation` hiển thị chuẩn xác.
  - Xác minh deep-link `#/fastcalc/fastcalc-solveequation` và sandbox chạy ổn định (0 lỗi console).
- [x] **Bước 4.2:** Chạy toàn bộ bộ kiểm định: `npm.cmd run verify:structure` (`12/12 PASS`), `npm.cmd run atlas:verify` (`100% PASS`), `npm.cmd run atlas:build` (`PASS`).
- [x] **Bước 4.3:** Cập nhật [guide-005](../guide/guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md), chốt trạng thái [guide-006](../guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md), đánh dấu hoàn thành `plan-036` và đồng bộ [docs/plans/README.md](README.md).
