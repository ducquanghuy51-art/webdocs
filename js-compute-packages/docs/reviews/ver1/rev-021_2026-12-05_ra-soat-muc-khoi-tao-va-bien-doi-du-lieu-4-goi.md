# Rà soát Chuyên sâu Mục 2: Khởi tạo & Biến đổi Dữ liệu (`2a`, `2b`, `2c`) trên 4 Thư viện

- **Mã báo cáo:** `rev-021`
- **Ngày:** 2026-12-05
- **Phạm vi:** `fastgeo.js` (`v3.0.0`), `fastcalc.js` (`v2.0.0`), `fastgraph.js` (`v2.1.0`), `faststat.js` (`v1.0.0`), và bộ phân loại `JSAtlas/scripts/sync-js-libraries.mjs`
- **Tham chiếu:** `AGENTS.md` (Mục 3 — `Pure Functional + Thin Context Store`)

---

## 1. Tóm tắt Kết luận (Executive Summary)

Sau khi chuẩn hóa kiến trúc **Pure Functional + Thin Context Store**, cả 4 thư viện đã tách thành công phần lớn logic khỏi `Context`, nhưng khi rà soát **Mục 2 (Khởi tạo & Biến đổi Dữ liệu)** giữa **cú pháp thực tế** và **phân loại trong `JSAtlas`** (`2a`, `2b`, `2c`), vẫn tồn tại **4 nhóm bất cập nghiêm trọng**:

1. **Lệch nhịp giữa tên hàm mới (`create*`) và bộ regex phân loại cũ trong `JSAtlas/scripts/sync-js-libraries.mjs`:**
   - `fastgeo.js` có **42 hàm dựng hình đặc biệt (`2b`)** bị hút nhầm vào **`2a` (`data-create`)** vì prefix `create*` được match ở `6a` trong khi `6b` vẫn kiểm tra tên cũ không có `create` (`midpoint`, `circumcenter`, ...).
   - `pointReflection` (phép biến đổi `2c`) bị match nhầm vào **`2b`**; `realizeTriangle` bị rơi vào **`3b`**; `sweepGeo` (khảo sát tham số `3b`) bị rơi vào **`2c`**.
2. **Ranh giới giữa Nhóm `1` (`Context Store & Scope`) và Nhóm `2a / 2c / 3*` chưa sạch:**
   - Các phương thức quản lý kho & scope trên `ctx.*` bị xé lẻ sang **4 nơi khác nhau**: `ctx.get/has/list/set` ở `2a`; `ctx.delete/clear/clone/setup/scope/configure/derive` ở `2c`; `createContext/defaultContext/*Context` ở `1`; còn `ctx.analysisContext`, `ctx.getSettings`, `ctx.setMany`, `ctx.snapshot`, `ctx.getContextView`, `ctx.getKind`, `ctx.count`, `ctx.getDefaultMeta`, `ctx.getType` lại bị đẩy sang **`3a`/`3b` (`compute-*`)**!
3. **Thiếu chuẩn hóa đặt tên ở lớp Biến đổi (`2c`) và Khởi tạo phụ (`2a`/`2b`), đặc biệt trong `faststat.js` và `fastgraph.js`:**
   - `fastgraph.js` dùng `ctx.register` trong khi 3 gói còn lại dùng `ctx.set`.
   - `faststat.js` trộn 5 kiểu đặt tên khác nhau trong `2c` (`filterDataset`/`sortDataset`/`sliceDataset`/`cloneDataset` vs `center`/`discretize`/`standardize`/`rebin`/`scaleMinMax` vs `transformLinear`/`transformMap` vs `mapRows`/`mapCells` vs `initEmpty`/`DEFAULT_META`).
4. **Hằng số và hàm phụ trợ không phải biến đổi dữ liệu bị xếp vào `2c`:**
   - `DEFAULT_META` (hằng số metadata) nằm ở `2c`.

---

## 2. Đánh giá Chi tiết từng Thư viện

### 2.1. `fastgeo.js` (`v3.0.0`) — `2a`: 60, `2b`: 1, `2c`: 20

