# Tái đánh giá `rev-025`: Thực trạng Phân nhóm 12 Thư viện `js-compute-packages` theo `guide-006`

- **Mã tài liệu:** `rev-025`
- **Ngày đánh giá:** 2026-12-16
- **Trạng thái:** ✅ Hoàn tất kiểm toán (Đạt mục tiêu cốt lõi 3 Khối & 0 rò rỉ `type`; chỉ ra 2 tồn đọng nhỏ để tinh chỉnh tối ưu ngưỡng Miller)
- **Tiền nhiệm (Trước đó):** [rev-024](rev-024_2026-12-16_danh-gia-cach-phan-nhom-api-public-jsatlas.md) · [guide-006](../guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md) · [plan-036](../plans/plan-036_2026-12-16_tai-cau-truc-phan-nhom-api-public-jsatlas-phuong-an-c.md)
- **Kế nhiệm (Tiếp theo):** *(Đề xuất tinh chỉnh nhẹ `MODULE_TOPIC_LABELS` + nhóm `Hằng số & Đổi đơn vị` nếu chủ dự án muốn đưa số nhóm > 15 về 0)*
- **Phạm vi kiểm toán:** Toàn bộ 12 tệp dữ liệu đã đồng bộ tại `JSAtlas/src/data/libraries/*.ts` (`2.369` API public), [sync-js-libraries.mjs](../../js-compute-packages/JSAtlas/scripts/sync-js-libraries.mjs), và kết quả hiển thị trên `JSAtlas`.

---

## 1. Tóm tắt Kết luận

So với thực trạng trước `plan-036` (17 tiểu nhóm theo tiền tố, túi `3b` chứa tới **102 lệnh** ở `fastcalc`, nhiều nhóm `2b/2c/3a` rỗng ở Lý/Hóa — xem [rev-024](rev-024_2026-12-16_danh-gia-cach-phan-nhom-api-public-jsatlas.md)), kiến trúc **Phương án C (3 Khối · Pipeline 4 Tầng)** trong [guide-006](../guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md) đã tạo ra bước nhảy vọt rõ rệt:

