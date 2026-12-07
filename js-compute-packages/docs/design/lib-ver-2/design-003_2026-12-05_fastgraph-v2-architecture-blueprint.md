# Bản Thiết kế Kiến trúc Chuẩn mực `fastGraph` (Version 2 Unified Blueprint)

> **Mã tài liệu:** `design-003` · **Ngày tạo:** `2026-12-05` · **Thư mục:** `docs/design/lib-ver-2/`  
> **Chuẩn tham chiếu:** `AGENTS.md` (Mục 1–7) & Chuẩn Đồng nhất Tuyệt đối 4 Thư viện (`design-000`).

---

## Hồ sơ Định danh Chuẩn (Comparable Header Card)

| Thuộc tính | Giá trị chuẩn `fastGraph` (v2 Unified) |
| :--- | :--- |
| **`libId` / `packageName`** | `fastgraph` / `fastgraph.js` |
| **Miền nghiệp vụ (Domain)** | Lý thuyết Đồ thị (Euler/Hamilton/Dijkstra/Floyd-Warshall/MST/Max-Flow/Ghép cặp/Tô màu/Prüfer), Hình học Rời rạc (Bao lồi/Pick/Lát gạch/Farey) & Xuất bảng/đề thi |
| **Mô hình lập trình cốt lõi** | `Pure Functional + Thin Context Store` (`FastGraphContext` — chuẩn `ContextStore<T>` 10 method) |
| **Ngôn ngữ & Runtime** | 100% TypeScript `strict` + `noUncheckedIndexedAccess`, ESM-only, `"sideEffects": false`, `0` runtime deps, Browser/Node/Worker/SSR |
| **Ngân sách Public Runtime API** | **78** public runtime symbols *(gọn nhất hệ sinh thái, ngưỡng `60–110`)* |
| **Tầng lõi nội bộ (`src/internal/`)** | **14** modules kín (adjacency, degrees, `BigRat`, layout, parser, trace, uid, units, viewport, validation, limits, freeze) |
| **Subpath Exports (Chuẩn 8 cố định)** | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` |
| **Độ phủ Entity loại chính (`CoreEntityKind`)** | **4** kinds (`graph`, `point-set`, `lattice-polygon`, `grid`) kế thừa `BaseEntity<K>` |
| **Độ chính xác toán học** | Kiến trúc số học 2 tầng (`BigRat` nội bộ chính xác tuyệt đối cho trọng số, định thức, diện tích + Stabilized IEEE-754), đầu ra `number` / `MathValue` |

---

## S01. Định vị Miền bài toán & Phân tích Khoảng trống (`As-Is` → `To-Be v2`)

| # | Khía cạnh | Hiện trạng (`As-Is` v3.0.0) | Thiết kế Đồng nhất (`To-Be` v2 Unified) |
|---|---|---|---|
| 1 | **Subpaths (`./table`, `./exam` → `./serialization`, thêm `./ir`, `./types`)** | Có `./table`, `./exam`; thiếu `./ir`, `./serialization`, `./types`. | Đúng **8 subpaths chuẩn**; chuyển `buildScene` sang `./ir`, chuyển xuất bảng/đề thi sang `./serialization` (không tách subpath lẻ). |
| 2 | **Context Store thuần (`ContextStore<T>`)** | `FastGraphContext` chứa thêm `getKind` và `verifyResultGraph` (rò rỉ logic). | Đúng **10 method chuẩn**; đưa `verifyResultGraph` ra pure function ở `3c`, bỏ `getKind` dư thừa. |
| 3 | **Core Entity (`BaseEntity<K>`) & `fingerprint`** | `Graph` dùng `fingerprint` riêng, chưa đồng bộ với `point-set` / `lattice-polygon` / `grid`. | Định nghĩa **4 `GraphEntityKind`** trên `BaseEntity<K>`; chuyển `fingerprint` vào nội bộ hoặc cache key chuẩn. |
| 4 | **Kiến trúc Số học thống nhất** | Phơi `BigRatMath` bắt người dùng gọi `.toNumber()` thủ công; khác với 3 gói kia. | Giữ `BigRat` ở tầng nội bộ (hoặc tùy chọn `exact` trong `MathValue`), đầu ra chuẩn `number` / `MathValue` đồng bộ 4 gói (`BigRatMath` giữ hoặc tích hợp gọn vào `3a`). |
| 5 | **Hệ thống Lỗi 12 mã** | Các mã lỗi đặc thù tách rời (`NOT_A_TREE`, `NEGATIVE_CYCLE_DETECTED`...). | Chuẩn hóa **12 mã `FASTGRAPH_ERROR_CODES`** thống nhất toàn hệ sinh thái (chi tiết ở `details.reason`). |
| 6 | **IR & Chữ ký Render** | Kiểu `RenderScene`, có 6 hàm `build*Scene`, `renderCanvas(ctx, graph)` ngược tham số. | Kiểu chung `SceneIR`, gộp vào `buildScene` (nhận `step?: number`), thêm `createSceneBuilder`, chuẩn hóa `renderCanvas(sceneOrTarget, canvasOrCtx, opts?)`. |
| 7 | **Themes 12 Preset & Slots chuẩn** | Song song `THEMES` (12 preset) và `BUILTIN_STYLE_THEMES`; `defineTheme(spec)` 1 tham số. | Hợp nhất **1 bảng `THEMES`**, **12 preset**, **10 slots chuẩn**, `defineTheme(id, spec)` + WCAG AA. |
| 8 | **Serialization 4 hàm chuẩn** | Thiếu `encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`. | Đủ 4 hàm chuẩn trong `./serialization` (`BigRat`-safe JSON + RFC 4180 CSV) + bảng/đề thi ở `5c`. |

---

## S02. Ràng buộc Kỹ thuật & Bản đồ Subpath Exports (8 Subpaths Chuẩn)

- **TypeScript:** `"strict": true`, `"noUncheckedIndexedAccess": true`, `"exactOptionalPropertyTypes": true`, `"declaration": true`.
- **Đóng gói:** `"type": "module"`, `"sideEffects": false`, `dependencies: {}`, `0` import `node:*` trong `src/`.

```json
{
  "exports": {
    ".":               { "types": "./dist/index.d.ts",                "import": "./dist/index.js" },
    "./ir":            { "types": "./dist/ir/index.d.ts",             "import": "./dist/ir/index.js" },
    "./svg":           { "types": "./dist/drivers/svg/index.d.ts",    "import": "./dist/drivers/svg/index.js" },
    "./canvas":        { "types": "./dist/drivers/canvas/index.d.ts", "import": "./dist/drivers/canvas/index.js" },
    "./themes":        { "types": "./dist/themes/index.d.ts",         "import": "./dist/themes/index.js" },
    "./errors":        { "types": "./dist/errors/index.d.ts",         "import": "./dist/errors/index.js" },
    "./serialization": { "types": "./dist/serialization/index.d.ts",  "import": "./dist/serialization/index.js" },
    "./types":         { "types": "./dist/types/index.d.ts",          "import": "./dist/types/index.js" }
  }
}
```

---

## S03. Kiến trúc Thư mục & Phân lớp (`src/` vs `src/internal/`)

```text
fastgraph.js/
├── src/
│   ├── index.ts                      # Barrel thuần cho "." (0 logic)
│   ├── core/                         # config.ts, context.ts (10-method store), graph.ts, query.ts, kernel-ds.ts
│   ├── compute/                      # metrics.ts (3a), traversal.ts & structure.ts & discrete-geo.ts (3b), predicates.ts (3c)
│   ├── ir/                           # scene.ts (buildScene, createSceneBuilder), viewport.ts, interact.ts (hitTestScene, getSceneLatexLabels), layers.ts
│   ├── drivers/{svg,canvas}/         # SvgDriver, renderSvg, renderLatexOverlayHtml | CanvasDriver, renderCanvas
│   ├── themes/                       # 12 presets hợp nhất + 10 API chuẩn + WCAG AA
│   ├── errors/                       # FastGraphError, 12 FASTGRAPH_ERROR_CODES, isFastGraphError, isFastGraphErrorCode
│   ├── serialization/                # encodeJson, decodeJson, exportTable, exportDelimited + renderDegreeTable/Matrix/TraceTable/ProofBox/explainEuler/TrueFalse
│   ├── types/                        # BaseEntity, Payload, SceneIR, ThemeSpec, Options/Results
│   └── internal/                     # CẤM EXPORT — 14 modules kín (adjacency, degrees, parser, trace, layout/*, big-rat-core, validation, limits, freeze, uid)
└── tests/                            # 4 lớp .ts: accuracy + BigRat, errors (12 mã + AbortSignal), immutability (deepFreeze), drivers + WCAG
```

---

## S04. Mô hình Dữ liệu Bất biến, Số học & Thin Context Store

1. **`BaseEntity<K>` & `Payload<K, T>`:** Mọi thực thể và kết quả đi qua `deepFreeze()`:
   - `BaseEntity<K extends GraphEntityKind>`: `{ readonly kind: K; readonly id: string; readonly meta?: Record<string, unknown> }`.
   - **4 `GraphEntityKind`:** `'graph'`, `'point-set'`, `'lattice-polygon'`, `'grid'`. *(Các hàm `createGraphFromPoints` / `createGraphFromPrufer` ở `2b` trả về `kind: 'graph'`.)*
2. **Thin Context Store (`FastGraphContext`):** Đúng **10 method chuẩn** (`register`, `set`, `get`, `has`, `delete`, `list`, `clear`, `clone`, `configure`, `getSettings`).
3. **Kiến trúc Số học 2 tầng (`src/internal/`):** `BigRat` nội bộ cho trọng số/định thức/diện tích chính xác + Stabilized IEEE-754; đầu ra chuẩn `number` / `MathValue { value, exact?, display }`.

---

## S05. Danh mục Public API theo 7 Trụ cột — 17 Nhóm con (**78** Runtime Symbols)

| Trụ cột / Nhóm con | SL | Danh sách Symbol chuẩn | Subpath |
| :--- |---:| :--- | :--- |
| **`1` Cấu hình & Ngữ cảnh** | **12** | `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`, `FastGraphContext`, `RESERVED_KEYWORDS`, `DisjointSet`, `MinHeap`, `MinstdPrng` | `.` |
| **`2a` Khởi tạo dữ liệu lõi** | **1** | `createGraph` | `.` |
| **`2b` Dựng đối tượng đặc biệt** | **2** | `createGraphFromPoints`, `createGraphFromPrufer` | `.` |
| **`2c` Biến đổi bất biến** | **2** | `transformGraph`, `toPruferCode` | `.` |
| **`3a` Chỉ số & Đo lường** | **5** | `BigRatMath`, `computeDeterminant`, `computeCyclotomic`, `getValue`, `readProp` | `.` |
| **`3b` Giải thuật Đồ thị & Hình học rời rạc** | **17** | `analyzeGraph`, `analyzeExtremal`, `analyzeTournament`, `analyzeLatticePolygon`, `computeGraphAlgebra`, `computeConvexHull`, `computeFarey`, `computeMaxFlow`, `colorGraph`, `dijkstra`, `floydWarshall`, `solveBipartiteMatching`, `solveEuler`, `solveGridTiling`, `solveHamilton`, `solveMST`, `traverseGraph` | `.` |
| **`3c` Vị từ & Kiểm tra** | **3** | `checkDegreeSequence`, `checkLandauSequence`, `verifyResultGraph` | `.` |
| **`4a/4b/4c` Themes & WCAG** | **10** | `THEMES`, `THEME_IDS`, `getTheme` (`4a`) · `defineTheme`, `resolveTheme`, `withTheme` (`4b`) · `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars` (`4c`) | `./themes` |
| **`5a` SceneIR, Layers & Builder** | **6** | `buildScene` (`.`, `./ir`), `createSceneBuilder`, `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels` | `./ir` |
| **`5b` Render Đồ họa** | **5** | `SvgDriver`, `renderSvg`, `renderLatexOverlayHtml` (`./svg`) · `CanvasDriver`, `renderCanvas` (`./canvas`) | `./svg`, `./canvas` |
| **`5c` Serialization, Bảng & Đề thi** | **10** | `encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`, `renderDegreeTable`, `renderMatrix`, `renderTraceTable`, `renderProofBox`, `explainEuler`, `buildTrueFalseItems` *(gom render/format phụ vào options)* | `./serialization` |
| **`6` Lỗi & Định dạng** | **5** | `FASTGRAPH_ERROR_CODES`, `FastGraphError`, `isFastGraphError`, `isFastGraphErrorCode` (`./errors`), `formatProp` (`.`) | `./errors`, `.` |
| **`7a/7b/7c` Types** | — | `CreateGraphOptions`, `MSTOptions`, `Graph`, `SceneIR`, `ThemeSpec`, `Canvas2DContextLike`… | `./types` |

---

## S06. Validation Fail-Fast (5 Bước) & Bộ 12 Mã Lỗi Chuẩn (`./errors`)

1. **Pipeline 5 bước:** `assertPlainObject` → `rejectUnknownKeys` → `validateId` + `validateEntityKind` → `validateInputDomain` → `enforceLimits` + `signal?: AbortSignalLike`.
2. **12 mã `FASTGRAPH_ERROR_CODES` dùng chung 100% hệ sinh thái:**
   `INVALID_OPTION`, `INVALID_ID`, `MISSING_FIELD`, `NOT_FOUND`, `DUPLICATE_ID`, `WRONG_KIND`, `INVALID_INPUT`, `PARSE_ERROR`, `COMPUTATION_FAILED`, `LIMIT_EXCEEDED`, `ABORTED`, `IO_ERROR`.

---

## S07. Kiến trúc Đồ họa (`SceneIR` & 2 Driver Chuẩn)

- **`SceneIR` (`./ir`):** Một cấu trúc trung gian duy nhất (`kind: 'scene'`), `buildScene` phủ 100% 4 `GraphEntityKind` + mọi `Result` (kể cả chế độ `step` cho truy vết), `createSceneBuilder`, `hitTestScene`, `getSceneLatexLabels`.
- **Drivers (`./svg`, `./canvas`):** `renderSvg(sceneOrTarget, opts?)` & `renderCanvas(sceneOrTarget, canvasOrCtx, opts?)`.

---

## S08. Theme Hợp nhất (12 Presets, 1 Schema `slots`) & WCAG (`./themes`)

- **12 Preset chuẩn** và **10 Slots chuẩn duy nhất** (`canvas`, `grid`, `axis`, `ink`, `primary`, `secondary`, `accent`, `highlight`, `muted`, `series`) giống hệt 3 gói còn lại + kiểm định WCAG AA (`>= 4.5:1`).

---

## S09. Serialization, Bảng & Đề thi (`./serialization`)

- **4 hàm nền chuẩn:** `encodeJson(target)` ↔ `decodeJson(json)` (`BigRat`-safe), `exportTable(target, opts?)`, `exportDelimited(tableOrTarget, opts?)`.
- **Chuyên biệt đồ thị (`5c`):** `renderDegreeTable`, `renderMatrix`, `renderTraceTable`, `renderProofBox`, `explainEuler`, `buildTrueFalseItems`.

---

## S10. Kiểm thử 4 Lớp & Giới hạn Chống DoS

- 4 lớp `.ts`: Accuracy + `BigRat`, Error Contract (12 mã + `AbortSignal`), Deep Immutability (`Object.isFrozen`), Drivers (`Svg`/`Canvas` mock/`hitTestScene`/WCAG AA).
- Giới hạn DoS: `MAX_VERTICES = 2000`, `MAX_EDGES = 10000`, `MAX_HAMILTON_VERTICES = 20`, `MAX_GRID_CELLS = 64`.

---

## S11. Tài liệu hóa & MWE Mục 6 (`JSAtlas`)

- JSDoc 100% cho 78 symbols; `fastgraph-all.mjs` đạt **78/78** MWE độc nhất (`0` trùng, `0` stub, `0` uncalled; xuất `svg` highlight kết quả).

---

## S12. Bảng Chỉ số Đối chiếu So sánh (`Comparative Snapshot Row`)

| # | Chiều so sánh (Fixed Dimension) | Giá trị chuẩn `fastGraph` (v2 Unified) |
|---:| :--- | :--- |
| 1 | **Miền toán học** | Lý thuyết Đồ thị, Hình học Rời rạc (Bao lồi/Pick/Lát gạch/Farey) & Bảng/Đề thi |
| 2 | **Ngôn ngữ & Strictness** | 100% TypeScript `strict` + `noUncheckedIndexedAccess` |
| 3 | **Dependencies & Side Effects** | `0` runtime deps, `"sideEffects": false`, `0` import `node:*` |
| 4 | **Public Runtime Symbols** | `78` *(gọn nhất — ngưỡng `60–110`)* |
| 5 | **Internal Modules (`src/internal/`)** | `14` modules kín |
| 6 | **Subpath Exports (Chuẩn 8)** | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` |
| 7 | **Context Store (`ContextStore<T>`)** | `FastGraphContext` (đúng 10 method chuẩn: `register/set/get/has/delete/list/clear/clone/configure/getSettings`) |
| 8 | **Định danh thực thể chuẩn** | `id` (`/^[A-Za-z][A-Za-z0-9_-]*$/`, tránh `RESERVED_KEYWORDS`) trên `BaseEntity<K>` |
| 9 | **Core Entity Kinds (`CoreEntityKind`)** | `4` kinds (`graph`, `point-set`, `lattice-polygon`, `grid`) |
| 10 | **Tính bất biến (Immutability)** | 100% `BaseEntity<K>` + `Payload<K, T>` + `deepFreeze` đệ quy |
| 11 | **Kiến trúc Số học 2 tầng** | `BigRat` nội bộ + Stabilized IEEE-754; đầu ra thống nhất `number` / `MathValue` |
| 12 | **Validation Fail-Fast** | Pipeline 5 bước (`assertPlainObject` → `rejectUnknownKeys` → `validateId/Kind` → `validateDomain` → `enforceLimits` + `AbortSignalLike`) |
| 13 | **Hệ thống Lỗi (`./errors`)** | `FastGraphError`, bộ **12 mã** `FASTGRAPH_ERROR_CODES` chuẩn chung, `isFastGraphError`, `isFastGraphErrorCode` |
| 14 | **Kiến trúc Đồ họa (`./ir`)** | `SceneIR`, `buildScene` (phủ 100% 4 entity + `Result` + `step`), `createSceneBuilder`, `fitViewport`, `hitTestScene`, `getSceneLatexLabels` |
| 15 | **Fluent Builder** | `createSceneBuilder` tích hợp ngay trong `./ir` (không tách subpath lẻ) |
| 16 | **Drivers Đầu ra** | `SvgDriver`/`renderSvg`, `CanvasDriver`/`renderCanvas` (nhận cả `SceneIR` & `GraphEntity`) |
| 17 | **Themes & WCAG (`./themes`)** | 12 presets chung, 10 slots chung (`canvas..series`), 10 API chuẩn, WCAG AA |
| 18 | **Serialization & MWE Mục 6** | 4 hàm chuẩn (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `Degree/Matrix/Trace/Exam`; `78/78` MWE độc nhất |
