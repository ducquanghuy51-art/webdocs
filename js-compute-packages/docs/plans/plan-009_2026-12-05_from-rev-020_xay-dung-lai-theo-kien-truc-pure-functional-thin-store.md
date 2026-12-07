# Kế hoạch Chi tiết Xây dựng lại 4 Thư viện theo Kiến trúc `Pure Functional + Thin Context Store` (Lựa chọn 1)

- **Ngày:** 2026-12-05
- **Tham chiếu:** `AGENTS.md` (Mục 3) & `docs/reviews/rev-020_2026-12-05_de-xuat-cac-lua-chon-thong-nhat-kien-truc-4-goi.md`
- **Phạm vi:** `fastgeo.js` (`v3.0.0`), `fastcalc.js` (`v2.0.0`), `fastgraph.js` (`v2.2.0`), `faststat.js` (`v1.1.0`), `JSAtlas`
- **Mục tiêu:** Đưa 100% cả 4 thư viện về **cùng một mô hình lập trình duy nhất (`Pure Functional + Thin Context Store`)**, xóa bỏ hoàn toàn sự pha trộn OOP `ctx.*` với Functional `create*`/`compute*`.

---

## 0. Bộ Quy chuẩn Kiến trúc Bắt buộc (Target Contract)

1. **Thin Context Store (`*Context`):**
   - Khởi tạo qua `createContext(options?)` (và `defaultContext`).
   - **Chỉ** cung cấp các phương thức quản lý kho & phạm vi: `set` / `register`, `get(id)`, `has(id)`, `delete(id)`, `clear()`, `list()`, `clone()`, `scope`/`setup` (tùy chọn).
   - **Không** đặt logic tạo đối tượng, biến đổi toán học hay giải thuật lên `ctx.*`.
2. **Khởi tạo (`create<Entity>`):**
   - 100% đối tượng được tạo qua pure factory top-level `create*` (nhận `id` thống nhất, trả về đối tượng bất biến `Object.freeze`).
3. **Biến đổi & Tính toán (`transform*`, `compute*`, `solve*`, `analyze*`, `is*`):**
   - 100% pure functions, không mutate đối tượng đầu vào.
   - `get*` chỉ dùng để đọc thuộc tính/cache có sẵn; mọi phép tính dùng `compute*`, `solve*`, `analyze*`, `eval*`; vị từ boolean dùng `is*`.
4. **Render Pipeline 2 bước (`buildScene` → `renderSvg` / `renderCanvas`):**
   - Chuẩn chung: `buildScene(target, opts)` → `renderSvg(sceneOrTarget, opts)` / `renderCanvas(ctx2d, sceneOrTarget, opts)` + `SvgDriver` & `CanvasDriver`.
5. **Lỗi (`./errors`) & Theme (`./themes`):**
   - `./errors`: `Fast<Pkg>Error`, `FAST<PKG>_ERROR_CODES`, `isFast<Pkg>Error`.
   - `./themes`: `THEMES`, `THEME_IDS`, `getTheme`, `defineTheme`, `resolveTheme`, `withTheme`, `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars`.

---

## Giai đoạn 1 — Chuẩn hóa `fastgraph.js` & `faststat.js` làm Gói Mẫu Tham chiếu

*(Hai gói này đã đạt ~95% chuẩn Lựa chọn 1, cần dọn nốt các điểm lệch nhỏ để đạt 100%)*

1. **`fastgraph.js`:**
   - Rà soát `FastGraphContext` (`src/core/store.ts`): giữ đúng 7 phương thức Store (`register`, `get`, `has`, `delete`, `clear`, `list`, `clone`); chuyển `ctx.verifyResultGraph` sang pure function `verifyResultGraph(result, graph)` ở top-level (`src/core/query.ts` / `src/index.ts`).
   - Chuẩn hóa `buildScene`, `renderSvg`, `renderCanvas` trên `./svg` và `./canvas` (đảm bảo tách bạch L6 presentation khỏi L0–L5 core).
   - Kiểm chứng: `npm run lint && npm run typecheck && npm test && npm run build`.

2. **`faststat.js`:**
   - Rà soát `FastStatContext` (`src/core/registry.ts`): giữ `set`, `get`, `has`, `delete`, `clear`, `list`, `clone`, `withScope` (loại bỏ hoặc tách các helper tính toán/cache phụ khỏi `ctx.*`).
   - Đảm bảo `createDataset` + toàn bộ `createRaw`/`createGrouped`/`createFreq`/`createRV` nhận optional `id` đồng nhất.
   - Kiểm chứng: `npm run lint && npm run typecheck && npm test && npm run build`.

---

## Giai đoạn 2 — Tái cấu trúc Toàn diện `fastcalc.js` → `Pure Functional + Thin Store` (`v2.0.0`)

1. **Thu gọn `FastCalcContext` (`src/core/fastcalc.ts` + `src/core/registry.ts`):**
   - `FastCalcContext` chỉ giữ Store & Settings: `set`, `get`, `has`, `delete`, `clear`, `list`, `clone`, `configure`.
   - Loại bỏ các method `ctx.new*` (`newFunction`, `newParametric`...) và `ctx.get*` tính toán (`getDomain`, `getOde`, `getRiemann`, `getTaylor`, `getSummary`...) khỏi `FastCalcContext` sau khi hoàn tất Bước 2.2–2.4.
2. **Đầy đủ Pure Factories (`src/core/factories.ts`):**
   - Bổ sung đủ 11 factory top-level chuẩn khóa `id`:
     `createFunction`, `createParametric`, `createPiecewise`, `createImplicit`, `createPolar`, `createConic`, `createSpline`, `createPolyline`, `createComposite`, `createTransform`, `createAccumulation`, cùng `addBranch`.