- **12/12 gói** đã tách rạch ròi **Khối 1 (`Compute` theo đối tượng)**, **Khối 2 (`Graphics & Output`)** và **Khối 3 (`SDK & Types`)**.
- **0/12 gói** còn hiện tượng rò rỉ `type` vào Khối 1 hoặc Khối 2 (`typeLeak = 0` trên toàn bộ 2.369 API public).
- **100% (`2.369/2.369`)** API public có đủ nhận diện 3 thành phần `semanticIdentity` (`<Gói> · <Mục-đích> · <Đối-tượng>`).
- **58 API đa-export** ở nhóm Toán (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`) đã bảo toàn đủ `exportSubpaths[]` (chấm dứt lỗi *First-Subpath-Wins*).
- Tuy nhiên, kiểm toán định lượng vẫn phát hiện **2 điểm tồn đọng cần tinh chỉnh** để đạt chuẩn lý tưởng Miller ($7 \pm 2$): còn **115 hàm** rơi vào nhóm fallback `Tính toán & Tiện ích Khác` (`compute-general`) và **14 nhóm Compute** trên 9/12 gói vẫn có kích thước **> 15 lệnh**.

---

## 2. Bảng Số liệu Thực tế trên 12 Thư viện (Sau `plan-036`)

| Thư viện | Compute (nhóm) | Graphics | SDK (gồm Types) | Fallback `compute-general` | Nhóm vượt ngưỡng Miller (`> 15` lệnh) | Rò rỉ `type` | Đa subpath |
| :--- | :---: | :---: | :---: | :---: | :--- | :---: | :---: |
| `fastgeo` | 115 (9) | 23 | 143 | **0** | `Điểm, Đường thẳng` (35), `Đường tròn & Cô-nic` (22), `Đa giác & Đo đạc` (20) | 0 | 10 |
| `fastcalc` | 131 (7) | 22 | 246 | **36** | `Dãy số, Chuỗi, Số phức & Tài chính` (37), `Tính toán Khác` (36), `Hàm số & Lượng giác` (22), `Số học & Đại số` (16) | 0 | 17 |
| `fastgraph` | 51 (7) | 17 | 148 | **0** | `Khởi tạo & Thuộc tính Đồ thị` (28) | 0 | 12 |
| `faststats` | 67 (6) | 19 | 68 | **0** | `Thống kê Mô tả (Vị trí & Phân tán)` (37) | 0 | 19 |
| `fastmechanicdynamics` | 11 (4) | 25 | 121 | **6** | *(0 nhóm > 15)* | 0 | 0 |
| `fastthermodynamics` | 42 (4) | 26 | 114 | **8** | `Nguyên lý & Chu trình Nhiệt động` (16) | 0 | 0 |
| `fastelectromagnetics` | 52 (6) | 24 | 123 | **16** | `Tính toán & Tiện ích Khác` (16) | 0 | 0 |
| `fastnuclearquantum` | 41 (4) | 25 | 123 | **11** | *(0 nhóm > 15)* | 0 | 0 |
| `fastgeneralchemistry` | 35 (6) | 26 | 104 | **16** | `Tính toán & Tiện ích Khác` (16) | 0 | 0 |
| `fastinorganicchemistry` | 48 (4) | 24 | 82 | **8** | `Đại cương Kim loại & Nhóm IA/IIA` (16) | 0 | 0 |
| `fastorganicchemistry` | 41 (4) | 23 | 131 | **6** | `Đại cương Hữu cơ & Hiđrocacbon` (21) | 0 | 0 |
| `fastappliedchemistry` | 28 (4) | 23 | 121 | **4** | *(0 nhóm > 15)* | 0 | 0 |

---

## 3. Đánh giá Chi tiết Mức độ Tuân thủ `guide-006`

### 3.1. Các Tiêu chí Đã Đạt Xuất sắc
1. **Tách bạch `Tính toán` vs `Đồ họa` vs `Hạ tầng SDK` (12/12 gói):**
   - Khối 2 (`Graphics & Output`) ổn định ở mức `17–26` lệnh mỗi gói, chia gọn thành `Scenes & Layers`, `Engine Render (SVG, Canvas & Viewport)`, và `Bảng biểu, Đề thi & Tuần tự hóa`.
   - Khối 3 (`SDK & Types`) gom gọn `4a+4b+4c+isWcagAA+isThemeId` thành 1 nhóm `Theme & Màu sắc WCAG` duy nhất; toàn bộ `type` được cách ly sạch khỏi chế độ `Public`.
2. **Gom được các lệnh khác tiền tố về cùng đối tượng (12/12 gói):**
   - Ví dụ ở `fastthermodynamics`: `createGasState`, `solveIdealGas`, `solveBoyle`, `computeKineticTheory` đã nằm chung `Chất khí & Khí lý tưởng`; `createCarnotCycle`, `solveCarnotCycle`, `computeEntropyChange`, `isAdiabatic`, `isCycleClosed` đã về chung `Nguyên lý & Chu trình Nhiệt động`.
   - Ví dụ ở `fastappliedchemistry`: toàn bộ 4 nhóm (`An toàn Cháy nổ & Dầu mỏ` 7, `Cơ chế, Phức chất VB/CFT & Hóa tin` 12, `Phân bón & Nông hóa` 5, `Khác` 4) đều nằm gọn dưới ngưỡng 15 lệnh.
3. **Nhận diện 3 thành phần & Độ ưu tiên `CORE`:**
   - `2.369/2.369` API có `semanticIdentity` (`[calc] solve · Equation`, `[thermo] solve · IdealGas`...); `Naming Linter` ghi nhận `0` tên hàm quá ngắn (`<= 2` ký tự) ở khối Compute.

### 3.2. Hai Tồn đọng Còn lại Cần Tinh chỉnh

1. **Nhóm fallback `Tính toán & Tiện ích Khác` (`compute-general`) còn 115 hàm trên 9/12 gói:**
   - **Nhóm Hằng số & Quy đổi Đơn vị (`core/constants.ts`):** Các biểu tượng như `PHYSICS_CONSTANTS`, `CHEMISTRY_CONSTANTS`, `ORGANIC_CONSTANTS`, `ACID_BASE_CONSTANTS`, `BOND_ENERGIES`, `convertUnit`, `convertEnergy`, `convertPressure`, `celsiusToKelvin` đang nằm ở `core/constants.ts` nên chưa khớp Tầng 2 (`compute/*`) và rơi vào `compute-general`.
   - **Một số `create*` từ `core/factories.ts` chưa nối được ở Tầng 3:** Ví dụ ở `fastelectromagnetics` (`createAcGenerator`, `createCapacitor`, `createChargedParticle`, `createCoilLoop`, `createCurrentWire`, `createElectricDipole`) và `fastappliedchemistry` (`createCrudeOilFeed`, `createMoleculeGraph`, `createTitrationExperiment`), do các hàm `solve*` tương ứng nhận vào `Options` object hoặc mảng thay vì nhận trực tiếp `AcGenerator`/`Capacitor` làm tham số đầu tiên.
   - **`fastcalc` còn 36 hàm ở `compute-general`** (như `computeArcLength`, `computeArea`, `computeAsymptotes`, `computeCentroid`, `computeConcavity`, `computeCurveIntersections`) do được re-export gián tiếp qua cấu trúc barrel sâu hơn trong `src/compute/` hoặc chưa có entry trong `MODULE_TOPIC_LABELS`.

2. **Còn 14 nhóm Compute vượt ngưỡng Miller (`> 15` lệnh):**
   - **Do gộp nhiều module nguồn vào 1 nhãn trong `MODULE_TOPIC_LABELS`:** Ở `fastcalc`, 6 module (`sequences`, `series`, `finance`, `probability`, `complex`, `theorems-poly`) bị gộp chung thành 1 nhóm **37 lệnh**; tương tự `Hàm số, Lượng giác & Khảo sát` gộp 4 module thành **22 lệnh**; ở `fastorganicchemistry`, `general + hydrocarbons + predicates` gộp thành **21 lệnh**. Chỉ cần tách lại các module này (ví dụ tách `Tài chính & Xác suất` khỏi `Dãy số & Chuỗi`, tách `Lượng giác` khỏi `Hàm số`) là giảm xuống `6–13` lệnh/nhóm ngay lập tức.
   - **Do bộ từ khóa fallback Toán (`fastgeo`, `fastgraph`, `faststats`) còn gom rộng:** `Thống kê Mô tả` (`37`), `Điểm, Đường thẳng & Giao điểm` (`35`), `Khởi tạo & Thuộc tính Đồ thị` (`28`) cần tách thêm 1–2 tiểu chủ đề rõ ràng hơn (ví dụ ở `faststats` tách *Kiểm tra & Đọc/Truy xuất chỉ số* ra khỏi *Thống kê Mô tả*).

---

## 4. Khuyến nghị Tinh chỉnh Nhẹ (Đạt 100% Chuẩn `guide-006`)

Nếu muốn đưa số nhóm `> 15` lệnh về **0** và giảm `compute-general` về **~0**, chỉ cần một đợt tinh chỉnh nhỏ (1 bước trong `sync-js-libraries.mjs`, không cần sửa UI):
1. Đưa các file `core/constants.ts` vào nhóm `Hằng số & Quy đổi Đơn vị` (hoặc `sdk-config`).
2. Cho `buildEntityClusterIndex` đối chiếu thêm **tên đối tượng** (ví dụ `createAcGenerator` ↔ `Ac` / `Generator` → `em-ac`, `createCapacitor` → `em-electrostatics`, `createCoilLoop` → `em-magnetism`).
3. Tách các nhóm đang gộp quá nhiều module trong `MODULE_TOPIC_LABELS` (`fastcalc` tách `Lượng giác`, `Tài chính & Xác suất`, `Số phức`; `fastorganicchemistry` tách `Đại cương Hữu cơ` khỏi `Hiđrocacbon`; `faststats` & `fastgeo` tách thêm theo ngữ nghĩa tên hàm).