| Nhóm hiện tại | Số lượng | Thực trạng & Vấn đề | Đánh giá |
|---|---:|---|---|
| **`2a. data-create`** | 60 | Chứa 14 nguyên thủy (`createPoint`, `createVector`, `createLine`, `createPlane`, `createCircle`, `createSphere`, `createTriangle`, `createConic`, `createEllipse`, `createHyperbola`, `createParabola`, `createArc`, `createSector`), 4 Store (`ctx.get`, `ctx.has`, `ctx.list`, `ctx.set`) **và 42 hàm dựng hình đặc biệt** (`createMidpoint`, `createCircumcenter`, `createOrthocenter`, `createGergonnePoint`, `createNagelPoint`, `createSchifflerPoint`, `createMiquelPoint`, `createSimsonLine`, `createHarmonicPoint`, `createPolarLine`, `createPointBarycentric`, `createMixtilinearCircle`, `createTerquemCircle`, ...). | **Sai phân loại nặng:** `2a` bị phình lên 60 mục, làm `2b` gần như trống rỗng. Lý do: `sync-js-libraries.mjs` dòng 372 vẫn dùng regex tên cũ (`midpoint`, `circumcenter`, ...), không match `createMidpoint`, `createCircumcenter`..., nên toàn bộ rơi xuống regex `/^create/` ở dòng 393. |
| **`2b. data-special`** | 1 | Chỉ còn duy nhất **`pointReflection`**. | **Sai hoàn toàn:** `pointReflection` là phép biến hình đối xứng tâm (thuộc `2c` cùng `reflect`, `translate`, `rotate`), bị regex `pointReflect` ở dòng 372 bắt nhầm. |
| **`2c. data-transform`** | 20 | Gồm 8 phép biến hình (`transformGeo`, `translate`, `rotate`, `reflect`, `homothety`, `invert`, `glideReflect`, `spiral`), 11 method `ctx.*` (`beginScope`, `endScope`, `scope`, `setup`, `pushSetup`, `popSetup`, `withSetup`, `setSeed`, `clear`, `clone`, `delete`) và **`sweepGeo`**. | **Lẫn lộn:** `sweepGeo` là quét tham số (thuộc `3b` cùng `optimizeGeo`, `sampleLocus`). Ngược lại, `pointReflection` bị thiếu ở `2c`. |
| **Lạc sang `3a`/`3b`** | — | `realizeTriangle` (hiện thực hóa đối tượng tam giác trong kho → `2b` hoặc `2c`), `ctx.getContextView` (nội bộ/Store → `1` hoặc `internal`). | Cần đưa về đúng nhóm. |

---

### 2.2. `fastcalc.js` (`v2.0.0`) — `2a`: 16, `2b`: 0, `2c`: 6

| Nhóm hiện tại | Số lượng | Thực trạng & Vấn đề | Đánh giá |
|---|---:|---|---|
| **`2a. data-create`** | 16 | Gồm 12 hàm (`createFunction`, `createParametric`, `createPiecewise`, `createImplicit`, `createPolar`, `createConic`, `createSpline`, `createPolyline`, `createTransform`, `createComposite`, `createAccumulation`, `addBranch`) + 4 Store (`ctx.get`, `ctx.has`, `ctx.list`, `ctx.set`). | **Chưa tách `2a` và `2b`/`2c`:** 8 hàm đầu là khởi tạo nguyên thủy (`2a`); còn `createTransform` (`absX`/`absY`), `createComposite` (`f∘g`), `createAccumulation` (`∫f`), `addBranch` là dựng/biến đổi hàm dẫn xuất (nên xếp vào `2b` hoặc `2c`). |
| **`2b. data-special`** | 0 | Trống hoàn toàn. | Có thể dùng `2b` cho các đối tượng/hàm dẫn xuất chuyên biệt (`createTransform`, `createComposite`, `createAccumulation`, `createSpline`, `createConic`, `createImplicit`, `createParametric`, `createPolar`) để cân đối với `fastgeo` & `faststat`. |
| **`2c. data-transform`** | 6 | `setParams` + 5 method `ctx.*` (`clear`, `clone`, `configure`, `delete`, `derive`). | Tạm ổn về ngữ nghĩa, nhưng về mặt tên hàm, `setParams` là biến đổi tham số bất biến (`bindParams`/`withParams`/`setParams`), còn `ctx.*` nên gom về Nhóm `1` (`Store & Scope`). |
| **Lạc sang `3b`** | 4 | `ctx.analysisContext`, `ctx.getSettings`, `ctx.setMany`, `ctx.snapshot`. | **Sai phân loại:** Đây là method của `FastCalcContext` Store (nhóm `1` hoặc `internal`), không phải giải thuật `3b`. |

