# Tài liệu Thiết kế `guide-006`: Các Phương án Phân nhóm API Public trong `JSAtlas`

- **Mã tài liệu:** `guide-006`
- **Ngày lập:** 2026-12-16
- **Trạng thái:** ✅ Đã chốt & Triển khai **Phương án C** (Kiến trúc 4 Tầng Zero-Maintenance + nhận diện `<Gói>·<Mục-đích>·<Đối-tượng>`) theo [plan-036](../plans/plan-036_2026-12-16_tai-cau-truc-phan-nhom-api-public-jsatlas-phuong-an-c.md)
- **Tham chiếu liên quan:** [rev-024](../reviews/rev-024_2026-12-16_danh-gia-cach-phan-nhom-api-public-jsatlas.md) · [guide-005](guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md) · [plan-036](../plans/plan-036_2026-12-16_tai-cau-truc-phan-nhom-api-public-jsatlas-phuong-an-c.md)

---

## 1. Mục tiêu của Tài liệu

Tài liệu này tổng hợp **4 phương án phân nhóm API `public`** trên Sidebar & trang tổng quan của `JSAtlas` để thay thế hệ **7 trụ cột / 17 tiểu nhóm theo tiền tố** hiện tại (đã chỉ ra các nhược điểm trong [rev-024](../reviews/rev-024_2026-12-16_danh-gia-cach-phan-nhom-api-public-jsatlas.md)).

Mỗi phương án đều đi kèm **cây minh họa thực tế** trên `fastcalc` (Toán, >130 hàm public) và `fastthermodynamics` (Vật lý, ~65 hàm public) để dễ hình dung trước khi quyết định triển khai.

---

## 2. Bảng So sánh Tổng quan 4 Phương án

| Tiêu chí đánh giá | PA A: Hành động Tối giản (6 nhóm) | PA B: Thuần theo Đối tượng | PA C: Tách `Tính toán` / `Đồ họa` + Chia theo `Đối tượng` *(Khuyến nghị)* | PA D: Theo Cấp độ (Entry-point vs Helpers) |
| :--- | :---: | :---: | :---: | :---: |
| **Tính thực dụng với người dùng cuối** | Trung bình | Rất cao | **Rất cao** | Cao (cho người mới) |
| **Gom được lệnh khác tiền tố cùng đối tượng** | Không (`create*` vẫn tách khỏi `solve*`) | **Có** | **Có** | Một phần |
| **Tách riêng được Tính toán vs Đồ họa cho dev tích hợp** | Có | Không (trộn lẫn) | **Có (rất rõ ràng)** | Có |
| **Độ cân bằng nhóm (Luật Miller $7 \pm 2$)** | Thấp (nhóm Tính toán vẫn 100+ hàm) | Cao (5–15 hàm/nhóm) | **Rất cao (5–12 hàm/nhóm)** | Trung bình |
| **Tận dụng `capabilities/<pkg>.mjs` sẵn có** | Không | Có | **Có (tối đa)** | Một phần |
| **Chi phí bảo trì khi thêm API mới** | Thấp | Trung bình | **Rất thấp (~0 — Tự động theo Module nguồn & Kiểu thực thể)** | Cao (phải gắn cờ cấp độ thủ công) |

---

## 3. Chi tiết Từng Phương án

### Phương án A: Giữ Trục Kỹ thuật nhưng Rút gọn Tối đa (17 → 6 nhóm)

Thay vì phân biệt rườm rà `2a/2b/2c`, `3a/3b/3c`, `4a/4b/4c`, `5a/5b/5c`, gộp thẳng thành **6 nhóm phẳng** theo hành động kỹ thuật:
1. `Khởi tạo & Biến đổi` (`create*`, `parse*`, `translate*`)
2. `Tính toán & Giải bài toán` (`compute*`, `solve*`, `analyze*`, `is*`)
3. `Đồ họa & Dựng hình` (`build*Scene`, `*Layer`, `renderSvg`, `renderCanvas`)
4. `Bảng biểu & Xuất dữ liệu` (`createDataTable`, `toCsv`, `encodeJson`)
5. `Theme & Cấu hình` (`THEMES`, `defineTheme`, `configureGlobal`, `createContext`)
6. `Lỗi & Hợp đồng TypeScript` *(ẩn ở chế độ Public)*

- **Ưu điểm:** Gọn hơn hẳn 17 nhóm hiện tại, gần như không cần sửa metadata các gói.
- **Nhược điểm:** Vẫn là phân loại theo **động từ/tiền tố** — nhóm *Tính toán* ở `fastcalc` vẫn phình to ~110 lệnh, và `createCarnotCycle` vẫn bị tách khỏi `computeEntropyChange`.

---

### Phương án B: Thuần theo Đối tượng / Chủ đề Miền (`Domain-Object First`)

Bỏ hoàn toàn phân biệt Tính toán vs Đồ họa ở tầng trên; mọi hàm (`create*`, `compute*`, `solve*`, `build*Scene`, `format*Table`) liên quan đến cùng 1 đối tượng nằm **chung 1 nhóm**:

**Minh họa `fastthermodynamics`:**
- `1. Chất khí & Khí lý tưởng` (`createGasState`, `solveIdealGas`, `computeInternalEnergy`, `buildPistonScene`...)
- `2. Chu trình & Nguyên lý Nhiệt động` (`createCarnotCycle`, `computeEntropyChange`, `isAdiabatic`, `buildHeatEngineScene`, `formatCycleTable`...)
- `3. Chuyển thể & Truyền nhiệt` (`createPhaseMaterial`, `computeBoilingPoint`, `computeHeatConduction`, `buildPhaseDiagramScene`...)
- `4. Hạ tầng SDK` (`Render Core SVG/Canvas`, `Theme & WCAG`, `Context & Errors`, `Types`)

- **Ưu điểm:** Cực kỳ tự nhiên cho giáo viên/người soạn nội dung — mở 1 nhóm là thấy cả tính toán lẫn hình vẽ của chủ đề đó.
- **Nhược điểm:** Khi dev tích hợp vào `slidekit`/`remotion`/`mdx-book` muốn tìm nhanh **"gói này có những hàm vẽ hình nào (`SceneIR`/`SVG`)"** hoặc **"hàm nào thuần tính toán trả số"**, họ phải mở từng nhóm đối tượng để nhặt ra.

---

