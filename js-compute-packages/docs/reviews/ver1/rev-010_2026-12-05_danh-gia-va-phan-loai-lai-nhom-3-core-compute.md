# Đánh giá Thực tế Nhóm `3. Tính toán, Giải thuật & Phân tích Lõi` & Đề xuất Phân loại Lại

**Mã tài liệu:** `rev-010`  
**Ngày lập:** 2026-12-05  
**Phạm vi:** `fastgeo`, `fastcalc`, `fastgraph`, `faststat` trên `JSAtlas`

---

## 1. Đánh giá Thẳng thắn Hiện trạng Nhóm 3

Hiện tại Nhóm 3 (`core-compute`) đang chứa số lượng lớn (`fastgeo: 72`, `fastcalc: 37`, `fastgraph: 36`, `faststat: 112`) vì hai nguyên nhân chính:

### Vấn đề 1 — Bị biến thành "thùng chứa mặc định" (Catch-all Fallback)
Trong `sync-js-libraries.mjs`, mọi biểu tượng không khớp các rule phía trên đều tự động rơi vào `core-compute`. Kết quả là có tới **30+ mục bị xếp nhầm vào Nhóm 3**:
- **Hàm vẽ nét & đồ họa (thuộc Nhóm 4 `graphics-drivers`):** `sketchCircle`, `sketchLine`, `sketchRect`, `generateHandHachure`, `generateWatercolorWash`, `THEME_COUNT` (`faststat`); `ctx.plot` (`fastcalc`); `ctx.project3D`, `getGlobalTheme`, `setGlobalTheme`, `getThemeStyle` (`fastgeo`).
- **Hàm biến đổi & quản lý trạng thái Context (thuộc Nhóm 2c `data-transform`):** `ctx.translate`, `ctx.rotate`, `ctx.reflect`, `ctx.homothety`, `ctx.invert`, `ctx.glideReflect`, `ctx.spiral`, `ctx.sweep`, `ctx.isThemesOn` (`fastgeo`); `ctx.purgePrefix`, `ctx.rename`, `ctx.resetAll`, `ctx.setDefaultMeta`, `ctx.withScope`, `transformLinear`, `transformMap`, `extractAxis`, `extractSeries`, `conditionalSlice`, `marginalize`, `convolveRV`, `center` (`faststat`); `ctx.register`, `transformGraph`, `encodePruferCode`, `fromPruferCode`, `graphFromPoints` (`fastgraph`).
- **Hàm định dạng, tuần tự hóa & chẩn đoán (thuộc Nhóm 6 `errors-serialization`):** `ctx.reportDiagnostic`, `ctx.format`, `ctx.valCheck` (`fastgeo`); `ctx.encodeAll`, `ctx.formatNumber` (`fastcalc`); `ctx.verifyResultGraph`, `formatProp` (`fastgraph`).
- **Tiện ích nội bộ:** `deepFreeze`, `mulberry32`, `hashElementKey` (`faststat`).

### Vấn đề 2 — Gộp chung 3 tầng tính toán khác nhau vào cùng 1 danh sách
Ngay cả sau khi dọn sạch các mục xếp nhầm, phần tính toán lõi (đặc biệt `faststat` với ~80 hàm `stat*` và `fastgeo` với ~55 hàm) vẫn trộn lẫn 3 loại thao tác:
1. **Tính giá trị đơn / chỉ số cơ bản / khảo sát nhanh** (`distance`, `angle`, `getDomain`, `statMean`, `statVar*`, `BigRatMath`).
2. **Giải thuật nâng cao / giải phương trình / tích phân / hồi quy / xác suất** (`dijkstra`, `colorGraph`, `getArea`, `getOde`, `solve`, `optimize`, `statRegSlope`, `statChiSquare`, `statProb*`).
3. **Kiểm tra điều kiện / vị từ boolean (`is*`, `check*`)** (`isCollinear`, `isTangent`, `isParallel`, `checkDegreeSequence`).

---

## 2. Đề xuất Phân loại Lại Nhóm 3 Thành `3a`, `3b`, `3c`

