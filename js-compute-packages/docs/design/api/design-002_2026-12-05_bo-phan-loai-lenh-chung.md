# Bộ Phân loại Lệnh & API Chung cho Các Gói `JS-Compute Packages`

**Mã tài liệu:** `design-002`  
**Ngày lập:** 2026-12-05  
**Áp dụng cho:** `fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js` (và `JSAtlas`)

---

## 1. Mục tiêu

Thay vì phân nhóm rời rạc theo tên subpath `package.json` (dẫn đến nhóm `Root Entry (.)` chứa hàng trăm biểu tượng lẫn lộn giữa hàm tính toán, driver đồ họa và kiểu TypeScript), tài liệu này định nghĩa **bộ phân loại chung gồm 2 tầng + 7 nhóm chức năng thống nhất** áp dụng đồng bộ cho tất cả các gói trong hệ sinh thái.

---

## 2. Cấu trúc Phân cấp Chuẩn (2 Nhóm Lớn)

Mỗi gói trong `JS-Compute Packages` bắt buộc chia thành **2 nhóm lớn (`scope`)**:
1. **`public` — API Người dùng cuối (Public):** Chứa toàn bộ hàm, class, hằng số, driver và kiểu dữ liệu được export công khai qua `package.json` `exports`, phân vào **7 nhóm chức năng chuẩn** dưới đây.
2. **`internal` — Lõi Nội bộ (Internal):** Chứa toàn bộ module nằm trong `src/internal/` (không export công khai).

---

## 3. Bộ 7 Nhóm Chức năng Chung cho `public`

| STT | ID nhóm | Tên nhóm hiển thị | Phạm vi & Quy tắc nhận diện |
| :-: | :--- | :--- | :--- |
| **1** | `config-context` | `1. Cấu hình, Phiên bản & Ngữ cảnh` | Khởi tạo context/workspace/registry (`FastCalc`, `GeoWorkspace`, `createWorkspace`, `defaultWorkspace`, `FastStatsRegistry`), phiên bản (`VERSION*`, `requireVersion`), cấu hình toàn cục (`configureGlobal`, `getGlobalSetup`), metadata (`*Meta`, `initEmpty`), hằng số chuẩn (`DEFAULT_META`, `EPSILON`, `*_PER_INCH`, `RESERVED_KEYWORDS`). |
| **2** | `data-builders` | `2. Khởi tạo & Biến đổi Dữ liệu / Đối tượng` | Hàm tạo và biến đổi đối tượng/tập dữ liệu (`create*`, `new*`, `parse*`, `clone*`, `concat*`, `filter*`, `map*`, `merge*`, `slice*`, `sort*`, `rebin`, `discretize`, `expandToRaw`, `appendItems`, `normalize*`, `standardize`, `scaleMinMax`, `trim*`, `group*`, `zip*`, `addBranch`, `deleteFunction`, `clear`, `BigRatMath`, `point*`, `midpoint`, `polePoint`, `harmonicPoint`). |
| **3** | `core-compute` | `3. Tính toán, Giải thuật & Phân tích Lõi` | Hàm tính toán thuần, thuật toán đồ thị, giải tích, thống kê (`stat*`, `expr*`, `dijkstra`, `floydWarshall`, `find*`, `solve*`, `colorGraph`, `traverseGraph`, `analyze*`, `compute*`, `evaluate*`, `assert*`, `derive`, `getDomain`, `getAsymptotes`, `getSummary`, `conditionalSlice`, `convolveRV`, `marginalize`, `topK`, `center`, `mixColor`, các phép toán số học chính xác `add`/`sub`/`mul`/`div`/`neg`/`abs`/`cmp`/`toNumber`/`isSpecial`). |
| **4** | `graphics-drivers` | `4. Đồ họa, SceneIR & Driver (SVG / Canvas / TikZ / Codegen)` | Dựng scene trung gian (`SceneIR`, `build*Scene`, `buildLegend`, `*Layer`, `fitViewport`, `niceTicks`, `projectSolid`, `signTable`), các driver & renderer (`SvgDriver`, `CanvasDriver`, `TikzDriver`, `GeoFigure`, `createFigure`, `createCanvasRenderer`, `createProjector3D`, `render*`, `draw*`, `paint*`, `MountedSvgHandle`, `CanvasRenderer`), codegen & xuất dữ liệu (`toLatex`, `toTikZ`, `toTexMath`, `export*`, `hitTest*`, `extractScene*`, `toCssPixels`, `toViewportPoint`, `toPt`, `resolveGlue`). |
| **5** | `themes-styling` | `5. Giao diện, Theme & Tùy biến` | Định nghĩa, tra cứu, áp dụng theme và kiểm tra tương phản WCAG (`*Theme*`, `defineTheme`, `setTheme`, `setGlobalTheme`, `getGlobalTheme`, `getGeoTheme`, `getThemeStyle`, `BUILTIN_THEMES`, `GEO_THEMES`, `GEO_THEME_IDS`, `TIKZ_COLORS`, `contrastRatio`, `relativeLuminance`, `resolveContrastSafeColor`, `toGeoThemeCssVars`, `withStyleScope`). |
| **6** | `errors-serialization` | `6. Lỗi, Kiểm tra & Tuần tự hóa` | Lớp lỗi, mã lỗi (`*Error*`, `ERROR_*`, `TEX_CODE_TO_ERROR`, `FASTGRAPH_ERROR_CODES`, `isFast*Error*`), kiểm định (`validate*`, `isValid*`, `isCompatible`, `isDatasetType`, `assertPayload`, `isPayload`), tuần tự hóa & debug (`encodeJson`, `writeJson`, `serialize*`, `deserialize*`, `getNumber`, `debugDump`, `rebuildCache`). |
| **7** | `types-contracts` | `7. Kiểu dữ liệu & Hợp đồng TypeScript` | Toàn bộ `type` và `interface` (kể cả các kiểu `PascalCase` như `*Options`, `*Result`, `*Spec`, `*Input`, `*Policy`, `*Mode`, `*Dataset`, `*Node`, `*IR`, `*Cache`, `*Metrics`, `*Payload`, `*Warning`, `*Diagnostic`...) không thuộc 6 nhóm thực thi trên. |

---

## 4. Thứ tự Ưu tiên Phân loại (Deterministic Precedence)

Để một biểu tượng chỉ rơi vào **duy nhất 1 nhóm**, bộ phân loại (`classifyApiSymbol`) áp dụng thứ tự ưu tiên từ cụ thể đến tổng quát:
1. **`errors-serialization`** (lỗi, validation, serialization)
2. **`themes-styling`** (theme, màu sắc, WCAG contrast)
3. **`graphics-drivers`** (subpath `./svg`, `./canvas`, `./tikz`, `./draw`, `./drivers`, `./ir`, `./graphics`, `./codegen`, `./table`, `./exam` hoặc tên hàm/class dựng hình & xuất mã)
4. **`config-context`** (phiên bản, cấu hình, workspace/context/registry, metadata, hằng số vật lý/toán)
5. **`data-builders`** (khởi tạo, biến đổi cấu trúc dữ liệu/đối tượng)
6. **`core-compute`** (hàm/thuật toán tính toán thuần)
7. **`types-contracts`** (mọi `type` / `interface` hoặc `PascalCase` type contracts còn lại; nếu vẫn là `function` chưa khớp rule trên thì đưa về `core-compute`).