### Phương án C *(Khuyến nghị)*: Tách `Tính toán` & `Đồ họa` ở Tầng 1, Chia theo `Đối tượng` ở Tầng 2

Kết hợp ưu điểm của cả A và B bằng cấu trúc **3 Khối (Tầng 1) → Nhóm theo Đối tượng (Tầng 2)**:

#### Cấu trúc chuẩn cho mọi gói:
- **Khối 1 — Tính toán & Mô hình (`Compute` — chia theo Đối tượng miền):**
  Gom tất cả `create*`, `compute*`, `solve*`, `analyze*`, `simulate*`, `is*`/`check*` (vị từ chuyên môn) theo đối tượng bài toán.
- **Khối 2 — Đồ họa, Bảng biểu & Xuất dữ liệu (`Graphics & Output`):**
  1. `Dựng hình theo Đối tượng (Scene Builders & Layers)`: toàn bộ `build*Scene`, `*Layer` (có thể nhóm nhỏ theo đối tượng nếu > 12 hàm).
  2. `Engine Render (SVG & Canvas)`: `createSceneBuilder`, `buildScene`, `fitViewport`, `renderSvg`, `renderCanvas`, `SvgDriver`, `CanvasDriver`.
  3. `Bảng biểu & Tuần tự hóa (Tables & I/O)`: `createDataTable`, `format*Table`, `buildVariationModel`, `toCsv`, `encodeJson`, `decodeJson`.
- **Khối 3 — Hạ tầng SDK & Hợp đồng Kiểu (`SDK & Types` — gọn, thu gọn ở `Public`):**
  1. `Ngữ cảnh & Cấu hình`: `VERSION`, `configureGlobal`, `createContext`, `Fast*Context`.
  2. `Theme & Màu sắc WCAG`: gộp `4a + 4b + 4c + isWcagAA + isThemeId` thành **1 nhóm duy nhất**.
  3. `Lỗi & Chẩn đoán`: `Fast*Error`, `*_ERROR_CODES`, `isFast*Error`.
  4. `Hợp đồng TypeScript (Types)`: chỉ hiện ở chế độ `Dev` (hoặc khi tìm kiếm).

#### Minh họa thực tế Phương án C trên `fastcalc`:
- **Khối 1 — Tính toán & Mô hình:**
  - `Số học, Căn thức & Phân số` (`BigRatMath`, `classifyNumber`, `isInNumberSet`, `simplifyRadical`...)
  - `Tập hợp, Phương trình & BPT` (`createIntervalSet`, `computeIntervalOp`, `solveEquation`, `solveInequality`...)
  - `Hàm số & Khảo sát Đồ thị` (`createFunction`, `createPiecewise`, `computeDomain`, `computeLimit`, `computeSummary`...)
  - `Đạo hàm, Tích phân, Chuỗi & ODE` (`computeDerivative`, `deriveDerivative`, `computeIntegral`, `computeTaylor`, `solveOde`...)
  - `Dãy số & Toán Tài chính` (`checkProgression`, `computeAnnuity`, `compareFinancialPlans`...)
- **Khối 2 — Đồ họa, Bảng biểu & Xuất dữ liệu:**
  - `Dựng hình & Lớp đồ thị` (`axesLayer`, `curveLayer`, `legendLayer`...)
  - `Engine Render (SVG & Canvas)` (`createSceneBuilder`, `buildScene`, `renderSvg`, `renderCanvas`...)
  - `Bảng biến thiên & Xuất dữ liệu` (`buildVariationModel`, `buildSignTable`, `encodeJson`, `exportDelimited`...)
- **Khối 3 — Hạ tầng SDK & Types:**
  - `Ngữ cảnh & Cấu hình` · `Theme & WCAG` · `Lỗi & Chẩn đoán` · *(Types ẩn ở Public)*

- **Ưu điểm:**
  - Tách bạch hoàn toàn **Compute** vs **Graphics** cho các studio (`slidekit`, `remotion`, `mdx-book`).
  - Không còn "túi chứa chung" `3b` 102 lệnh; mỗi nhóm chỉ 5–12 lệnh (đạt chuẩn Miller $7 \pm 2$).
  - Không bị xé lẻ vì khác tiền tố (`createIntervalSet` + `computeIntervalOp` + `solveEquation` đứng cạnh nhau).
  - **Chi phí bảo trì khi thêm API gần như bằng 0** nhờ cơ chế **Tự động 4 Tầng** mô tả ở Mục 3.1 dưới đây.
- **Nhược điểm:** Cần viết thêm ~60 dòng parser đọc `src/index.ts` và kiểu tham số/trả về trong `sync-js-libraries.mjs` (làm 1 lần duy nhất).

#### 3.1. Thiết kế Sâu Phương án C: Cơ chế Tự động "Zero-Maintenance" (4 Tầng)

Để khi kỹ sư thêm một API mới vào bất kỳ gói `fast*` nào mà **không phải sửa tay danh sách `apiIds[]` hay thêm regex ở `JSAtlas`**, `sync-js-libraries.mjs` vận hành theo chuỗi ưu tiên 4 tầng sau:

1. **Tầng 1 — Phân loại Cứng theo Subpath & `OutputContract` (100% Tự động, 0 cấu hình):**
   - `./themes` → Khối 3: *Theme & Màu sắc WCAG* (gom cả `isWcagAA`, `isThemeId`, `ThemeId`, `ThemeSpec`).
   - `./errors` → Khối 3: *Lỗi & Chẩn đoán*.
   - `./svg`, `./canvas`, `./ir` hoặc `outputContract.kind` là `scene-ir` / `svg` / `canvas` → Khối 2: *Đồ họa* (hàm `build*Scene` / `*Layer` vào *Dựng hình theo Đối tượng*; `renderSvg`, `renderCanvas`, `createSceneBuilder`, `fitViewport` vào *Engine Render*).
   - `./serialization` hoặc `outputContract.kind === 'table'` → Khối 2: *Bảng biểu & Tuần tự hóa*.
   - `kind === 'type'` → Khối 3: *Hợp đồng TypeScript* (ẩn ở chế độ `Public`).
   - Nhóm Config chuẩn (`VERSION`, `createContext`, `configureGlobal`...) → Khối 3: *Ngữ cảnh & Cấu hình*.