---

### 2.3. `fastgraph.js` (`v2.1.0`) — `2a`: 4, `2b`: 0, `2c`: 8

| Nhóm hiện tại | Số lượng | Thực trạng & Vấn đề | Đánh giá |
|---|---:|---|---|
| **`2a. data-create`** | 4 | `createGraph`, `ctx.get`, `ctx.has`, `ctx.list`. | **Thiếu đồng bộ tên:** `fastgraph.js` dùng `ctx.register` (bị xếp nhầm sang `2c`) thay vì `ctx.set` như 3 gói kia. |
| **`2b. data-special`** | 0 | Trống. | Chấp nhận được nếu không tách `fromPruferCode`/`graphFromPoints` sang `2b`; hoặc đưa 2 hàm dựng đồ thị đặc biệt (`fromPruferCode`, `graphFromPoints`) vào `2b`. |
| **`2c. data-transform`** | 8 | `transformGraph`, `encodePruferCode`, `fromPruferCode`, `graphFromPoints`, `ctx.register`, `ctx.clear`, `ctx.clone`, `ctx.delete`. | **Sai phân loại:** `ctx.register` là hàm ghi Store (`2a` hoặc `1`), không phải biến đổi (`2c`). `fromPruferCode` & `graphFromPoints` là khởi tạo đồ thị từ dữ liệu khác (`2a`/`2b`), không phải biến đổi đồ thị sẵn có (`transformGraph`, `encodePruferCode`). |
| **Lạc sang `3a`** | 1 | `ctx.getKind` | Là method đọc metadata của Store (`1` hoặc `2a`), không phải chỉ số toán học `3a`. |

---

### 2.4. `faststat.js` (`v1.0.0`) — `2a`: 41, `2b`: 10, `2c`: 46

| Nhóm hiện tại | Số lượng | Thực trạng & Vấn đề | Đánh giá |
|---|---:|---|---|
| **`2a. data-create`** | 41 | 37 hàm `create*` (`createDataset`, `createRaw*`, `createGrouped*`, `createFreq*`, `createBivariate*`, `createCategorical*`, `createSeries*`, `createMultiSeries`, `createContingency`, `createCumFreq`, `createRelFreq*`) + 4 Store (`ctx.get`, `ctx.has`, `ctx.list`, `ctx.set`). | Tốt, đồng bộ hoàn toàn tiền tố `create*`. |
| **`2b. data-special`** | 10 | 10 phân phối xác suất & biến ngẫu nhiên (`createBernoulli`, `createBinomial`, `createDiscreteUniform`, `createGeometricTruncated`, `createHypergeometric`, `createRV`, `createRVAutoLast`, `createRVCumDist`, `createRVLists`, `createRVTable`). | **Chuẩn xác nhất trong 4 gói.** |
| **`2c. data-transform`** | 46 | Gồm 4 nhóm con trộn lẫn: <br>1. Store/Scope: `ctx.clear`, `ctx.clone`, `ctx.delete`, `ctx.deleteMany`, `ctx.purgePrefix`, `ctx.rename`, `ctx.resetAll`, `ctx.setDefaultMeta`, `ctx.withScope` <br>2. Metadata & Hằng số: `DEFAULT_META`, `initEmpty`, `setMeta`, `getMeta`, `hasMeta`, `copyMeta`, `removeMeta` <br>3. Biến đổi tập dữ liệu: `filterDataset`, `sortDataset`, `sliceDataset`, `cloneDataset`, `mergeDatasets`, `concatSeries`, `appendItems`, `extractAxis`, `extractSeries`, `conditionalSlice` <br>4. Biến đổi số học/chuẩn hóa: `transformLinear`, `transformMap`, `center`, `standardize`, `scaleMinMax`, `normalizeWeights`, `discretize`, `rebin`, `groupRaw`, `groupQuantiles`, `expandToRaw`, `trimOutliers`, `trimPercent`, `mapRows`, `mapCells`, `mapBivariate`, `mapMultiSeries`, `zipBivariate`, `marginalize`, `convolveRV`. | **3 vấn đề lớn:** <br>1. `DEFAULT_META` là hằng số cấu hình (thuộc nhóm `1`), không phải hàm biến đổi (`2c`). <br>2. `initEmpty` vi phạm quy chuẩn `create*` (lẽ ra là `createEmptyDataset` thuộc `2a` hoặc bỏ nếu `createDataset([])` đã làm được). <br>3. Cú pháp `2c` không đồng nhất prefix: lúc dùng `transform*` (`transformLinear`, `transformMap`), lúc dùng `map*`, lúc dùng `filterDataset`, lúc dùng động từ trần (`center`, `discretize`, `rebin`, `standardize`). |
| **Lạc sang `3a`** | 3 | `ctx.count`, `ctx.getDefaultMeta`, `ctx.getType`. | Là method đọc của `FastStatContext` Store, không phải chỉ số thống kê `3a`. |

