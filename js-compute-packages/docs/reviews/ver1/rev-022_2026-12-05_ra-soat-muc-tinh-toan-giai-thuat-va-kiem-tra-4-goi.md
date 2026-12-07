# Rà soát Chuyên sâu Mục 3: Tính toán, Giải thuật & Kiểm tra (`3a`, `3b`, `3c`) trên 4 Thư viện

- **Mã báo cáo:** `rev-022`
- **Ngày:** 2026-12-05
- **Phạm vi:** `fastgeo.js` (`v3.0.0`), `fastcalc.js` (`v2.0.0`), `fastgraph.js` (`v2.1.0`), `faststat.js` (`v1.0.0`), và bộ phân loại `JSAtlas/scripts/sync-js-libraries.mjs`
- **Tham chiếu:** `AGENTS.md` (Mục 3) & `rev-021`

---

## 1. Tóm tắt Kết luận (Executive Summary)

Sau khi làm sạch Trụ cột 1 và Trụ cột 2 (`rev-021` Lớp A & B), khi rà soát tiếp **Trụ cột 3 (`3a. Chỉ số & Đo lường`, `3b. Giải thuật & Suy diễn`, `3c. Vị từ & Kiểm tra`)**, có **5 bất cập chính** giữa cú pháp thực tế và phân loại:

1. **`fastgeo.js` — 14 hàm kiểm định hình học `assert*` bị hút nhầm sang Trụ cột 6 (`errors-serialization`):**
   - Toàn bộ `assertCollinear`, `assertConcyclic`, `assertConcurrent`, `assertOrthogonal`, `assertTangent`, `assertParallel`, `assertMidpoint`, `assertEqualDistances`, `assertBisector`, `assertSupplementary`, `assertPower`, `assertEqualPower`, `assertBetween`, `assertInside` trả về `AssertResult` (`{ passed, error, ... }`) — thực chất là phép kiểm tra khẳng định hình học (`3c`), nhưng bị regex `/^assert/i` của Nhóm 6 kéo đi.
2. **`fastcalc.js` — Ranh giới `3a` vs `3b` bất hợp lý và lọt helper nội bộ vào `3b`:**
   - `resolveEntityId` (helper của Store/Entity) bị rơi vào `3b` (`compute-algorithms`).
   - `computeArea` bị xếp vào `3a` trong khi `computeArcLength`, `computeCentroid`, `computeSolid`, `computeSurfaceArea` (cùng nhóm đo lường tích phân) lại nằm ở `3b`; ngược lại các phân tích sâu (`computeAsymptotes`, `computeVariationTable`, `computeLimit`, `computeSpecialPoints`) lại nằm ở `3a`.
3. **`fastgraph.js` — Lọt hằng số & cấu trúc dữ liệu phụ trợ vào `3a`/`3b`; lẫn 5 kiểu đặt tên trong `3b`:**
   - `RESERVED_KEYWORDS` (hằng số cấu hình) nằm ở `3a`.
   - `DisjointSet`, `MinHeap`, `MinstdPrng` (cấu trúc dữ liệu phụ trợ) nằm lẫn với giải thuật đồ thị ở `3b`.
   - `verifyResultGraph` (kiểm tra kết quả giải thuật đồ thị) nằm ở `6` thay vì `3c`.
   - Trong `3b` pha trộn 5 kiểu đặt tên (`analyze*`, `compute*`, `find*`, `solve*`, và tên trần `dijkstra`/`floydWarshall`/`colorGraph`).
4. **`faststat.js` — Lọt `EPSILON` vào `3a`; tách rời `stat*` cơ bản sang `3b`; thiếu nhất quán prefix `compute*`:**
   - `EPSILON` (hằng số) nằm ở `3a`.
   - Các phép đọc/đếm cơ bản (`statGroupCount`, `statRowTotal`, `statColTotal`, `statFreqAt`, `statRelFreqAt`, `statCumFreqAt`, `statLabelAt`, `statLowerAt`, `statUpperAt`, `statBinWidthAt`) và `exprMean`/`exprMedian`/`exprQuartile`/`exprVarPop` bị đẩy sang `3b` do thiếu trong whitelist cứng ở dòng 405 của `sync-js-libraries.mjs`.
   - `faststat.js` dùng prefix `stat*` thay vì `compute*` như `fastgeo.js` và `fastcalc.js`.
5. **Trụ cột `3c` (`compute-predicates`) gần như trống ở `fastcalc.js` (0) và `faststat.js` (0):**
   - Trong khi `fastgeo.js` có 10 `is*`/`checkValue` (và 14 `assert*`), `fastgraph.js` có 2 `check*`, thì `fastcalc.js` và `faststat.js` chưa tách hoặc chưa phân loại các hàm kiểm tra miền/điều kiện sang `3c`.