2. **Tầng 2 — Tự động theo "Module Nguồn" (`Source-Module Driven` — Xương sống giảm bảo trì về ~0):**
   - Thực tế các gói `fast*` đã chia sẵn các file nguồn theo đối tượng/chủ đề (ví dụ trong `fastcalc/src/index.ts`: `./compute/exact.js`, `./compute/intervals.js`, `./compute/equations.js`, `./compute/trigonometry.js`, `./compute/linear-programming.js`...).
   - `sync-js-libraries.mjs` chỉ cần đọc các câu lệnh `export { ... } from './...'` và `export * from './...'` trong `src/index.ts` (và `src/compute/index.ts`) để ánh xạ `symbolName → sourceModule` (ví dụ `solveEquation → compute/equations`).
   - Ánh xạ **1-lần-duy-nhất** theo tên module (`equations → Phương trình & BPT`, `intervals → Tập hợp & Khoảng`, `trigonometry → Lượng giác`...). Khi thêm hàm mới vào `src/compute/equations.ts` và export ở `src/index.ts`, `JSAtlas` **tự động** xếp vào đúng nhóm mà không cần đụng tới bất kỳ file cấu hình nào.

3. **Tầng 3 — Tự động Gom cụm theo Kiểu Thực thể (`Type-Graph Clustering`):**
   - Giải quyết trường hợp hàm `create*` nằm tập trung ở `core/factories.ts` (như `createCarnotCycle`, `createGasState` trong `fastthermodynamics`), tách khỏi file tính toán `compute/*`:
   - `sync-js-libraries.mjs` đọc **kiểu trả về của `create*`** (ví dụ `CarnotCycle`) và **kiểu tham số đầu vào của `compute*`/`solve*`/`is*`** (ví dụ `solveCarnotCycle(cycle: CarnotCycle)`). Mọi hàm cùng chạm vào thực thể `CarnotCycle` được tự động gom chung vào một nhóm đối tượng!

4. **Tầng 4 — Fallback bằng JSDoc `@atlasGroup` & `capabilities/<pkg>.mjs`:**
   - Nếu một hàm đơn lẻ không thuộc module riêng và không dùng thực thể chung, kỹ sư có thể gắn ngay 1 dòng JSDoc `/** @atlasGroup Chu trình nhiệt */` trên chính hàm đó (Single Source of Truth tại code nguồn), hoặc rơi về `capabilities/<pkg>.mjs`.
   - Thêm cảnh báo tự động trong `sync-js-libraries.mjs` nếu bất kỳ nhóm Compute nào vượt quá **15 hàm** (vi phạm ngưỡng Miller $7 \pm 2$) để nhắc tách module hoặc gắn `@atlasGroup`.

---

### Phương án D: Phân cấp theo Mức độ Sử dụng (`Entry-points` vs `Building Blocks`)

Tách các hàm theo vai trò trong quy trình giải bài toán:
1. `Bài toán Trọng tâm (Entry-points)`: 10–15 hàm chính hay dùng nhất (`solveEquation`, `computeDerivative`, `dijkstra`, `solveProjectileMotion`...).
2. `Hàm Lắp ghép & Tiện ích (Building Blocks)`: các hàm phụ trợ nhỏ (`compileExpression`, `niceTicks`, `toViewportPoint`, `evalCompiled`).
3. `Đồ họa & Render (SVG / Canvas)`
4. `Hạ tầng SDK & Types`

- **Ưu điểm:** Người mới vào nhìn thấy ngay 10–15 hàm quan trọng nhất, tránh quá tải lựa chọn.
- **Nhược điểm:** Khó tra cứu toàn diện khi gói có 50–100 hàm tính toán chuyên sâu (nhóm *Building Blocks* vẫn bị phình to nếu không chia tiếp theo đối tượng). *(Lưu ý: có thể dùng huy hiệu `Core` / sắp xếp ưu tiên Entry-point lên đầu mỗi nhóm của **Phương án C** để đạt cả hai lợi ích!)*

---

## 4. Đặc tả Phân loại Chuẩn cho `FastGeo` (Không Trùng lặp · Đạt Ngưỡng Miller)

Khác với các gói Lý/Hóa và `fastcalc` (có sẵn các file `src/compute/<chủ-đề>.ts`), `FastGeo` tập trung `113` hàm hình học trong `src/core/` & `src/compute/`. Nếu để `capabilities/fastgeo.mjs` (Tầng 4) chạy đè lên `fallbackMathTopic('fastgeo')` sẽ sinh ra 14 nhóm trùng lặp (xé đôi *3D/Oxyz*, *Cô-nic*, *Phép biến hình*, *Tam giác*) và để `buildLegend`/`renderLegend` lọt sang Khối 1.