---

## 3. Tổng hợp Nguyên nhân Gốc rễ

1. **Quy tắc phân loại trong `sync-js-libraries.mjs` còn vết tích của API cũ:**
   - Regex ở `6b` (`data-special`) chưa được cập nhật tiền tố `create*` sau Giai đoạn 3 (`fastgeo.js` `v3.0.0`), dẫn đến toàn bộ 42 hàm `2b` của `fastgeo.js` rơi về `2a`.
   - Danh sách `ctx.*` trong `1` vs `2a` vs `2c` chưa có quy tắc thống nhất: mọi method trên `Context` (`ctx.*`) không được gom chung vào `1. Cấu hình, Phiên bản & Ngữ cảnh (Store & Scope)`, dẫn đến một số lọt sang `2a`, một số sang `2c`, và các method mới (`ctx.getContextView`, `ctx.analysisContext`, `ctx.snapshot`, `ctx.getSettings`, `ctx.setMany`, `ctx.getKind`, `ctx.count`, `ctx.getDefaultMeta`, `ctx.getType`) bị rơi vào `3a`/`3b`.
2. **Thiếu chuẩn hóa đặt tên phép biến đổi (`2c`) và khởi tạo phụ ở cấp thư viện:**
   - `fastgraph.js` dùng `ctx.register` thay vì `ctx.set` (hoặc thiếu alias `set`).
   - `faststat.js` giữ `initEmpty` và `DEFAULT_META` lộ ra top-level, cùng nhiều prefix rời rạc trong `2c`.

---

## 4. Đề xuất Phương án Xử lý Triệt để

### Phương án Đề xuất (Thực hiện theo 2 lớp: Classifier + Chuẩn hóa nhẹ API)

#### Lớp A — Sửa triệt để Bộ Phân loại `JSAtlas/scripts/sync-js-libraries.mjs` (Không phá vỡ API)
1. **Quy hoạch sạch toàn bộ `ctx.*` về Nhóm `1` (`config-context` — Ngữ cảnh, Store & Scope):**
   - Mọi method trên `FastGeoContext`, `FastCalcContext`, `FastGraphContext`, `FastStatContext` (bao gồm `ctx.set`/`register`, `ctx.get`, `ctx.has`, `ctx.list`, `ctx.delete`, `ctx.clear`, `ctx.clone`, `ctx.setup`, `ctx.scope`, `ctx.configure`, `ctx.derive`, `ctx.snapshot`, `ctx.getSettings`, `ctx.analysisContext`, `ctx.getContextView`, `ctx.getKind`, `ctx.count`, `ctx.getDefaultMeta`, `ctx.getType`, `ctx.setMany`) đều thuộc **Trụ cột 1 (Context Store & Scope)**.
   - Giữ **Trụ cột 2 (`2a`, `2b`, `2c`)** thuần túy 100% là các **pure functions** thao tác trên đối tượng/dữ liệu.
   - *(Riêng `ctx.reportDiagnostic` giữ ở `6. Lỗi & Chẩn đoán` hoặc `1`).*