---

## 2. Đánh giá Chi tiết từng Thư viện

### 2.1. `fastgeo.js` (`v3.0.0`) — `3a`: 13, `3b`: 7, `3c`: 10

| Nhóm | Số lượng | Danh sách hiện tại | Đánh giá Cú pháp & Phân loại |
|---|---:|---|---|
| **`3a. compute-metrics`** | 13 | `computeAngle`, `computeArea`, `computeDistance`, `computeNum`, `computePolygonArea`, `computePolygonSignedArea`, `computePower`, `computeTangentLength`, `evalExpr`, `getTypeOf`, `getValue`, `getValueStrict`, `toBarycentric` | **Tốt (90%):** Các phép đo lường cơ bản dùng `compute*` chuẩn. Riêng `getValue`, `getValueStrict`, `getTypeOf` dùng `get*` (đọc giá trị/loại), `evalExpr` dùng `eval*`, đều hợp chuẩn `AGENTS.md`. |
| **`3b. compute-algorithms`** | 7 | `computeBitangents`, `computeRadicalAxis`, `computeRadicalCenter`, `optimizeGeo`, `sampleLocus`, `solveGeo`, `sweepGeo` | **Rất chuẩn:** Giải thuật tìm đối tượng/nghiệm (`solveGeo`, `optimizeGeo`, `sweepGeo`, `sampleLocus`, `computeBitangents`, `computeRadicalAxis`, `computeRadicalCenter`). |
| **`3c. compute-predicates`** | 10 | `checkValue`, `isCollinear`, `isConcurrent`, `isConcyclic`, `isDefined`, `isInside`, `isParallel`, `isPerpendicular`, `isTangent`, `isType` | **Thiếu 14 hàm `assert*`:** 14 hàm khẳng định hình học (`assertCollinear`, `assertConcyclic`, ..., `assertInside`) bị rơi sang Nhóm `6`. Thực chất chúng kiểm tra điều kiện hình học có sai số `tol` và trả về `AssertResult` (cùng cặp với `isCollinear`, `isConcyclic`...), không phải `assertPayload` của serialization! |

---

### 2.2. `fastcalc.js` (`v2.0.0`) — `3a`: 12, `3b`: 22, `3c`: 0

| Nhóm | Số lượng | Danh sách hiện tại | Đánh giá Cú pháp & Phân loại |
|---|---:|---|---|
| **`3a. compute-metrics`** | 12 | `computeArea`, `computeAsymptotes`, `computeConcavity`, `computeContinuity`, `computeDifferentiability`, `computeDomain`, `computeLimit`, `computeSpecialPoints`, `computeSummary`, `computeSymmetry`, `computeValueTable`, `computeVariationTable` | **Lẫn cấp độ phức tạp:** `computeDomain`, `computeLimit`, `computeValueTable`, `computeSummary` là khảo sát cơ bản (`3a`); nhưng `computeAsymptotes`, `computeVariationTable`, `computeSpecialPoints`, `computeContinuity`, `computeDifferentiability`, `computeConcavity` là **phân tích giải tích chuyên sâu** (xứng đáng ở `3b`). Ngược lại, `computeArea` (diện tích phẳng) lại ở `3a` trong khi `computeArcLength`, `computeCentroid`, `computeSolid`, `computeSurfaceArea` (cùng tệp `measure.ts`) lại ở `3b`. |
| **`3b. compute-algorithms`** | 22 | `computeArcLength`, `computeCentroid`, `computeConic`, `computeCurveIntersections`, `computeCurvePath`, `computeInverse`, `computeKinematics`, `computeLineRelation`, `computeNormal`, `computeOptimum`, `computeParamCondition`, `computeParametricAnalysis`, `computeSolid`, `computeSurfaceArea`, `computeTangents`, `computeTaylor`, `integrate`, `querySolutionsAt`, `resolveEntityId`, `resolveRegisteredTheme`, `solveOde`, `solveOdeRk4` | **2 điểm sai:** <br>1. `resolveEntityId` (hàm helper nội bộ chuyển `Name \| CalcEntity` → `Name`) bị export ra root và rơi vào `3b` (fallback mặc định!). <br>2. `computeLineRelation` (quan hệ 2 đường thẳng) là phép đo/kiểm tra cơ bản (`3a`) hơn là giải thuật nặng. <br>3. Cú pháp tốt (`compute*`, `solve*`, `integrate`, `querySolutionsAt`). |
| **`3c. compute-predicates`** | 0 | *(trống)* | Thiếu vị từ top-level (dù thực tế thông tin boolean như `isContinuous`, `isDifferentiable` đang nằm trong object kết quả của `computeContinuity` / `computeDifferentiability`). |

---

### 2.3. `fastgraph.js` (`v2.1.0`) — `3a`: 6, `3b`: 20, `3c`: 2