Để phân loại `FastGeo` mạch lạc, **0 trùng lặp** và **100% nhóm $\le 15$ lệnh**, áp dụng **10 nhóm đối tượng chuẩn** sau:

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`113` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **Điểm, Vector & Hệ tọa độ** | 13 | `createPoint`, `createPointCoordinates`, `createMidpoint`, `createDivideSegment`, `createConjugatePoint`, `createVector`, `computeDotProduct`, `computeCrossProduct`, `computeTripleProduct`, `fromBarycentric`, `toBarycentric`, `projectPointOnLine`, `isPointOnSegment` |
| 2 | **Đường thẳng, Quan hệ & Giao điểm** | 13 | `createLine`, `createParallelLine`, `createPerpendicularLine`, `createPerpendicularBisector`, `createAngleBisector`, `createAngleBisectorFoot`, `intersectLines`, `isParallel`, `isPerpendicular`, `isCollinear`, `isConcurrent`, `isInside`, `computeSweep` |
| 3 | **Tam giác & Điểm/Đường Đặc biệt** | 14 | `createTriangle`, `createRealizedTriangle`, `solveRightTriangle`, `createTriangleCenter`, `createMedian`, `createAltitude`, `createMidsegment`, `createSymmedianFoot`, `createTriangleTouchpoint`, `createMiquelPoint`, `createOrthopole`, `createTheoremLine`, `computeTriangleSides`, `computeTriangleLengths` |
| 4 | **Đường tròn, Dây cung & Phương tích** | 13 | `createCircle`, `createCircleDiameter`, `createCircleFromPoints`, `createSpecialCircle`, `createSecant`, `createChordOfLength`, `computeChordLength`, `intersectCircles`, `intersectLineCircle`, `isConcyclic`, `computePower`, `computeRadicalAxis`, `computeRadicalCenter` |
| 5 | **Tiếp tuyến Đường tròn** | 7 | `computeTangentLength`, `computeTangentLines`, `computeTangentPoints`, `computeBitangents`, `computeParallelTangents`, `computeTangentCircles`, `isTangent` |
| 6 | **Cung, Quạt & Đường Cô-nic** | 9 | `createArc`, `createArcMidpoint`, `createSector`, `createConic`, `computeConicFoci`, `computeConicAsymptotes`, `computeConicDirectrices`, `computeFocalRadii`, `intersectLineConic` |
| 7 | **Đo đạc Phẳng, Đa giác & Lượng giác** | 14 | `computeDistance`, `computePointToSegmentDistance`, `computeDistanceExtrema`, `computeSegmentRatio`, `computeAngle`, `computeTrigRatios`, `computeArea`, `computePolygonArea`, `computePolygonPerimeter`, `computeRegularPolygon`, `computeQuadrilateralMetrics`, `computeCircularSegmentArea`, `computeAnnulusArea`, `computeLocusSamples` |
| 8 | **Phép biến hình Hình học** | 7 | `translate`, `rotate`, `reflect`, `homothety`, `invert`, `createSimilarityCenter`, `transformGeo` |
| 9 | **Hình học Không gian 3D (Oxyz)** | 13 | `createLine3D`, `createPlane`, `createSphere`, `intersectPlanes`, `intersectLinePlane`, `intersectLineSphere`, `intersectSpherePlane`, `projectPointOnPlane`, `computeTetrahedronVolume`, `computeParallelepipedVolume`, `computeSphereSectionRadius`, `computeSolidMetrics`, `solveLinePlaneExtrema` |
| 10 | **Giải toán, Biểu thức & Kiểm định** | 10 | `solveGeo`, `solveOptimization`, `assertRelation`, `checkValue`, `evalExpr`, `getValue`, `formatGeo`, `isDefined`, `isType`, `getTypeOf` |

- **Ghi chú tách Khối 2 (Đồ họa):** `buildLegend` và `renderLegend` bắt buộc xếp vào **Khối 2 (`graphics-scenes` / `graphics-tables-io`)**, không để trong Khối 1.
- **Quy tắc chống đè chéo:** Với `fastgeo`, bỏ qua lớp `capLookup` cũ (vốn chỉ phủ 12 hàm) để tránh tạo nhóm trùng tên như *Hình học không gian Oxyz* song song với *Hình học Không gian 3D*.

---

## 5. Đặc tả Phân loại Chuẩn cho `FastCalc` (12 Nhóm Sạch · 0 Nhiễm Lượng giác · $\le 15$ Lệnh/Nhóm)

Để khắc phục tình trạng `Lượng giác` bị nhiễm 8 hàm giải tích (do nối chung kiểu `EvaluableTarget` ở Tầng 3), nhóm thừa 2 lệnh từ `capabilities/fastcalc.mjs`, và `createFunction` bị đẩy sang *Tích phân*, `FastCalc` áp dụng **2 quy tắc kỹ thuật** + **12 nhóm đối tượng chuẩn**:

1. **Chặn nối thực thể dùng chung toàn cục:** Bổ sung `EvaluableTarget`, `FunctionEntity`, `NumberInput`, `PolynomialInput` vào `IGNORED_TYPES` của `buildEntityClusterIndex` để `compute/trigonometry` không hút nhầm `computeDerivative`/`computeLimit`.
2. **Bỏ qua `capLookup` đè chéo cho `fastcalc`:** Loại bỏ nhóm trùng 2 lệnh (`Giải tích 1 biến: Đạo hàm, Bảng biến thiên & Tích phân`) để `computeIntegral` về *Nguyên hàm & Tích phân* và `computeTaylor` về *Chuỗi*.

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Tiêu biểu |
| :---: | :--- | :---: | :--- |
| 1 | **Số học, Căn thức & Tập khoảng** | 8 | `BigRatMath`, `classifyNumber`, `isInNumberSet`, `evaluateExact`, `simplifyRadical`, `createIntervalSet`, `computeIntervalOp`, `convertRepeatingDecimal` |
| 2 | **Biểu thức, Đa thức & AST** | 11 | `createPolynomial`, `computePolynomial`, `computePolynomialOp`, `expandExpression`, `simplifyExpression`, `formatLatex`, `compileExpression`, `deriveParams`, `evaluateAst`, `extractVariables`, `parseExpression` |
| 3 | **Phương trình, BPT & Quy hoạch** | 9 | `solveEquation`, `solveInequality`, `solveSystem`, `solveExpLogEquation`, `solveExpLogInequality`, `computeQuadraticSignCondition`, `computeLinearFeasibleRegion`, `solveLinearProgram2D`, `verifyInequality` |
| 4 | **Lượng giác** | 4 | `convertAngle`, `computePeriod`, `transformTrig`, `solveTrigEquation` |
| 5 | **Cô-nic, Tọa độ 2D & Hàm Ẩn** | 8 | `createConic`, `computeConic`, `createPolar`, `computePolarAnalysis`, `createImplicit`, `computeImplicitAnalysis`, `computeCoord2D`, `computeLineParabola` |
| 6 | **Hàm số, Cực trị & Khảo sát** | 15 | `createFunction`, `createComposite`, `createTransform`, `computeDomain`, `computeRange`, `computeAsymptotes`, `computeSymmetry`, `computeSpecialPoints`, `computeSummary`, `computeOptimum`, `computeAlgebraicExtremum`, `computeInverse`, `computeLineRelation`, `computeParamCondition`, `computeSolutionsAt` |
| 7 | **Đường cong Tham số, Ghép mảnh & Spline** | 10 | `createParametric`, `createPiecewise`, `derivePiecewiseBranch`, `createPolyline`, `createSpline`, `computeCurvePath`, `computeCurveIntersections`, `computeParametricAnalysis`, `solveParametricCalculus`, `computeKinematics` |
| 8 | **Giới hạn, Liên tục & Đạo hàm** | 15 | `computeLimit`, `computeContinuity`, `computeIntervalContinuity`, `verifyIntermediateValue`, `computeLhopitalSteps`, `computeSequenceLimit`, `computeStolzLimit`, `computeDerivative`, `deriveDerivative`, `computeDifferential`, `computeDifferentiability`, `computeConcavity`, `computeTangents`, `computeNormal`, `solveTangentLines` |
| 9 | **Nguyên hàm, Tích phân & ODE** | 15 | `computeAntiderivative`, `deriveAntiderivative`, `computeIntegral`, `computeRiemann`, `computeRiemannLimit`, `computeArea`, `computeArcLength`, `computeSurfaceArea`, `computeSolid`, `computeCrossSectionVolume`, `computeCentroid`, `createAccumulation`, `solveIntegralEquation`, `solveOde`, `solveOdeRk4` |
| 10 | **Dãy số & Cấp số** | 11 | `createSequence`, `computeIterativeSequence`, `computeSequenceAnalysis`, `computeSequenceSum`, `computeSequenceAsymptotic`, `findSequenceIndex`, `solveLinearFractionalSequence`, `transformSequence`, `computeProgression`, `checkProgression`, `verifyInduction` |
| 11 | **Chuỗi, Nội suy & Định lý Giải tích** | 12 | `computeTaylor`, `computeTaylorRemainder`, `computePowerSeries`, `computeFourierSeries`, `computeInfiniteSeries`, `computeInfiniteProduct`, `computeFiniteDifferences`, `computePolynomialInterpolation`, `computeSturmRootsCount`, `verifyDarbouxProperty`, `verifyGaussLucasTheorem`, `verifyMeanValueTheorem` |
| 12 | **Tài chính, Xác suất & Số phức** | 10 | `computeSimpleInterest`, `computeCompoundInterest`, `computeAnnuity`, `computeLoanSchedule`, `computeSavingsPlan`, `compareFinancialPlans`, `computeContinuousDistribution`, `welfordStats`, `computeComplex`, `computeComplexLocus` |