2. **Cập nhật đúng Regex cho `2b` (`data-special`):**
   - `fastgeo`: cập nhật `6b` khớp các hàm `create*` dựng hình nâng cao (`createMidpoint`, `createPointReflect`, `createPerpendicularLine`, `createCircumcenter`, `createOrthocenter`, `createAngleBisector*`, `createIncenterAndContacts`, `createPointBarycentric`, `createPointTrilinear`, `createGergonnePoint`, `createNagelPoint`, `createSchifflerPoint`, `createOrthopole`, `create*Circle`, `createTerquem*`, `create*Line`, `create*Axis`, `create*Polar`, `create*Conjugate`, `createMiquelPoint`, `create*Center`, `createDivideSegment`, `createPolePoint`, `createHarmonic*`, `realizeTriangle`).
   - `fastcalc`: đưa `createTransform`, `createComposite`, `createAccumulation`, `addBranch`, `setParams` (hoặc giữ `setParams` ở `2c`) và các đường cong nâng cao (`createParametric`, `createPolar`, `createImplicit`, `createConic`, `createSpline`) vào `2b` (hoặc giữ `createParametric`.. ở `2a`, chỉ đưa dẫn xuất `createTransform`/`createComposite`/`createAccumulation`/`addBranch` vào `2b`).
   - `fastgraph`: đưa `fromPruferCode`, `graphFromPoints` vào `2b` (hoặc `2a`).
3. **Làm sạch `2c` (`data-transform`):**
   - Chuyển `pointReflection` từ `2b` về **`2c`**.
   - Chuyển `sweepGeo` từ `2c` về **`3b`** (`compute-algorithms`).
   - Chuyển `DEFAULT_META` từ `2c` về **`1`** (`config-context`).
   - Chuyển `realizeTriangle` từ `3b` về **`2b`** (hoặc `2c`).

#### Lớp B — Chuẩn hóa Đồng nhất Cú pháp ở các Gói (Nhẹ, giữ Backward-Compatible Alias)
1. **`fastgraph.js`:** Bổ sung `set(id, graph)` trên `FastGraphContext` (alias cho `register`) để cả 4 gói đều hỗ trợ `ctx.set(id, entity)` đồng nhất; giữ `register` làm alias tương thích.
2. **`faststat.js`:** Bổ sung `createEmptyDataset(opts?)` làm tên chuẩn `create*` (giữ `initEmpty` làm alias deprecated nếu cần để không gãy code cũ). Đồng thời chuẩn hóa nhóm `2c` trong tài liệu theo 3 họ chính: `transform*` (biến đổi toán học), `filter*`/`sort*`/`slice*`/`merge*`/`clone*` (biến đổi cấu trúc tập dữ liệu), `setMeta`/`getMeta`/`copyMeta`/`removeMeta` (biến đổi metadata).
3. **Đồng bộ `AGENTS.md` (Mục 3):** Ghi rõ quy ước phân loại trong `JSAtlas`: toàn bộ `ctx.*` thuộc Trụ cột 1 (Context Store & Scope); Trụ cột 2 (`2a`, `2b`, `2c`) chỉ chứa pure functions `create*`, `transform*`/`filter*`/`sort*`/`map*`.

---

## 5. Tác động Dự kiến nếu Áp dụng

- **`JSAtlas` Taxonomy:**
  - `fastgeo`: `2a` giảm từ 60 → ~13 nguyên thủy lõi; `2b` tăng từ 1 → ~43 dựng hình đặc biệt; `2c` còn đúng 9 phép biến hình pure (`transformGeo`, `translate`, `rotate`, `reflect`, `pointReflection`, `homothety`, `invert`, `glideReflect`, `spiral`).
  - `fastcalc`: `2a` ~8–11 khởi tạo lõi; `2b` có ~4 hàm dẫn xuất; `2c` sạch, chỉ chứa biến đổi thuần.
  - `fastgraph`: `2a` chứa `createGraph`, `2b` chứa `fromPruferCode`/`graphFromPoints`, `2c` chứa `transformGraph`, `encodePruferCode`.
  - `faststat`: `2a` chứa ~38 `create*` dữ liệu lõi, `2b` chứa 10 phân phối/RV, `2c` chứa thuần các hàm biến đổi dữ liệu & metadata (không còn `DEFAULT_META` hay `ctx.*`).
  - **Không còn bất kỳ method `ctx.*` nào bị lọt sang `3a`/`3b` (`compute-*`)!**