| Nhóm | Số lượng | Danh sách hiện tại | Đánh giá Cú pháp & Phân loại |
|---|---:|---|---|
| **`3a. compute-metrics`** | 6 | `BigRatMath`, `detRationalMatrix`, `readProp`, `reduceCyclotomic`, `RESERVED_KEYWORDS`, `val` | **3 vấn đề:** <br>1. `RESERVED_KEYWORDS` là hằng số cấu hình/ngôn ngữ (thuộc `1` hoặc `internal`), không phải chỉ số tính toán `3a`. <br>2. `BigRatMath`, `detRationalMatrix`, `reduceCyclotomic` là tiện ích đại số chính xác hỗ trợ tính toán (tạm ổn ở `3a` hoặc `internal`). <br>3. `readProp` và `val` là tên ngắn cũn, không theo chuẩn `getValue`/`getProp` (`AGENTS.md`). |
| **`3b. compute-algorithms`** | 20 | `analyzeExtremal`, `analyzeGraph`, `analyzeLatticePolygon`, `analyzeTournament`, `colorGraph`, `computeConvexHull`, `computeFarey`, `computeGraphAlgebra`, `computeMaxFlow`, `dijkstra`, `DisjointSet`, `findBipartiteMatching`, `findMST`, `floydWarshall`, `MinHeap`, `MinstdPrng`, `solveEuler`, `solveGridTiling`, `solveHamilton`, `traverseGraph` | **2 vấn đề:** <br>1. `DisjointSet`, `MinHeap`, `MinstdPrng` là **cấu trúc dữ liệu / PRNG nội bộ** (thuộc `internal` hoặc `1`), không phải giải thuật đồ thị `3b`. <br>2. Trộn **5 kiểu đặt tên** cho giải thuật (`analyze*`, `compute*`, `find*`, `solve*`, `traverse*`, cộng tên trần `dijkstra`, `floydWarshall`, `colorGraph`). |
| **`3c. compute-predicates`** | 2 | `checkDegreeSequence`, `checkLandauSequence` | Có `check*`, nhưng **`verifyResultGraph`** (hàm kiểm chứng kết quả thuật toán trên đồ thị) đang bị xếp sang Nhóm `6`. |

---

### 2.4. `faststat.js` (`v1.0.0`) — `3a`: 42, `3b`: 45, `3c`: 0

| Nhóm | Số lượng | Danh sách hiện tại | Đánh giá Cú pháp & Phân loại |
|---|---:|---|---|
| **`3a. compute-metrics`** | 42 | `EPSILON`, `evaluateMathExpr`, 40 hàm `stat*` (`statN`, `statMin`, `statMax`, `statMean*`, `statMedian`, `statMode`, `statModalClass`, `statGeoMean`, `statHarmonicMean`, `statTrimmedMean`, `statVar*`, `statSD*`, `statStdDev`, `statIQR`, `statMAD`, `statRange`, `statCV`, `statSEM`, `statSkewness`, `statKurtosis`, `statSum*`, `statQuartile*`, `statDecile`, `statPercentile`, `statValAt`, `statGetRaw`, `statGetMetrics`) | **2 vấn đề:** <br>1. `EPSILON` là hằng số cấu hình (thuộc `1`), không phải chỉ số `3a`. <br>2. Toàn bộ dùng prefix `stat*` (di sản kiến trúc cũ), trong khi hàm mới thêm lại dùng `evaluateMathExpr`. |
| **`3b. compute-algorithms`** | 45 | `exprMean`, `exprMedian`, `exprQuartile`, `exprVarPop`, `statBinWidthAt`, `statCAGR`, `statCellAt`, `statChiSquare`, `statColTotal`, `statCovPop`, `statCovSample`, `statCramersV`, `statCumFreqAt`, `statCumFreqOf`, `statDensityAt`, `statExpected`, `statExpectedCellAt`, `statFreqAt`, `statFreqOf`, `statGroupCount`, `statGrowthAbs`, `statGrowthRate`, `statLabelAt`, `statLowerAt`, `statLowerFence`, `statOutlierBounds`, `statOutlierCount`, `statOutliers`, `statPearsonR`, `statPercentAt`, `statPredictY`, `statProbBetween`, `statProbEq`, `statProbGe`, `statProbGt`, `statProbLe`, `statProbLt`, `statRegIntercept`, `statRegSlope`, `statRelFreqAt`, `statRowTotal`, `statRSquared`, `statUpperAt`, `statUpperFence`, `topK` | **Phân loại lệch 14 hàm `3a` sang `3b`:** <br>Các hàm tra cứu/đếm cơ bản trên bảng (`statGroupCount`, `statRowTotal`, `statColTotal`, `statFreqAt`, `statFreqOf`, `statRelFreqAt`, `statCumFreqAt`, `statCumFreqOf`, `statDensityAt`, `statPercentAt`, `statLabelAt`, `statLowerAt`, `statUpperAt`, `statBinWidthAt`) và `exprMean`/`exprMedian`/`exprQuartile`/`exprVarPop` thực chất thuộc `3a`, bị rơi vào fallback `3b` do whitelist ở dòng 405 thiếu tên. Chỉ các hàm suy diễn/hồi quy/kiểm định/xác suất (`statChiSquare`, `statCramersV`, `statPearsonR`, `statRSquared`, `statRegSlope`, `statRegIntercept`, `statPredictY`, `statCov*`, `statOutlier*`, `stat*Fence`, `statProb*`, `statCAGR`, `statGrowth*`, `topK`) mới thực sự là `3b`. |
| **`3c. compute-predicates`** | 0 | *(trống)* | Các hàm kiểm tra dataset (`isValidDataset`, `isDatasetType`, `isCompatible`) nằm ở Nhóm `6`. |