---

## 6. Đặc tả Phân loại Chuẩn cho `FastStats` (6 Nhóm Sạch · 0 Nhóm 1–2 Lệnh · $\le 15$ Lệnh/Nhóm)

Để khắc phục các bất cập ở `FastStats` (nhóm thừa 2 lệnh từ `capLookup`, nhóm cô lập 1 lệnh `statMode`, `createGrouped` bị kẹt sang nhóm biến đổi, `Xác suất & Biến ngẫu nhiên` 17 lệnh vượt ngưỡng Miller, và `FastStatsContext` bị ẩn nhầm thành `type`), áp dụng **6 nhóm đối tượng chuẩn**:

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`65` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **Khởi tạo & Kiểm định Tập dữ liệu** | 13 | `createRaw`, `createGrouped`, `createFreq`, `createDataset`, `createEmptyDataset`, `createBivariate`, `createCategorical`, `createContingency`, `createSeries`, `createMultiSeries`, `isCompatible`, `isDatasetType`, `isValidDataset` |
| 2 | **Biến đổi & Lọc Dữ liệu Mẫu** | 12 | `filterDataset`, `sortDataset`, `sliceDataset`, `trimDataset`, `mergeDatasets`, `rebinDataset`, `expandToRaw`, `extractSlice`, `transformDataset`, `getMeta`, `setMeta`, `evalMathExpr` |
| 3 | **Thống kê Mô tả & Phân vị** | 15 | `statMean`, `statMedian`, `statMode`, `statVariance`, `statStdDev`, `statCV`, `statIQR`, `statMAD`, `statRange`, `statSEM`, `statSkewness`, `statKurtosis`, `statQuantile`, `statN`, `statSummary` |
| 4 | **Tương quan, Hồi quy & Kiểm định** | 8 | `statCorrelation`, `statCovariance`, `statRegression`, `statChiSquare`, `statHypothesisTest`, `statInference`, `statGrowth`, `statOutliers` |
| 5 | **Xác suất & Tổ hợp** | 8 | `statProb`, `statClassicalProb`, `statEmpiricalProb`, `statConditionalProb`, `statCombinatorics`, `statProbabilityTree`, `statProbBound`, `statBinAt` |
| 6 | **Biến ngẫu nhiên, Phân phối & Mô phỏng** | 9 | `createDistribution`, `createRV`, `convolveRV`, `statContinuousDist`, `statExpected`, `statJointRV`, `statMarkovChain`, `statMonteCarlo`, `statStochastic` |

- **Sửa lỗi SDK:** Bổ sung `FastStatsContext` vào `CANONICAL_CONFIG_SET` để lớp Context này hiển thị đúng ở Khối 3 (`Ngữ cảnh, Hằng số & Cấu hình`) thay vì bị ẩn thành `type`.
- **Chống đè chéo:** Bỏ qua `capLookup` đè chéo cho `faststats` (giống `fastgeo` và `fastcalc`).

---

## 7. Đặc tả Phân loại Chuẩn cho `FastGraph` (5 Nhóm Sạch · 8–10 Lệnh/Nhóm · Đưa Đề thi/Bảng về Khối 2)

Để khắc phục tình trạng `FastGraph` bị xé lẻ thành 9 nhóm (tách đôi Đường đi, Euler, Tô màu và để `render*Table`/`buildTrueFalseItems` lọt vào Khối 1), áp dụng **2 quy tắc kỹ thuật** + **5 nhóm đối tượng chuẩn**:

1. **Đưa hàm bảng biểu & đề thi về Khối 2 (`graphics-tables-io`):** `renderDegreeTable`, `renderMatrix`, `renderProofBox`, `renderTraceTable`, `buildTrueFalseItems`, `formatProp`.
2. **Bỏ qua `capLookup` đè chéo cho `fastgraph`:** Dùng duy nhất 5 nhóm đối tượng mạch lạc:

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`45` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **Khởi tạo, Biểu diễn & Cây** | 9 | `createGraph`, `createGraphFromPoints`, `createGraphFromPrufer`, `toPruferCode`, `transformGraph`, `LinkCutTree`, `readProp`, `getValue`, `verifyResultGraph` |
| 2 | **Duyệt đồ thị, Đường đi, Cây khung & Luồng** | 10 | `traverseGraph`, `dijkstra`, `bellmanFord`, `floydWarshall`, `solveMST`, `solveArborescence`, `computeMaxFlow`, `solveEuler`, `explainEuler`, `solveHamilton` |
| 3 | **Tô màu, Cặp ghép & Kiểm định Đồ thị** | 8 | `colorGraph`, `solveBipartiteMatching`, `solveGeneralMatching`, `solveGraphCover`, `checkGraphIsomorphism`, `checkDegreeSequence`, `checkLandauSequence`, `computeGraphAlgebra` |
| 4 | **Phân tích Cấu trúc & Lớp Đồ thị** | 10 | `analyzeGraph`, `analyzeConnectivity`, `analyzeDag`, `analyzeTree`, `analyzeTreeDecomposition`, `analyzeGraphDecomposition`, `analyzeGraphClass`, `analyzeTournament`, `analyzeExtremal`, `analyzeGraphicMatroid` |
| 5 | **Hình học Rời rạc, 2-SAT & Đại số** | 8 | `computeConvexHull`, `analyzeLatticePolygon`, `computeFarey`, `computeCyclotomic`, `computeDeterminant`, `solveGridTiling`, `solveTwoSat`, `BigRatMath` |