3. **Đầy đủ Pure Analysis & Calculus (`src/analysis/*.ts` → export từ `src/index.ts`):**
   - Tách toàn bộ phép tính ra khỏi `FastCalcContext` thành pure functions:
     `computeDomain`, `computeSummary`, `computeLimit`, `computeAsymptotes`, `computeContinuity`, `computeDifferentiability`, `computeConcavity`, `computeSymmetry`, `computeSpecialPoints`, `computeValueTable`, `computeVariationTable`, `computeTaylor`, `computeArcLength`, `computeArea`, `computeCentroid`, `computeTangents`, `computeNormal`, `computeOptimum`, `integrate`, `solveOde`, `solveOdeRk4`, `deriveFunction`, `evaluateAt`.
4. **Pure Graphics & Render (`src/graphics/*`, `src/drivers/svg/*`, `src/drivers/canvas/*`):**
   - Chuẩn hóa `buildScene(target, opts)` → `renderSvg(sceneOrTarget, opts)` / `renderCanvas(ctx2d, sceneOrTarget, opts)`.
5. **Migration Tests & Examples (`fastcalc.js/tests/**`, `examples/**`):**
   - Chuyển toàn bộ 102+ tests sang gọi pure functions + `FastCalcContext` Store.
   - Nâng `version` lên `2.0.0` và chạy `biome check`, `tsc --noEmit`, `npm test`, `npm run build`.

---

## Giai đoạn 3 — Tái cấu trúc Toàn diện `fastgeo.js` → `Pure Functional + Thin Store` (`v3.0.0`)

1. **Thu gọn `FastGeoContext` (`src/core/workspace.js`):**
   - `FastGeoContext` chỉ giữ Store & Scope: `set`/`register`, `get`, `has`, `delete`, `clear`, `list`, `clone`, `setup`, `pushSetup`, `popSetup`, `withSetup`, `scope`, `beginScope`, `endScope`, `setSeed`.
   - Tách toàn bộ logic dựng hình, biến hình, tính toán và vị từ ra pure functions (nhận trực tiếp object/handle hoặc `(ref, ctx)`).
2. **Đầy đủ Pure Factories (`2a` & `2b` — `src/core/factories.js`):**
   - Nguyên thủy `2a`: `createPoint`, `createVector`, `createLine`, `createPlane`, `createCircle`, `createSphere`, `createTriangle`, `createConic`, `createEllipse`, `createHyperbola`, `createParabola`, `createArc`, `createSector`.
   - Dựng hình đặc biệt `2b`: `createMidpoint`, `createCircumcenter`, `createOrthocenter`, `createIncenter`, `createCentroid`, `createGergonnePoint`, `createNagelPoint`, `createMiquelPoint`, `createHarmonicPoint`, `createPerpendicularLine`, `createPointReflect`...
3. **Đầy đủ Pure Transform, Compute & Predicates (`2c`, `3a`, `3b`, `3c`):**
   - Biến đổi `2c`: `transformGeo`, `translate`, `rotate`, `reflect`, `homothety`, `invert`, `glideReflect`.
   - Tính toán `3a/3b`: `computeDistance`, `computeAngle`, `computeArea`, `computePolygonArea`, `computePower`, `computeTangentLength`, `solveGeo`, `optimizeGeo`, `sampleLocus`, `computeRadicalAxis`, `computeSimsonLine`...
   - Vị từ `3c`: `isCollinear`, `isConcurrent`, `isConcyclic`, `isInside`, `isParallel`, `isPerpendicular`, `isTangent`, `isDefined`.
4. **Pure Render Pipeline (`./draw`, `./svg`, `./canvas`):**
   - `buildScene(targetOrFigure, opts)` → `renderSvg(sceneOrTarget, opts)` / `renderCanvas(ctx2d, sceneOrTarget, opts)` + `SvgDriver`, `CanvasDriver`, `GeoFigure`.
5. **Migration Tests, Types & Examples (`fastgeo.js/tests/**`, `src/types/index.d.ts`):**
   - Cập nhật `src/types/index.d.ts` khớp 100% runtime; chuyển toàn bộ 224 tests sang API Pure Functional + Thin Store.
   - Nâng `version` lên `3.0.0` và chạy `lint-boundary.mjs`, `npm test`, `npm run build`.

---

## Giai đoạn 4 — Đồng bộ `JSAtlas`, `api-surface.json` & Tài liệu Người dùng

1. Cập nhật `docs/reference/api-surface.json` cho cả 4 gói phản ánh đúng public API mới.
2. Cập nhật `README.md` và `docs/01..08` trong từng gói (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`) theo đúng cú pháp `Pure Functional + Thin Context Store` để tương thích `docs-portal/`.
3. Cập nhật `JSAtlas/scripts/sync-js-libraries.mjs`, `mwe-registry/*.mjs`, và `mwe-generator.mjs`:
   - Phân loại sạch 100% API theo 7 Trụ cột / 17 Nhóm.
   - 100% MWE sử dụng cú pháp chuẩn mới (`create*` + `compute*`/`solve*` + `buildScene` → `renderSvg`).

---

## Giai đoạn 5 — Kiểm chứng Toàn diện Workspace & Đóng gói

1. Chạy `npm run verify:all` (`verify-structure.mjs`, `lint:all`, `test:all`, `build:all`) — yêu cầu **0 lỗi, 0 fail**.
2. Chạy `npm run verify:pkg:all` (`publint --strict && attw --pack --profile esm-only && size-limit`) trên cả 4 gói — yêu cầu **0 lỗi exports/types**.
3. Chạy `npm run atlas:verify` và `npm run atlas:build` — yêu cầu **100% MWE pass, 0 stub `typeof`, Vite build thành công**.