| Nhóm mới | Tên hiển thị đề xuất | Phạm vi & Ví dụ tiêu biểu |
| :--- | :--- | :--- |
| **`3a`** | `3a. Chỉ số, Thuộc tính & Khảo sát Cơ bản` | **Tính đại lượng cơ bản, thống kê mô tả, khảo sát hàm sơ cấp, truy xuất thuộc tính:**<br>• `fastgeo`: `ctx.distance`, `ctx.angle`, `ctx.power`, `ctx.tangentLength`, `ctx.polygonArea`, `ctx.polygonSignedArea`, `ctx.calc`, `ctx.num`, `ctx.val`, `ctx.valStrict`, `ctx.toBarycentric`, `ctx.typeOf`<br>• `fastcalc`: `ctx.getDomain`, `ctx.getAsymptotes`, `ctx.getSpecialPoints`, `ctx.getLimit`, `ctx.getContinuity`, `ctx.getDifferentiability`, `ctx.getConcavity`, `ctx.getSymmetry`, `ctx.getSummary`, `ctx.getValueTable`, `ctx.getVariationTable`, `ctx.piecewiseTable`, `ctx.variationModel`<br>• `fastgraph`: `BigRatMath`, `detRationalMatrix`, `reduceCyclotomic`, `val`, `readProp`, `ctx.getKind`, `RESERVED_KEYWORDS`<br>• `faststat`: `statN`, `statMin`, `statMax`, `statMean*`, `statMedian`, `statMode`, `statModalClass`, `statGeoMean`, `statHarmonicMean`, `statTrimmedMean`, `statVar*`, `statSD*`, `statStdDev`, `statVariance`, `statIQR`, `statMAD`, `statRange`, `statCV`, `statSEM`, `statSkewness`, `statKurtosis`, `statSum*`, `statQuartile*`, `statDecile`, `statPercentile*`, `statValAt`, `statGetRaw`, `statGetMetrics`, `ctx.count`, `ctx.getDefaultMeta`, `ctx.getType`, `EPSILON` |
| **`3b`** | `3b. Giải thuật, Giải tích & Suy diễn Nâng cao` | **Thuật toán đồ thị, tích phân/ODE/tiếp tuyến, giải hình học/tối ưu, hồi quy & xác suất:**<br>• `fastgeo`: `ctx.solve`, `ctx.optimize`, `ctx.sampleLocus`, `ctx.orthocenter`, `ctx.incenterAndContacts`, `ctx.bitangents`, `ctx.divideSegment`, `ctx.angleBisector*`, `ctx.radicalAxis`, `ctx.radicalCenter`, `ctx.homotheticCenter`, `ctx.homothetyCenter`, `ctx.similarityCenter`, `ctx.spiralCenter`, `ctx.polarLine`, `ctx.trilinearPolar`, `ctx.harmonicConjugate`, `ctx.isogonalConjugate`, `ctx.isotomicConjugate`, `ctx.cyclocevianConjugate`, `ctx.simsonLine`, `ctx.steinerLine`, `ctx.newtonLine`, `ctx.pascalLine`, `ctx.pappusLine`, `ctx.desarguesAxis`, `ctx.orthicAxis`, `ctx.lemoineAxis`, `ctx.mongeLine`, `ctx.drozFarnyLine`, `ctx.orthopole`, `ctx.haggeCircle`, `ctx.mixtilinearCircle`, `ctx.exMixtilinearCircle`<br>• `fastcalc`: `ctx.getArea`, `ctx.getSolid`, `ctx.getSurfaceArea`, `ctx.getArcLength`, `ctx.getCentroid`, `ctx.getRiemann`, `ctx.getTaylor`, `ctx.getOde*`, `ctx.getTangents`, `ctx.getNormal`, `ctx.getLineRelation`, `ctx.getOptimum`, `ctx.getCurveIntersections`, `ctx.getInverse`, `ctx.getCurvePath`, `ctx.getParamCondition`, `ctx.querySolutionsAt`, `ctx.getKinematics`, `ctx.getParametricAnalysis`, `ctx.getConic`<br>• `fastgraph`: `dijkstra`, `floydWarshall`, `findMST`, `findBipartiteMatching`, `computeMaxFlow`, `colorGraph`, `traverseGraph`, `solveEuler`, `solveHamilton`, `solveGridTiling`, `computeConvexHull`, `computeFarey`, `computeGraphAlgebra`, `analyze*`, `DisjointSet`, `MinHeap`, `MinstdPrng`<br>• `faststat`: `statCov*`, `statPearsonR`, `statRSquared`, `statRegSlope`, `statRegIntercept`, `statPredictY`, `statChiSquare`, `statCramersV`, `statExpected*`, `statProb*`, `statDensityAt`, `statFreq*`, `statRelFreq*`, `statCumFreq*`, `statBinWidthAt`, `statGroupCount`, `statLabelAt`, `statLower*`, `statUpper*`, `statOutlier*`, `statRowTotal`, `statColTotal`, `statCellAt`, `statCAGR`, `statGrowth*`, `evaluateMathExpr`, `expr*`, `topK` |
| **`3c`** | `3c. Kiểm tra Điều kiện & Vị từ` | **Hàm kiểm tra tính chất (`boolean`):**<br>• `fastgeo`: `ctx.isCollinear`, `ctx.isConcurrent`, `ctx.isConcyclic`, `ctx.isDefined`, `ctx.isInside`, `ctx.isParallel`, `ctx.isPerpendicular`, `ctx.isTangent`, `ctx.isType`<br>• `fastgraph`: `checkDegreeSequence`, `checkLandauSequence` |

### Các điều chỉnh đi kèm
- Trả các hàm vẽ nét (`sketch*`, `generate*`, `ctx.plot`, `ctx.project3D`) về **Nhóm 4 (`graphics-drivers`)**.
- Trả các hàm biến đổi/quản lý trạng thái (`translate`, `rotate`, `reflect`, `homothety`, `invert`, `transform*`, `ctx.purgePrefix`, `ctx.rename`, `ctx.resetAll`, `ctx.withScope`, `ctx.register`...) về **Nhóm 2c (`data-transform`)**.
- Trả các hàm định dạng/kiểm chứng (`ctx.format`, `ctx.formatNumber`, `ctx.encodeAll`, `ctx.reportDiagnostic`, `ctx.valCheck`, `ctx.verifyResultGraph`, `formatProp`) về **Nhóm 6 (`errors-serialization`)**.