---

## 8. Đặc tả Phân loại Chuẩn cho `FastMechanicDynamics` (Khôi phục `export *` + 5 Nhóm Chuyên đề)

1. **Khắc phục lỗi `export *` trong `.d.ts`:** Nâng cấp `extractSymbolsFromDts()` trong `sync-js-libraries.mjs` duyệt đệ quy `export * from '...'` để khôi phục đầy đủ toàn bộ ~33 hàm giải toán trong `src/compute/index.ts` (trước đây bị bỏ sót do `dist/index.d.ts` dùng `export * from './compute/index.js'`).
2. **Phân bổ `44` lệnh Compute thành 5 nhóm chuyên đề + `Quy đổi Đơn vị` ($\le 15$ lệnh/nhóm):**

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`44` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **Động học & Vector** | 10 | `createForceVector`, `sumForces`, `decomposeForce`, `isInStaticEquilibrium`, `computeMomentOfInertia`, `solveLinearMotion`, `solveFreeFall`, `solveProjectileMotion`, `addRelativeVelocity`, `solveCircularMotion` |
| 2 | **Động lực học & Hệ cơ** | 11 | `createBody`, `createInclinedPlane`, `createMechanicalSystem`, `solveNewtonSecondLaw`, `solveFrictionForce`, `solveHookeSpring`, `solveUniversalGravitation`, `solveInclinedPlane`, `solvePulleySystem`, `solveCentripetalDynamics`, `solveNonInertialFrame` |
| 3 | **Vật rắn & Momen lực** | 5 | `createRigidBody`, `computeTorque`, `solveRigidEquilibrium`, `isRigidEquilibrium`, `solveRotationalDynamics` |
| 4 | **Công, Năng lượng & Động lượng** | 6 | `computeMechanicalWork`, `solveEnergyConservation`, `solveImpulseMomentum`, `solveCollision1D`, `solveCollision2D`, `solveRecoilExplosion` |
| 5 | **Dao động & Sóng cơ** | 11 | `createHarmonicOscillator`, `createMechanicalWave`, `createSpring`, `solveHarmonicMotion`, `superposeHarmonicMotions`, `solvePendulumSystem`, `solveDampedForcedOscillation`, `solveMechanicalWave`, `solveWaveInterference`, `solveStandingWave`, `solveAcousticsDoppler` |
| 6 | **Quy đổi Đơn vị & Thang đo** | 1 | `convertUnit` |

---

## 9. Đặc tả Phân loại Chuẩn cho `FastThermodynamics` (5 Nhóm Cân đối · 0 Nhóm Lẻ 2 Lệnh)

Tách đôi nhóm *Nguyên lý & Chu trình* một cách tự nhiên theo 2 đối tượng bài toán (xóa bỏ nhóm lẻ 2 lệnh `Quá trình & Biến đổi Trạng thái`):

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`41` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **Chất khí & Khí lý tưởng** | 12 | `createGasState`, `createGasSample`, `solveIdealGas`, `solveBoyle`, `solveCharles`, `solveGayLussac`, `solveDaltonMixture`, `solveConnectedVessels`, `solveMercuryTube`, `solvePistonEquilibrium`, `computeKineticTheory`, `isValidGasState` |
| 2 | **Nguyên lý I–II & Quá trình Nhiệt động** | 7 | `createThermoProcess`, `solveThermoProcess`, `computeInternalEnergy`, `computeMolarHeats`, `computeEntropyChange`, `isAdiabatic`, `isIsothermal` |
| 3 | **Chu trình & Động cơ Nhiệt** | 9 | `createThermoCycle`, `createCarnotCycle`, `createOttoCycle`, `createDieselCycle`, `solveThermoCycle`, `solveCarnotCycle`, `solveHeatEngine`, `solveRefrigerator`, `isCycleClosed` |
| 4 | **Nhiệt lượng học, Chuyển thể & Truyền nhiệt** | 8 | `createThermalBody`, `createPhaseMaterial`, `solveThermalEquilibrium`, `solvePhaseTransition`, `computeBoilingPoint`, `computeHeatConduction`, `computeHumidity`, `computeThermalExpansion` |
| 5 | **Quy đổi Đơn vị & Thang đo** | 5 | `celsiusToKelvin`, `kelvinToCelsius`, `convertEnergy`, `convertPressure`, `convertVolume` |

---

## 10. Đặc tả Phân loại Chuẩn cho `FastElectromagnetics` (4 Nhóm Chuyên đề + 1 Quy đổi Đơn vị)

Bỏ `capLookup` đè chéo (để `createPointCharge` về đúng *Tĩnh điện học*) và chuyển `createRlcCircuit` về *Dòng điện Xoay chiều & Sóng ĐT*:

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Tiêu biểu |
| :---: | :--- | :---: | :--- |
| 1 | **Tĩnh điện học** | 14 | `createPointCharge`, `createElectricDipole`, `createCapacitor`, `createChargedParticle`, `computeCoulombForce`, `solveChargeEquilibrium`, `solveChargedPendulum`, `computeElectricField`, `findZeroElectricField`, `computeElectricPotential`, `simulateParticleInElectricField`, `computeParallelPlateCapacitor`, `combineCapacitors`, `solveCapacitorRedistribution` |
| 2 | **Mạch điện Một chiều (DC)** | 8 | `createResistor`, `createVoltageSource`, `solveOhmsLawClosedCircuit`, `solveDcNetwork`, `solveCircuitBranch`, `combineSources`, `isWheatstoneBalanced`, `computeFaradayElectrolysis` |
| 3 | **Từ trường & Lực Lorentz** | 14 | `createCurrentWire`, `createMagneticField`, `createCoilLoop`, `computeWireMagneticField`, `superposeMagneticFields`, `computeAmpereForce`, `computeParallelWiresForce`, `computeMagneticTorque`, `computeLorentzForce`, `solveVelocitySelector`, `computeMagneticFlux`, `computeInducedEmf`, `solveSlidingRodOnRails`, `computeSelfInductance` |
| 4 | **Dòng điện Xoay chiều & Sóng ĐT** | 13 | `createRlcCircuit`, `createTransformer`, `createAcGenerator`, `createLcOscillator`, `createEmWave`, `solveRlcSeries`, `isRlcResonant`, `computeAcGenerator`, `solveTransformer`, `solvePowerTransmission`, `solveLcOscillator`, `classifyEmSpectrum`, `analyzeEmWave` |
| 5 | **Quy đổi Đơn vị & Thang đo** | 1 | `convertUnit` |