---

## 3. Đề xuất Phương án Xử lý

### Lớp A — Sửa triệt để Bộ Phân loại `JSAtlas/scripts/sync-js-libraries.mjs` (Không phá vỡ API)
1. **Đưa các hằng số & cấu trúc dữ liệu không phải chỉ số/giải thuật về đúng chỗ:**
   - `EPSILON`, `RESERVED_KEYWORDS` → `config-context` (`1`).
   - `resolveEntityId`, `DisjointSet`, `MinHeap`, `MinstdPrng` → `internal` (hoặc `config-context` nếu giữ public).
2. **Đưa 14 hàm khẳng định hình học `assert*` của `fastgeo.js` và `verifyResultGraph` của `fastgraph.js` về `3c` (`compute-predicates`):**
   - Trong Nhóm 6 (`errors-serialization`), chỉ giữ `assertPayload` (`fastcalc`) và các hàm kiểm định/lỗi (`isFast*Error*`, `isValid*`, `isDatasetType`, `isCompatible`, `validate*`, `getNumber`, `reportDiagnostic`, `format*`).
   - Chuyển 14 `assert*` hình học (`assertCollinear`, `assertConcyclic`, `assertConcurrent`, `assertOrthogonal`, `assertTangent`, `assertParallel`, `assertMidpoint`, `assertEqualDistances`, `assertBisector`, `assertSupplementary`, `assertPower`, `assertEqualPower`, `assertBetween`, `assertInside`) và `verifyResultGraph` vào **`3c` (`compute-predicates`)**.
3. **Cân bằng lại ranh giới `3a` vs `3b` cho `fastcalc.js` và `faststat.js`:**
   - **`fastcalc.js`:** Đưa `computeLineRelation` về `3a`; đưa `computeAsymptotes`, `computeVariationTable`, `computeSpecialPoints`, `computeContinuity`, `computeDifferentiability`, `computeConcavity` sang `3b`; giữ `computeArea` cùng nhóm đo lường tích phân (`3b`) hoặc gom chung `computeArea` + `computeArcLength` + `computeCentroid` + `computeSolid` + `computeSurfaceArea` nhất quán ở `3b`.
   - **`faststat.js`:** Bổ sung `exprMean`, `exprMedian`, `exprQuartile`, `exprVarPop`, `statGroupCount`, `statRowTotal`, `statColTotal`, `statFreqAt`, `statFreqOf`, `statRelFreqAt`, `statCumFreqAt`, `statCumFreqOf`, `statDensityAt`, `statPercentAt`, `statLabelAt`, `statLowerAt`, `statUpperAt`, `statBinWidthAt` vào `3a` (`compute-metrics`).

### Lớp B — Dọn Public API & Chuẩn hóa Dài hạn (Tùy chọn)
1. **`fastcalc.js`:** Không re-export `resolveEntityId` khỏi `src/index.ts` (giữ nội bộ trong `src/core/factories.ts` & `src/core/compute.ts`) và build lại `api-surface.json` để loại bỏ `resolveRegisteredTheme` khỏi `./themes`.
2. **`fastgraph.js`:** Đánh dấu `DisjointSet`, `MinHeap`, `MinstdPrng`, `RESERVED_KEYWORDS` vào nhóm tiện ích nội bộ hoặc document rõ; giữ alias `getValue` bên cạnh `val` nếu muốn đồng bộ với `fastgeo.js`.
3. **`faststat.js`:** Giữ `stat*` làm bản sắc domain thống kê (đã rất nhất quán nội bộ: 70+ hàm `stat*`), chỉ bổ sung tài liệu giải thích quy ước `stat*` trong `AGENTS.md` (hoặc tạo alias `compute*` cho các hàm cốt lõi ở bản `v2.0.0` sau này nếu muốn).
