# Bảng So sánh Đồng nhất Tuyệt đối 4 Thư viện `v2 Unified Blueprint`

> **Mã tài liệu:** `design-000` · **Ngày tạo:** `2026-12-05` · **Thư mục:** `docs/design/lib-ver-2/`  
> **Nguồn ghép 1-1:**
> - [design-001_2026-12-05_fastcalc-v2-architecture-blueprint.md](./design-001_2026-12-05_fastcalc-v2-architecture-blueprint.md)
> - [design-002_2026-12-05_fastgeo-v2-architecture-blueprint.md](./design-002_2026-12-05_fastgeo-v2-architecture-blueprint.md)
> - [design-003_2026-12-05_fastgraph-v2-architecture-blueprint.md](./design-003_2026-12-05_fastgraph-v2-architecture-blueprint.md)
> - [design-004_2026-12-05_faststats-v2-architecture-blueprint.md](./design-004_2026-12-05_faststats-v2-architecture-blueprint.md)

---

## 1. Bảng So sánh Toàn diện 18 Chiều Cốt lõi (Chuẩn Đồng nhất 100%)

| # | Chiều so sánh (Fixed Dimension) | `fastCalc` (`fastcalc.js`) | `fastGeo` (`fastgeo.js`) | `fastGraph` (`fastgraph.js`) | `fastStats` (`faststats.js`) |
|---:| :--- | :--- | :--- | :--- | :--- |
| 1 | **Miền toán học** | Giải tích 1 biến/tham số, Conic/Implicit/Polar, ODE, Bảng biến thiên | Hình học Euclid 2D, Olympic, Biến hình, Quỹ tích, Cực–Đối cực & 3D | Lý thuyết Đồ thị, Hình học Rời rạc (Bao lồi/Pick/Lát gạch/Farey) & Bảng/Đề thi | Thống kê mô tả (9 dataset), Biến ngẫu nhiên & Phân phối, Hồi quy, Chi-bình phương, Biểu đồ |
| 2 | **Ngôn ngữ & Strictness** | 100% TS `strict` + `noUncheckedIndexedAccess` | 100% TS `strict` + `noUncheckedIndexedAccess` | 100% TS `strict` + `noUncheckedIndexedAccess` | 100% TS `strict` + `noUncheckedIndexedAccess` |
| 3 | **Dependencies & Side Effects** | `0` deps, `"sideEffects": false`, `0` `node:*` | `0` deps, `"sideEffects": false`, `0` `node:*` | `0` deps, `"sideEffects": false`, `0` `node:*` | `0` deps, `"sideEffects": false`, `0` `node:*` |
| 4 | **Public Runtime Symbols** | **96** *(ngưỡng `60–110`)* | **88** *(tinh gọn từ `159`)* | **78** *(ngưỡng `60–110`)* | **95** *(tinh gọn từ `216`)* |
| 5 | **Internal Modules (`src/internal/`)** | **28** modules kín | **18** modules kín | **14** modules kín | **16** modules kín |
| 6 | **Subpath Exports (Đúng 8 chuẩn chung)** | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` |
| 7 | **Context Store (`ContextStore<T>`)** | `FastCalcContext` (đúng 10 method chuẩn) | `FastGeoContext` (đúng 10 method chuẩn) | `FastGraphContext` (đúng 10 method chuẩn) | `FastStatsContext` (đúng 10 method chuẩn) |
| 8 | **Định danh thực thể chuẩn** | `id` trên `BaseEntity<K>` | `id` trên `BaseEntity<K>` | `id` trên `BaseEntity<K>` | `id` trên `BaseEntity<K>` |
| 9 | **Core Entity Kinds (`CoreEntityKind`)** | **8** kinds (`function`, `piecewise`, `parametric`, `polar`, `implicit`, `conic`, `polyline`, `spline`) | **10** kinds (`point`, `line`, `circle`, `arc`, `sector`, `triangle`, `vector`, `conic`, `plane`, `sphere`) | **4** kinds (`graph`, `point-set`, `lattice-polygon`, `grid`) | **9** kinds (`raw`, `freq`, `grouped`, `categorical`, `bivariate`, `contingency`, `series`, `multi-series`, `rv`) |
| 10 | **Tính bất biến (Immutability)** | 100% `BaseEntity` + `Payload` + `deepFreeze` | 100% `BaseEntity` + `Payload` + `deepFreeze` | 100% `BaseEntity` + `Payload` + `deepFreeze` | 100% `BaseEntity` + `Payload` + `deepFreeze` |
| 11 | **Kiến trúc Số học 2 tầng** | `BigRat` nội bộ + Stabilized IEEE-754; đầu ra `number` / `MathValue` | `BigRat` nội bộ + Stabilized IEEE-754; đầu ra `number` / `MathValue` | `BigRat` nội bộ + Stabilized IEEE-754; đầu ra `number` / `MathValue` | `BigRat` nội bộ + Stabilized IEEE-754 (Welford/Kahan); đầu ra `number` / `MathValue` |
| 12 | **Validation Fail-Fast** | Pipeline 5 bước + `AbortSignalLike` | Pipeline 5 bước + `AbortSignalLike` | Pipeline 5 bước + `AbortSignalLike` | Pipeline 5 bước + `AbortSignalLike` |
| 13 | **Hệ thống Lỗi (`./errors`)** | `FastCalcError` + **12 mã** chung + `isFastCalcError` + `isFastCalcErrorCode` | `FastGeoError` + **12 mã** chung + `isFastGeoError` + `isFastGeoErrorCode` | `FastGraphError` + **12 mã** chung + `isFastGraphError` + `isFastGraphErrorCode` | `FastStatsError` + **12 mã** chung + `isFastStatsError` + `isFastStatsErrorCode` |
| 14 | **Kiến trúc Đồ họa (`./ir`)** | `SceneIR`, `buildScene` (phủ 100% entity), `createSceneBuilder`, `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels` | `SceneIR`, `buildScene` (phủ 100% entity), `createSceneBuilder` (`createFigure`), `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels` | `SceneIR`, `buildScene` (phủ 100% entity + step), `createSceneBuilder`, `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels` | `SceneIR`, `buildScene` (phủ 100% entity + 8 chart), `createSceneBuilder`, `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels` |
| 15 | **Fluent Builder** | `createSceneBuilder` trong `./ir` | `createSceneBuilder` (`createFigure`) trong `./ir` | `createSceneBuilder` trong `./ir` | `createSceneBuilder` trong `./ir` |
| 16 | **Drivers Đầu ra (`./svg`, `./canvas`)** | `SvgDriver`/`renderSvg`, `CanvasDriver`/`renderCanvas` | `SvgDriver`/`renderSvg`, `CanvasDriver`/`renderCanvas` | `SvgDriver`/`renderSvg`, `CanvasDriver`/`renderCanvas` | `SvgDriver`/`renderSvg`, `CanvasDriver`/`renderCanvas` |
| 17 | **Themes & WCAG (`./themes`)** | 12 presets chung, 10 slots chung, 10 API chuẩn, WCAG AA | 12 presets chung, 10 slots chung, 10 API chuẩn, WCAG AA | 12 presets chung, 10 slots chung, 10 API chuẩn, WCAG AA | 12 presets chung, 10 slots chung, 10 API chuẩn, WCAG AA |
| 18 | **Serialization & MWE Mục 6** | 4 hàm chuẩn (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `Variation/Sign`; `96/96` MWE độc nhất | 4 hàm chuẩn (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `Legend`; `88/88` MWE độc nhất | 4 hàm chuẩn (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `Table/Exam`; `78/78` MWE độc nhất | 4 hàm chuẩn (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `exportForPlotEngine`; `95/95` MWE độc nhất |

---

## 2. Bảng Phân bổ Public API theo 7 Trụ cột — 17 Nhóm con (`As-Is` → `To-Be v2`)

| Trụ cột / Nhóm con | `fastCalc` (`As-Is` → `v2`) | `fastGeo` (`As-Is` → `v2`) | `fastGraph` (`As-Is` → `v2`) | `fastStats` (`As-Is` → `v2`) |
| :--- | :---: | :---: | :---: | :---: |
| **`1` Cấu hình & Ngữ cảnh** | `8` → **`8`** | `8` → **`8`** | `12` → **`12`** | `13` → **`10`** |
| **`2a` Khởi tạo dữ liệu lõi** | `8` → **`8`** | `13` → **`10`** | `1` → **`1`** | `38` → **`10`** |
| **`2b` Đối tượng đặc biệt / Olympic / RV** | `4` → **`4`** | `44` → **`10`** | `2` → **`2`** | `10` → **`2`** |
| **`2c` Biến đổi bất biến** | `1` → **`1`** | `9` → **`6`** | `2` → **`2`** | `36` → **`12`** |
| **`3a` Chỉ số & Đo lường** | `7` → **`7`** | `13` → **`10`** | `5` → **`5`** | `57` → **`18`** |
| **`3b` Giải thuật & Suy diễn** | `25` → **`25`** | `7` → **`7`** | `17` → **`17`** | `26` → **`8`** |
| **`3c` Vị từ & Kiểm tra** | `0` → **`0`** | `24` → **`11`** | `3` → **`3`** | `0` → **`3`** |
| **`4a` Theme Presets** | `3` → **`3`** | `1` → **`3`** | `3` → **`3`** | `3` → **`3`** |
| **`4b` Tùy biến & Phạm vi Theme** | `3` → **`3`** | `3` → **`3`** | `3` → **`3`** | `3` → **`3`** |
| **`4c` Màu sắc & WCAG** | `4` → **`4`** | `4` → **`4`** | `4` → **`4`** | `4` → **`4`** |
| **`5a` SceneIR, Layers & Builder** | `22` → **`17`** | `24` → **`11`** | `8` → **`6`** | `5` → **`8`** |
| **`5b` Render Đồ họa** | `4` → **`4`** | `2` → **`4`** | `5` → **`5`** | `4` → **`4`** |
| **`5c` Serialization, Bảng & Xuất dữ liệu** | `5` → **`7`** | `2` → **`6`** | `9` → **`10`** | `5` → **`5`** |
| **`6` Lỗi & Định dạng** | `5` → **`5`** | `5` → **`5`** | `5` → **`5`** | `12` → **`5`** |
| **TỔNG PUBLIC RUNTIME SYMBOLS** | `99` → **`96`** | `159` → **`88`** | `79` → **`78`** | `216` → **`95`** |
| **TỔNG INTERNAL MODULES** | `28` → **`28`** | `1` → **`18`** | `9` → **`14`** | `5` → **`16`** |

---

## 3. Bộ Hợp đồng Đồng nhất Tuyệt đối (100% Identical Across All 4 Packages)

1. **8 Subpaths cố định:** `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.
2. **`ContextStore<T>` 10 method:** `register`, `set`, `get`, `has`, `delete`, `list`, `clear`, `clone`, `configure`, `getSettings`.
3. **`BaseEntity<K>` & `Payload<K, T>`:** Đóng băng sâu (`deepFreeze`) 100%, định danh qua `id`.
4. **Kiến trúc Số học 2 tầng:** `BigRat` nội bộ + Stabilized IEEE-754 (Kahan/Welford/`EPSILON`), đầu ra thống nhất `number` / `MathValue`.
5. **Pipeline Validation 5 bước:** `assertPlainObject` → `rejectUnknownKeys` → `validateId` + `validateEntityKind` → `validateInputDomain` → `enforceLimits` + `signal?: AbortSignalLike`.
6. **12 Mã lỗi chuẩn (`./errors`):** `INVALID_OPTION`, `INVALID_ID`, `MISSING_FIELD`, `NOT_FOUND`, `DUPLICATE_ID`, `WRONG_KIND`, `INVALID_INPUT`, `PARSE_ERROR`, `COMPUTATION_FAILED`, `LIMIT_EXCEEDED`, `ABORTED`, `IO_ERROR`.
7. **`SceneIR` & 2 Driver (`./ir`, `./svg`, `./canvas`):** `buildScene`, `createSceneBuilder`, `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels` + `SvgDriver`/`renderSvg` + `CanvasDriver`/`renderCanvas(sceneOrTarget, canvasOrCtx, opts?)`.
8. **12 Presets, 10 Slots & 10 API Themes (`./themes`) + 4 hàm Serialization (`./serialization`):** `encodeJson` ↔ `decodeJson`, `exportTable`, `exportDelimited`; kiểm định WCAG AA (`>= 4.5:1`) và 100% MWE độc nhất chuẩn Mục 6 `AGENTS.md`.