---

## 11. Đặc tả Phân loại Chuẩn cho `FastNuclearQuantum` (4 Nhóm Chuyên đề + 1 Quy đổi Đơn vị)

Sửa vị trí `canTriggerPhotoelectric` (về *Quang điện*) và `isNucleusMoreStable` (về *Cấu trúc Hạt nhân*), đồng thời tách đôi *Quang điện / Sóng–Hạt* khỏi *Nguyên tử Bohr / Quang phổ*:

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`37` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **Quang điện, Photon & Sóng–Hạt** | 8 | `createPhoton`, `createPhotocell`, `computePhotoelectricEffect`, `computePhotocurrent`, `canTriggerPhotoelectric`, `computeDeBroglie`, `computeHeisenbergUncertainty`, `computeElectronMotionInFields` |
| 2 | **Nguyên tử Bohr, Quang phổ & Tia X** | 8 | `createAtomBohr`, `computeBohrState`, `computeSpectralSeries`, `computeSpectralTransition`, `computeMaxSpectralLines`, `computeXRaySpectrum`, `classifySpectralRegion`, `wavelengthToVisibleColor` |
| 3 | **Cấu trúc Hạt nhân & Độ hụt khối** | 5 | `createNucleus`, `analyzeNuclearStructure`, `computeBindingEnergy`, `compareNuclearStability`, `isNucleusMoreStable` |
| 4 | **Phản ứng Hạt nhân & Phóng xạ** | 11 | `createNuclearReaction`, `balanceNuclearReaction`, `isReactionBalanced`, `computeReactionEnergy`, `isExothermicReaction`, `computeReactionKinematics`, `computeFissionFusionYield`, `createRadioactiveSample`, `computeRadioactiveDecay`, `computeDecayChain`, `computeRadiometricAge` |
| 5 | **Quy đổi Đơn vị & Thang đo** | 5 | `convertActivity`, `convertEnergy`, `convertLength`, `convertMass`, `convertTime` |

---

## 12. Đặc tả Phân loại Chuẩn cho `FastGeneralChemistry` (4 Nhóm Chuyên đề + 1 Quy đổi Đơn vị)

Bỏ `capLookup` đè chéo (đưa `getElementData` về *Nguyên tử, Tuần hoàn & Liên kết*) và chuyển `parseChemicalFormula` về đúng *Nguyên tử, Tuần hoàn & Liên kết*:

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`29` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **Nguyên tử, Tuần hoàn & Liên kết** | 12 | `createElement`, `getElementData`, `listElements`, `locateInPeriodicTable`, `comparePeriodicTrends`, `createElectronConfig`, `computeElectronConfiguration`, `createMolecule`, `parseChemicalFormula`, `classifyChemicalBond`, `analyzeLewisAndVsepr`, `analyzeIntermolecularForces` |
| 2 | **Oxi hóa–Khử & Nhiệt hóa học** | 5 | `createChemicalEquation`, `computeOxidationStates`, `balanceRedoxEquation`, `createReactionThermodynamics`, `computeReactionEnthalpy` |
| 3 | **Động hóa học, Cân bằng & pH** | 6 | `computeReactionRate`, `computeChemicalEquilibrium`, `predictLeChatelierShift`, `createAqueousSolution`, `computeAqueousPh`, `computeTitrationCurve` |
| 4 | **Điện hóa học** | 5 | `createElectrochemicalCell`, `computeGalvaniCell`, `predictRedoxSpontaneity`, `createElectrolyticCell`, `computeElectrolysis` |
| 5 | **Quy đổi Đơn vị & Thang đo** | 1 | `convertUnit` |

---

## 13. Đặc tả Phân loại Chuẩn cho `FastInorganicChemistry` (5 Nhóm Chuyên đề · 6–11 Lệnh/Nhóm)

Tách riêng *Halogen* khỏi *Nitơ–Lưu huỳnh*, chuyển `getFlameColor` về *Kim loại Kiềm/Kiềm thổ* và `compareReducingPower` + `predictRedoxSpontaneity` về *Đại cương Kim loại*:

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`41` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **Halogen (Nhóm VIIA)** | 6 | `analyzeHalogenTrends`, `analyzeHydrogenHalides`, `evaluateHalogenReaction`, `evaluateHalideWithConcH2SO4`, `identifyHalideWithAgNO3`, `predictHalogenDisplacement` |
| 2 | **Nitơ, Lưu huỳnh & Môi trường** | 8 | `analyzeNitrogenMolecule`, `analyzeAmmoniaAndAmmonium`, `computeHaberBoschEquilibrium`, `analyzeNitricAcidReaction`, `analyzeSulfurRedox`, `analyzeSulfuricAcidReaction`, `identifySulfateWithBa2`, `analyzeEnvironmentalImpact` |
| 3 | **Đại cương Kim loại, Dãy điện hóa & Ăn mòn** | 11 | `createMetalSample`, `createAlloySpec`, `analyzeAlloy`, `analyzeCrystalLattice`, `analyzeCorrosionAndProtection`, `recommendMetalExtraction`, `solveMetalAcidReaction`, `solveMetalSaltDisplacement`, `solveElectronConservation`, `compareReducingPower`, `predictRedoxSpontaneity` |
| 4 | **Kim loại Kiềm, Kiềm thổ & Nước cứng** | 8 | `analyzeGroupIA_IIATrends`, `getFlameColor`, `analyzeSolvayProcess`, `solveCo2IntoAlkali`, `solveCarbonateThermolysis`, `createHardWaterSample`, `classifyHardWater`, `computeWaterSoftening` |
| 5 | **Kim loại Chuyển tiếp, Phức chất & Tra cứu** | 8 | `createCoordinationComplex`, `analyzeTransitionMetal`, `analyzeCoordinationComplex`, `predictLigandSubstitution`, `solvePermanganateTitration`, `createInorganicSubstance`, `lookupSubstance`, `checkSolubility` |

