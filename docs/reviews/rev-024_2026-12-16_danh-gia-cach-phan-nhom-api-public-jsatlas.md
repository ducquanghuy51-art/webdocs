# Đánh giá `rev-024`: Cách Phân nhóm Các Nhóm Lệnh Public trong `JSAtlas`

- **Mã tài liệu:** `rev-024`
- **Ngày đánh giá:** 2026-12-16
- **Trạng thái:** ✅ Hoàn tất đánh giá (Đề xuất tái cấu trúc phân nhóm theo hướng Thực dụng — Tách Tính toán / Đồ họa & Chia theo Đối tượng)
- **Tiền nhiệm (Trước đó):** [rev-023](rev-023_2026-12-16_danh-gia-cau-truc-va-hien-thi-jsatlas.md) · [plan-035](../plans/plan-035_2026-12-16_nang-cap-toan-dien-jsatlas-theo-guide-005-va-rev-023.md) · [guide-005](../guide/guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** *(Chờ chủ dự án duyệt hướng phân nhóm mới để lập `plan-036`)*
- **Phạm vi khảo sát:** `js-compute-packages/JSAtlas/scripts/sync-js-libraries.mjs` (`MAJOR_PILLARS`, `TAXONOMY_GROUPS`, `classifyApiSymbol`), `JSAtlas/scripts/capabilities/*.mjs`, và 12 tệp dữ liệu `JSAtlas/src/data/libraries/*.ts`.

---

## 1. Tóm tắt Kết luận

Hệ thống phân nhóm lệnh `public` hiện tại trong `JSAtlas` (`7 trụ cột / 17 tiểu nhóm cố định` trong [sync-js-libraries.mjs](../../js-compute-packages/JSAtlas/scripts/sync-js-libraries.mjs#L138-L505)) **được thiết kế theo hình thái tên hàm (ngữ pháp/tiền tố)** thay vì **ngữ nghĩa bài toán và đối tượng thao tác**. Điều này dẫn đến 4 vấn đề lớn về tính thực dụng:

1. **Quá cồng kềnh và mất cân đối:** 17 nhóm dàn trải giống hệt nhau cho cả 12 gói, trong đó các gói Lý/Hóa bị dồn ứ vào một "túi chứa chung" `3b. Giải thuật, Giải tích & Suy diễn Nâng cao`, còn nhiều nhóm như `2b`, `2c`, `3a` bị trống hoặc chỉ có 1–3 lệnh.
2. **Xé lẻ lệnh cùng đối tượng & gom nhầm lệnh khác bản chất:** Các hàm thao tác trên cùng một đối tượng (ví dụ: *Chu trình nhiệt*, *Tập khoảng*, *Đồ thị*) bị chia cắt qua 3–4 nhóm khác nhau chỉ vì khác tiền tố (`create*`, `compute*`, `is*`, `build*`, `format*`). Ngược lại, `isWcagAA` (màu sắc Theme) lại đứng chung nhóm `3c` với `isPointOnSegment` (Hình học phẳng) chỉ vì cùng bắt đầu bằng `is*`.
3. **Không phản ánh mục đích sử dụng của người dùng cuối:** Người dùng muốn tìm *"Giải phương trình"*, *"Dao động điều hòa"*, hay *"Chuẩn độ axit–bazơ"* không biết phải mở `2a`, `3a`, `3b` hay `5a`.
4. **Hạ tầng SDK lấn át nghiệp vụ:** 8/17 nhóm (`4a/4b/4c` Themes, `6` Errors, `7a/7b/7c` Types, `1` Config) là tầng kỹ thuật lặp lại ở mọi gói, chiếm hơn nửa Sidebar.

> **Khuyến nghị cốt lõi:** Chuyển sang mô hình phân nhóm **2 tầng thực dụng (Tính toán vs Đồ họa + Chia theo Đối tượng miền)**, tận dụng trực tiếp metadata chủ đề đã có trong `JSAtlas/scripts/capabilities/<pkg>.mjs` thay vì đoán bằng regex tiền tố.

---

## 2. Phân tích Thực trạng & Bằng chứng trên 12 Gói

### 2.1. Cơ chế phân loại hiện tại trong `sync-js-libraries.mjs`

Hàm `classifyApiSymbol(name, kind, subpath)` ([sync-js-libraries.mjs#L354-L505](../../js-compute-packages/JSAtlas/scripts/sync-js-libraries.mjs#L354-L505)) phân loại theo chuỗi regex tiền tố cố định:
- `create*`, `initEmpty*`, `parse*` → `2a. Khởi tạo Đối tượng & Dữ liệu`
- Danh sách cứng tên hàm hình học/xác suất (`createMidpoint`, `createRV`, `createTransform`...) → `2b. Dựng Hình Đặc biệt & Phân phối`
- `filter*`, `sort*`, `translate*`, `rotate*`... → `2c. Biến đổi, Lọc & Trạng thái`
- `computeDistance`, `evalExpr`, `statMean`... → `3a. Chỉ số, Thuộc tính & Khảo sát Cơ bản`
- **Tất cả hàm tính toán còn lại rơi vào `3b. Giải thuật, Giải tích & Suy diễn Nâng cao`**
- `is*`, `check*`, `assert*` → `3c. Kiểm tra Điều kiện & Vị từ`
- `4a/4b/4c` (Themes), `5a/5b/5c` (SceneIR/Render/Table-JSON), `6` (Errors), `7a/7b/7c` (TypeScript Types).

### 2.2. Các điểm bất hợp lý đo được thực tế

| Vấn đề | Bằng chứng thực tế trong dữ liệu `JSAtlas/src/data/libraries/*.ts` |
| :--- | :--- |
| **1. "Túi chứa chung" `3b` phình to, các nhóm `2b/2c/3a` rỗng hoặc vô nghĩa** | • **`fastcalc`**: `3b` chứa tới **102 lệnh** (từ `classifyNumber`, `simplifyRadical`, `solveEquation`, `computeDerivative` đến `compareFinancialPlans`), trong khi `3a` chỉ có 9 lệnh, `2b` có 4, `2c` có 3.<br>• **`fastthermodynamics`**, **`fastnuclearquantum`**, **`fastgeneralchemistry`**, **`fastinorganicchemistry`**, **`fastorganicchemistry`**, **`fastappliedchemistry`**: nhóm `3a` = **0 lệnh** (biến mất), `2b` = **0 lệnh** (hoặc 1 lệnh), `2c` = **0 lệnh**, toàn bộ 23–43 hàm nghiệp vụ bị dồn vào `3b`. |
| **2. Cùng đối tượng nhưng khác tiền tố → bị xé ra 3–4 nhóm** | • **Chu trình nhiệt (`fastthermodynamics`)**: `createCarnotCycle` ở `2a`, `computeEntropyChange` ở `3b`, `isCycleClosed` ở `3c`, `buildHeatEngineScene` ở `5a`, `formatCycleTable` ở `5c`.<br>• **Tập khoảng (`fastcalc`)**: `createIntervalSet` ở `2a`, `computeIntervalOp` ở `3b`.<br>• **Thống kê mô tả (`faststats`)**: `createRaw` ở `2a`, `statMean`/`statStdDev` ở `3a`, `statChiSquare`/`statBinAt` ở `3b`, `chartLayer` ở `5a`. |
| **3. Khác bản chất nhưng cùng tiền tố → bị nhốt chung nhóm** | • **`3c. Kiểm tra Điều kiện & Vị từ`**: gom chung `isWcagAA` (kiểm tra độ tương phản màu của `./themes`) với `isAdiabatic` (nhiệt động), `isPointOnSegment` (hình học), `checkFertilizerCompatibility` (phân bón) chỉ vì bắt đầu bằng `is*`/`check*`.<br>• **`fastelectromagnetics` (`2b`)**: có đúng 1 lệnh rơi vào `2b` do khớp tiền tố `createT*` của regex `fastgeo`.<br>• **`5c. Bảng biểu, Đề thi, Tuần tự hóa & Xuất dữ liệu`**: trộn lẫn `encodeJson`/`decodeJson` (I/O JSON) với `buildVariationModel` (bảng biến thiên giải tích) và `toCsv`/`toMarkdownTable`. |
| **4. Hạ tầng kỹ thuật lấn át người dùng** | Trên Sidebar chế độ `Public`, người dùng chỉ muốn dùng hàm tính và hàm vẽ nhưng phải cuộn qua **3 nhóm Theme (`4a, 4b, 4c`)**, **1 nhóm Lỗi (`6`)**, **1 nhóm Cấu hình (`1`)** — chiếm 5 nhóm cố định dù đa số người dùng chỉ cần `create*` + `compute*` + `renderSvg`. |

---

## 3. Sáu Phát hiện Kiến trúc Sâu (Những Điểm Kém Khoa học Ít Kỹ sư Để ý)

Ngoài các bất cập bề mặt về UX và tên nhóm, kiểm toán sâu mã nguồn [sync-js-libraries.mjs](../../js-compute-packages/JSAtlas/scripts/sync-js-libraries.mjs) và [Sidebar.tsx](../../js-compute-packages/JSAtlas/src/components/sidebar/Sidebar.tsx) cho thấy **6 lỗi thiết kế hệ thống** nghiêm trọng hơn nhiều:

### 3.1. Nghịch lý "Biết Kiểu Trả về nhưng Vẫn Đoán Mò bằng Tên Hàm"
- Trong [sync-js-libraries.mjs#L836-L859](../../js-compute-packages/JSAtlas/scripts/sync-js-libraries.mjs#L836-L859), hàm `classifyApiSymbol()` chạy **trước** `inferOutputContract()`.
- Dù `sync-js-libraries.mjs` đã phân giải được AST `.d.ts` để biết chính xác đầu ra (`SceneIR`, `DataTable`, `ThemeSpec`, `boolean`, `MathResult`...), bộ phân nhóm lại **không hề dùng thông tin kiểu trả về (type-level truth)** mà đi đoán mò bằng regex tiền tố tên hàm. Đây là thiết kế phản khoa học: *bỏ qua dữ liệu cấu trúc chính xác để dùng heuristic chuỗi dễ gãy*.

### 3.2. Lỗi "First-Subpath-Wins" & Mất Ngữ cảnh Export do Thứ tự Sort + Dedup
- Tại [sync-js-libraries.mjs#L786-L833](../../js-compute-packages/JSAtlas/scripts/sync-js-libraries.mjs#L786-L833), script sắp xếp `subpathEntries` (đẩy `./themes` và `./errors` lên trước `.`, trừ trường hợp `sameTypes`), rồi dùng `if (seenSymbols.has(sym.name)) continue;`.
- **Hậu quả ngầm:** Một API được re-export ở cả root (`fastcalc`) lẫn subpath (`fastcalc/themes`, `fastcalc/svg`) sẽ bị ghi nhận **duy nhất** vào subpath nào chạy trước, làm mất thông tin rằng người dùng có thể import trực tiếp từ gói gốc (hoặc ngược lại). Nguy hiểm hơn, thứ tự sort subpath **âm thầm quyết định kết quả phân nhóm** vì `classifyApiSymbol` kiểm tra `subpath.endsWith('/themes')`, `/svg`, `/errors`.

### 3.3. Bẫy "Regex Shadowing" Phụ thuộc Thứ tự (Order-Dependent Classification Bugs)
`classifyApiSymbol()` ([sync-js-libraries.mjs#L354-L505](../../js-compute-packages/JSAtlas/scripts/sync-js-libraries.mjs#L354-L505)) là một chuỗi `if` tuần tự dài 150 dòng, tạo ra các xung đột âm thầm mà không có cảnh báo:
- **Bẫy `/error/i` nuốt nhầm hàm khoa học:** Dòng 380 kiểm tra `/error/i.test(name)` **trước** nhóm tính toán và `types` — bất kỳ hàm tính sai số nào trong Vật lý/Giải tích (ví dụ `computeRelativeError`, `standardError`, `errorFunction`) hoặc kiểu `ErrorMetrics` đều bị hút vào `6. Lỗi`.
- **Bẫy `createTransform*` không neo `$`:** Dòng 466 dùng `^(...|createTransform|...)` thiếu neo kết thúc, khiến hàm của Lý/Hóa vô tình khớp tiền tố bị hút sang nhóm `2b. Dựng Hình Đặc biệt & Phân phối` của Hình học/Thống kê (như đã quan sát ở `fastelectromagnetics`).
- **Dead-code & lệ thuộc thứ tự `5a`/`5b`/`5c`:** `mixColor`, `parseCssColor` xuất hiện ở cả `4c` (dòng 334) lẫn `5a` (dòng 420); còn `renderDegreeTable`, `renderMatrix` phải đứng ở `5c` (dòng 404) *trước* `5b` (`render*`, dòng 443) — chỉ cần đảo thứ tự 2 khối `if` là toàn bộ bảng biểu nhảy sang nhóm SVG/Canvas.

### 3.4. Vi phạm Luật Hick–Hyman, Ngưỡng Miller ($7 \pm 2$) & Phá hủy Tính Cục bộ Ngữ nghĩa (Semantic Locality)
- **Độ phân giải nhóm cực kỳ mất cân bằng (Entropy cao):** Trong khi lý thuyết nhận thức (Miller's Law) khuyến nghị mỗi tầng chỉ nên có $7 \pm 2$ mục/nhóm để bộ nhớ làm việc xử lý nhanh, thì nhóm `3b` ở `fastcalc` chứa **102 lệnh** xếp phẳng theo `A–Z`.
- **Xếp `A–Z` phá vỡ luồng tư duy:** Theo Luật Hick–Hyman ($T = b \log_2(n+1)$), tìm một hàm trong danh sách phẳng 102 mục `A–Z` đòi hỏi quét tuyến tính $O(N)$, vì các hàm cùng bài toán bị tách rời theo chữ cái đầu (`computeDerivative` ở `C`, `deriveDerivative` ở `D`, `solveEquation` ở `S`). Chia theo **Đối tượng miền** (mỗi nhóm 5–12 lệnh) đưa độ phức tạp tìm kiếm về $O(\log N)$ và giữ nguyên tính cục bộ ngữ nghĩa.

### 3.5. Lọt `type` vào Chế độ `Public` & Bộ lọc `Compute` bị Hardcode theo `groupId`
- Trong [Sidebar.tsx#L81-L91](../../js-compute-packages/JSAtlas/src/components/sidebar/Sidebar.tsx#L81-L91), chế độ `Public` ẩn toàn bộ trụ cột `-types` (`7a/7b/7c`). Tuy nhiên, một số `type`/`interface` lại được gán vào `4a` (`ThemeId`, `ThemeSpec`), `6` (`ErrorCode`, `ErrorDetails`), hoặc `5a/5b` — dẫn đến **rò rỉ hợp đồng TypeScript tĩnh vào chế độ `Public`** nếu `kind` không phải `'type'` do regex `TYPE_NAME_RX` hoặc `kindMap` sót.
- Trong [Sidebar.tsx#L52](../../js-compute-packages/JSAtlas/src/components/sidebar/Sidebar.tsx#L52), bộ lọc `Compute` (`matchesOutputFilter(item, 'compute')`) **hardcode** theo hậu tố `groupId` (`compute-metrics`, `compute-algorithms`, `compute-predicates`) thay vì dựa vào `outputContract.kind`. Nếu đổi tên nhóm sang mô hình theo đối tượng, bộ lọc `Compute` sẽ gãy ngay lập tức; và hiện tại các hàm `create*` hay `BigRatMath` không nằm trong 3 hậu tố đó đều bị loại khỏi bộ lọc `Compute`.

### 3.6. Đánh đồng "API Điểm vào Cấp cao" với "Hàm Tiện ích Cấp thấp"
- Trong cùng một nhóm (nhất là `3b` và `5a`), các **API điểm vào giải bài toán** (`solveEquation`, `computeDerivative`, `dijkstra`) đứng ngang hàng `A–Z` với các **hàm cấp thấp / building-block** (`compileExpression`, `niceTicks`, `toViewportPoint`, `escapeXml`). Người dùng mới không biết hàm nào là điểm bắt đầu chính, gây hiện tượng *Paradox of Choice* (quá tải lựa chọn).

---

## 4. Đánh giá Các Hướng Cải tiến do Chủ dự án Đề xuất

| Hướng gợi ý | Đánh giá chi tiết | Mức độ phù hợp |
| :--- | :--- | :---: |
| **1. "Không mang tính thực dụng: cần cách tiếp cận đơn giản, dễ dàng hơn"** | **Hoàn toàn chính xác.** Hệ 7 trụ cột / 17 tiểu nhóm mang tư duy phân loại học thuật (taxonomy theo kiểu từ loại: tạo/biến đổi/chỉ số/giải thuật/vị từ), không phù hợp với người tìm công cụ giải bài toán. Cần giảm mạnh số nhóm hạ tầng lặp lại và đặt tên nhóm bằng ngôn ngữ bài toán. | ⭐⭐⭐⭐⭐ |
| **2. "Có các lệnh không cùng tiền tố nhưng lại cùng nhóm"** | **Hoàn toàn chính xác.** Ví dụ: `solveEquation`, `computeIntervalOp`, `createIntervalSet` hoặc `createCarnotCycle`, `computeEntropyChange`, `isCycleClosed`, `formatCycleTable` thuộc cùng một mạch nghiệp vụ dù tiền tố khác nhau (`create*`, `compute*`, `solve*`, `is*`, `format*`). Phân loại theo tiền tố là nguyên nhân gốc gây xé lẻ. | ⭐⭐⭐⭐⭐ |
| **3. "Phải chăng nên phân loại theo đối tượng?"** | **Rất phù hợp cho các lệnh nghiệp vụ**, vì người dùng luôn tư duy theo đối tượng/chủ đề: *"Tam giác"*, *"Phương trình"*, *"Mạch điện AC"*, *"Khí lý tưởng"*, *"Este–Lipit"*. Tuy nhiên, nếu gộp cả `build*Scene` và `renderSvg` vào chung nhóm đối tượng thì dev tích hợp UI/đồ họa lại khó tách phần **Tính toán (`Compute`)** khỏi phần **Vẽ hình (`Graphics`)**. | ⭐⭐⭐⭐ |
| **4. "Nên phân nhóm Tính toán và Đồ họa riêng rồi chia nhỏ lại theo đối tượng"** | **Đây là phương án tối ưu nhất.** Giải quyết được cả 2 góc nhìn:<br>• **Tách rõ 2 lớp lớn (Tính toán vs Đồ họa):** giúp người dùng và các studio tiêu thụ (`slidekit`, `remotion`, `mdx-book`) thấy ngay hàm nào trả về **dữ liệu tính toán** và hàm nào tạo **SceneIR / SVG / Canvas**.<br>• **Bên trong mỗi lớp, chia nhỏ theo Đối tượng / Chủ đề miền:** không còn túi chứa chung `3b` 100 lệnh, không bị xé lẻ vì khác tiền tố. | ⭐⭐⭐⭐⭐ (Khuyến nghị) |

---

## 5. Kiến trúc Phân nhóm Đề xuất (Thực dụng — 3 Khối Chính)

Thay cho 7 trụ cột / 17 tiểu nhóm cứng nhắc hiện nay, đề xuất cấu trúc **3 Khối (Tầng 1) → Nhóm theo Đối tượng (Tầng 2)**:

### Khối 1: Tính toán & Mô hình (`Compute` — chia theo Đối tượng / Chủ đề của từng gói)
Mỗi nhóm đại diện cho một **đối tượng hoặc chủ đề bài toán cụ thể**, gom **tất cả** `create*`, `compute*`, `solve*`, `analyze*`, `simulate*`, `is*`/`check*` (vị từ chuyên môn) của đối tượng đó — **không phân biệt tiền tố**:

- **Ví dụ `fastcalc` (thay cho 102 lệnh dồn ở `3b`):**
  1. *Số học, Căn thức & Phân số* (`BigRatMath`, `classifyNumber`, `isInNumberSet`, `simplifyRadical`...)
  2. *Tập hợp, Phương trình & Bất phương trình* (`createIntervalSet`, `computeIntervalOp`, `solveEquation`, `solveInequality`...)
  3. *Hàm số & Khảo sát Đồ thị* (`createFunction`, `createPiecewise`, `computeDomain`, `computeLimit`, `computeSummary`...)
  4. *Đạo hàm, Tích phân, Chuỗi & ODE* (`computeDerivative`, `deriveDerivative`, `computeIntegral`, `computeTaylor`, `solveOde`...)
  5. *Dãy số & Toán Tài chính* (`checkProgression`, `computeAnnuity`, `compareFinancialPlans`...)
- **Ví dụ `fastthermodynamics` (thay cho 32 lệnh dồn ở `3b`):**
  1. *Chất khí & Khí lý tưởng* (`createGasState`, `createGasSample`, `solveIdealGas`, `celsiusToKelvin`, `computeInternalEnergy`...)
  2. *Chu trình & Nguyên lý Nhiệt động* (`createCarnotCycle`, `createOttoCycle`, `createDieselCycle`, `isAdiabatic`, `isIsothermal`, `isCycleClosed`, `computeEntropyChange`...)
  3. *Chuyển thể & Truyền nhiệt* (`createPhaseMaterial`, `computeBoilingPoint`, `computeHeatConduction`, `computeHumidity`...)
- **Ví dụ `fastgeo`:**
  1. *Điểm, Đường thẳng & Tam giác* (gom `createPoint`, `createLine`, `createMedian`, `computeArea`, `isPointOnSegment`...)
  2. *Đường tròn, Cung & Cô-nic* (`createCircle`, `createConic`, `intersectLineCircle`, `computeTangentLines`...)
  3. *Hình học Không gian 3D* (`createPlane`, `createSphere`, `computeTetrahedronVolume`, `intersectLinePlane`...)
  4. *Phép biến hình & Tọa độ* (`translate`, `rotate`, `reflect`, `homothety`, `fromBarycentric`, `toBarycentric`...)

### Khối 2: Đồ họa, Bảng biểu & Xuất dữ liệu (`Graphics & Output`)
Tách riêng phần trực quan hóa và đầu ra để dễ tìm và tích hợp:
1. **Dựng hình theo Đối tượng (`Scene Builders & Layers`):** gom toàn bộ `build*Scene`, `*Layer` (ví dụ `buildPistonScene`, `buildHeatEngineScene`, `buildPhaseDiagramScene`; hoặc `axesLayer`, `chartLayer`, `curveLayer`). Nếu một gói có nhiều hàm `build*Scene`, có thể chia tiếp theo nhóm đối tượng hình vẽ tương ứng.
2. **Engine Render (`SVG & Canvas Drivers`):** `createSceneBuilder`, `buildScene`, `fitViewport`, `niceTicks`, `hitTestScene`, `renderSvg`, `SvgDriver`, `renderCanvas`, `CanvasDriver`.
3. **Bảng biểu & Xuất dữ liệu (`Tables & Serialization`):** gom các hàm bảng nghiệp vụ (`createDataTable`, `formatCycleTable`, `buildVariationModel`, `toCsv`, `toMarkdownTable`) và `encodeJson`/`decodeJson`. *(Lưu ý: `toCsv`/`encodeJson` nếu mang tính hạ tầng có thể xếp cuối nhóm hoặc sang Khối 3).*

### Khối 3: Hạ tầng SDK & Hợp đồng Kiểu (`SDK & Types` — gọn nhẹ, thu gọn mặc định ở `Public`)
Gom 8 nhóm kỹ thuật cũ thành **tối đa 3–4 nhóm gọn**:
1. **Ngữ cảnh & Cấu hình:** `VERSION`, `configureGlobal`, `createContext`, `defaultContext`, `Fast*Context`.
2. **Theme & Màu sắc WCAG:** gom toàn bộ `4a + 4b + 4c` (kể cả `isWcagAA`, `isThemeId`) vào **1 nhóm duy nhất** thay vì tách 3 nhóm rời rạc.
3. **Lỗi & Chẩn đoán:** `Fast*Error`, `*_ERROR_CODES`, `isFast*Error`.
4. **Hợp đồng TypeScript (`Types`):** giữ ở chế độ Dev hoặc thu gọn cuối Sidebar (gom 1–2 nhóm: *Input/Options* & *Models/Results/SceneIR*).

---

## 6. Tính Khả thi Kỹ thuật (Không cần viết lại từ đầu)

Điểm thuận lợi lớn nhất hiện nay là **`JSAtlas` đã có sẵn bản đồ chủ đề theo đối tượng cho cả 12 gói** trong `JSAtlas/scripts/capabilities/<pkg>.mjs`!

- Mỗi tệp `capabilities/<pkg>.mjs` đã định nghĩa mảng `supported[]` (`JsCapabilityTopic`: `id`, `title`, `summary`, `apiIds[]`), ví dụ:
  - `fastcalc.mjs` đã chia sẵn các topic theo đối tượng giải tích;
  - `fastthermodynamics.mjs` đã chia sẵn theo *Khí lý tưởng*, *Chu trình nhiệt*, *Chuyển thể*;
  - `fastorganicchemistry.mjs` đã chia sẵn theo *Hiđrocacbon*, *Ancol–Phenol*, *Axit–Este*, *Amin–Peptit*...
- Khi nâng cấp `sync-js-libraries.mjs`, chỉ cần:
  1. Ưu tiên ánh xạ các hàm **Compute** vào đúng `topic` từ `capabilities/<pkg>.mjs` (theo `apiIds` hoặc từ khóa chủ đề của gói đó) → tự động giải quyết 80% bài toán *"cùng đối tượng dù khác tiền tố"*.
  2. Tách riêng các hàm **Graphics** (`build*Scene`, `*Layer`, `renderSvg`, `renderCanvas`, `createSceneBuilder`, `fitViewport`...) vào Khối 2.
  3. Gom gọn `Config`, `Themes` (gồm cả `isWcagAA`, `isThemeId`), `Errors`, `Types` vào Khối 3.

---

## 7. Kết luận & Bước Tiếp theo Đề xuất

- Cách phân nhóm hiện tại theo **tiền tố + 17 tiểu nhóm cố định** không còn phù hợp với quy mô 12 gói (hơn 1.100 API public) và gây khó khăn cho cả người dùng cuối lẫn dev tích hợp.
- Nếu chủ dự án đồng ý với **Kiến trúc 3 Khối (`Compute theo Đối tượng` / `Graphics & Output` / `SDK & Types`)**, bước tiếp theo sẽ lập **`plan-036`** để:
  1. Chuẩn hóa ánh xạ `apiIds` trong `capabilities/<pkg>.mjs` phủ đủ các hàm nghiệp vụ của 12 gói;
  2. Nâng cấp `sync-js-libraries.mjs` phân nhóm theo 3 Khối mới;
  3. Cập nhật `Sidebar.tsx` và `LibraryOverview.tsx` hiển thị phân nhóm mới trực quan, gọn nhẹ hơn.