---

## 14. Đặc tả Phân loại Chuẩn cho `FastOrganicChemistry` (5 Nhóm Chuẩn · 0 Lệch Tên)

Bỏ chữ `"& Phổ"` khỏi Nhóm 1 và chuyển `selectPurificationMethod` từ Nhóm 5 về đúng *Đại cương Hữu cơ, Danh pháp & Tinh chế*:

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`40` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **Đại cương Hữu cơ, Danh pháp & Tinh chế** | 13 | `classifyOrganicCompound`, `computeDegreeOfUnsaturation`, `createFunctionalGroup`, `createOrganicFormula`, `createOrganicMolecule`, `createPresetMolecule`, `createReactionScheme`, `determineEmpiricalFormula`, `determineMolecularFormula`, `enumerateIsomers`, `hasCisTransIsomerism`, `nameIupac`, `selectPurificationMethod` |
| 2 | **Hiđrocacbon (Ankan, Anken, Aren)** | 4 | `analyzeAlkaneHalogenation`, `computeCrackingAndOctane`, `predictAreneSubstitution`, `predictMarkovnikovAddition` |
| 3 | **Ancol, Anđehit–Xeton & Axit–Este** | 9 | `analyzeAlcoholProperties`, `analyzeCarbonylTests`, `analyzeLipidIndices`, `analyzePhenolReactivity`, `analyzeSurfactantMicelle`, `compareAcidStrength`, `computeEsterHydrolysis`, `computeFischerEsterification`, `predictZaitsevElimination` |
| 4 | **Cacbohiđrat, Amin–Peptit & Polime** | 6 | `analyzeAmine`, `analyzeCarbohydrate`, `analyzePeptideHydrolysis`, `analyzePolymer`, `computeAminoAcidIsoelectric`, `createPolymer` |
| 5 | **Phổ IR/MS & Thuốc thử Nhận biết** | 8 | `createIrSpectrum`, `analyzeIrSpectrum`, `createMsSpectrum`, `analyzeMsSpectrum`, `dissolvesCuOH2`, `givesBiuretReaction`, `givesIodoformTest`, `givesTollensTest` |

---

## 15. Đặc tả Phân loại Chuẩn cho `FastAppliedChemistry` (6 Nhóm Khớp 1–1 với `src/compute/*.ts`)

Tách 2 nhóm ghép cũ thành đúng 6 nhóm đối tượng khớp 1–1 với 6 module nguồn:

| STT | Nhóm Đối tượng (`Compute`) | Số lệnh | Danh sách Hàm Chính xác (`28` lệnh) |
| :---: | :--- | :---: | :--- |
| 1 | **An toàn Cháy nổ** | 4 | `createCombustibleFuel`, `analyzeFireTriangle`, `classifyFireAndExtinguisher`, `computeCombustionAndExplosion` |
| 2 | **Chế biến Dầu mỏ & Nhiên liệu** | 4 | `createCrudeOilFeed`, `simulateFractionalDistillation`, `computeRefiningProcess`, `computeOctaneAndBiofuel` |
| 3 | **Phân bón & Nông hóa** | 5 | `createFertilizer`, `computeFertilizerNutrition`, `formulateNpkBlend`, `checkFertilizerCompatibility`, `computeCropFertilizerPlan` |
| 4 | **Cơ chế Phản ứng Hữu cơ** | 3 | `createOrganicSubstrate`, `analyzeBondCleavageAndStability`, `simulateOrganicMechanism` |
| 5 | **Phức chất (VB, CFT & Cân bằng)** | 4 | `createCoordinationComplex`, `analyzeComplexVB`, `analyzeComplexCFT`, `computeComplexEquilibrium` |
| 6 | **Hóa tin học & Thí nghiệm Chuẩn độ** | 8 | `createTitrationExperiment`, `computeTitrationCurve`, `analyzeLabExperiment`, `createMoleculeGraph`, `analyzeMolecularGraph`, `parseChemicalFormula`, `computeMolecularMass`, `balanceChemicalEquation` |

---

## 16. Các Cải tiến Kỹ thuật Bắt buộc (Áp dụng cho Mọi Phương án)

Dù chọn phương án nào, khi triển khai `plan-036` cần xử lý dứt điểm các lỗi hệ thống đã chỉ ra trong [rev-024](../reviews/rev-024_2026-12-16_danh-gia-cach-phan-nhom-api-public-jsatlas.md#L49-L80):

1. **Phân nhóm DỰA TRÊN `outputContract` (Type-level Truth) trước, Regex sau:** Chạy `inferOutputContract()` trước `classifyApiSymbol()` để nhận diện chính xác `SceneIR`, `DataTable`, `ThemeSpec`, `Error`, `type` thay vì đoán mò bằng tên hàm.
2. **Sửa lỗi "First-Subpath-Wins":** Lưu thêm `exportSubpaths: string[]` (ví dụ `['fastcalc', 'fastcalc/themes']`) để không làm mất thông tin API có thể import từ gói gốc.
3. **Sửa bộ lọc `Compute` trong `Sidebar.tsx`:** Lọc theo `outputContract.kind` (`math-value`, `metrics`, `entity`, `boolean`) và khối `Compute` mới, bỏ hardcode 3 hậu tố `groupId` cũ.
4. **Chặn rò rỉ `type` ở chế độ `Public`:** Kiểm tra thống nhất `item.kind === 'type'` thay vì chỉ ẩn trụ cột `-types`.

---

## 17. Trạng thái Triển khai (`plan-036`)

- Phương án **C (Kiến trúc 4 Tầng Zero-Maintenance)** đã được chốt và triển khai hoàn chỉnh trong [plan-036](../plans/plan-036_2026-12-16_tai-cau-truc-phan-nhom-api-public-jsatlas-phuong-an-c.md) (`✅ Hoàn thành GĐ 1–4`).
