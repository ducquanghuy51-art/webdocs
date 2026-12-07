# Báo cáo Triển khai Thực tế Wave 1 — Nền tảng Hợp đồng Chung (`*-ver-2`)

> **Mã tài liệu:** `rev-001` · **Ngày tạo:** `2026-12-05` · **Thư mục:** `docs/reviews/ver2/`  
> **Phạm vi:** Triển khai song song **Wave 1 (Khung & Hợp đồng nền)** cho cả 4 thư viện `fastcalc-ver-2`, `fastgeo-ver-2`, `fastgraph-ver-2`, `faststats-ver-2` theo đúng `AGENTS.md` (Mục 1–7) và bộ thiết kế `design-000` → `design-004`.

---

## 1. Kết quả Tổng quan & Kiểm định Thực thi

| Thư viện | Tên gói (`package.json`) | File `.ts` (`src/`) | File `.js` (`src/`) | Import `node:*` (`src/`) | Subpaths `dist/` | `npm run build` (`tsc`) | `npm test` (`node --test`) |
|---|---|---:|---:|---:|---:|---|---|
| **`fastcalc-ver-2`** | `fastcalc@2.0.0` | 13 | 0 | 0 | 8 / 8 (đủ `.js` + `.d.ts`) | Exit `0` (0 lỗi) | **6 / 6 passed** |
| **`fastgeo-ver-2`** | `fastgeo@2.0.0` | 13 | 0 | 0 | 8 / 8 (đủ `.js` + `.d.ts`) | Exit `0` (0 lỗi) | **6 / 6 passed** |
| **`fastgraph-ver-2`** | `fastgraph@2.0.0` | 13 | 0 | 0 | 8 / 8 (đủ `.js` + `.d.ts`) | Exit `0` (0 lỗi) | **6 / 6 passed** |
| **`faststats-ver-2`** | `faststats@2.0.0` | 13 | 0 | 0 | 8 / 8 (đủ `.js` + `.d.ts`) | Exit `0` (0 lỗi) | **6 / 6 passed** |

---

## 2. Danh sách Thành phần Đã Khởi tạo Đồng bộ 100%

Mỗi thư viện trong 4 thư mục `*-ver-2` đều có cấu trúc đồng nhất tuyệt đối:

1. **Cấu hình Đóng gói & TypeScript Strict:**
   - `package.json`: `"type": "module"`, `"sideEffects": false`, `0` runtime dependencies, đúng **8 subpaths** (`.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`).
   - `tsconfig.json`: `"strict": true`, `"noUncheckedIndexedAccess": true`, `"exactOptionalPropertyTypes": true`, `"declaration": true`, `"target": "ES2022"`, `"module": "NodeNext"`.
   - `tsconfig.test.json`: biên dịch riêng bộ kiểm thử `tests/*.ts` sang `dist-test/` mà không làm nhiễm `@types/node` vào `src/`.
2. **Hợp đồng Kiểu & Bất biến (`src/types/index.ts`, `src/internal/utils/freeze.ts`):**
   - `BaseEntity<K>` với `CoreEntityKind` đặc thù từng miền (`8` kinds cho `fastcalc`, `10` cho `fastgeo`, `4` cho `fastgraph`, `9` cho `faststats`).
   - `Payload<K, T>`, `MathValue`, `BigRat`, `AbortSignalLike`, `ContextStore<T>`, `ThemeSpec`, `SceneIR` (khung Wave 1), `Table`.
   - `deepFreeze<T>` đệ quy chống tham chiếu vòng qua `WeakSet`.
3. **Hệ thống Lỗi 12 mã & Validation Fail-Fast (`src/errors/index.ts`, `src/internal/validation/index.ts`):**
   - Bộ **12 mã lỗi chuẩn giống hệt nhau** (`INVALID_OPTION`, `INVALID_ID`, `MISSING_FIELD`, `NOT_FOUND`, `DUPLICATE_ID`, `WRONG_KIND`, `INVALID_INPUT`, `PARSE_ERROR`, `COMPUTATION_FAILED`, `LIMIT_EXCEEDED`, `ABORTED`, `IO_ERROR`).
   - Lớp `Fast<Pkg>Error` + `isFast<Pkg>Error` + `isFast<Pkg>ErrorCode`.
   - Pipeline 5 bước: `assertPlainObject`, `rejectUnknownKeys`, `validateId`, `validateEntityKind`, `validateFinite`, `validateRange`, `checkAborted`, `enforceLimit`.
4. **Kiến trúc Số học 2 tầng (`src/internal/math/index.ts`):**
   - Tầng Exact Rational (`BigRat`: `ratNormalize`, `ratParse`, `ratAdd`, `ratSub`, `ratMul`, `ratDiv`, `ratCompare`, `ratToNumber`, `ratToString`).
   - Tầng Stabilized IEEE-754: `kahanSum` (nâng cấp thuật toán Neumaier-Kahan xử lý chính xác cả trường hợp `|v| > |sum|` như `[1e16, 1, -1e16]`), `welfordStats` (ổn định phương sai trên dữ liệu lệch lớn `1e9 + [1, 2, 3]`), `toMathValue`.
5. **Cấu hình & Thin Context Store (`src/core/config.ts`, `src/core/context.ts`):**
   - `VERSION = '2.0.0'`, `VERSION_DATE = '2026-12-05'`, `requireVersion`, `configureGlobal`, `getGlobalSetup`.
   - `Fast<Pkg>Context` triển khai đúng **10 method chuẩn** (`register`, `set`, `get`, `has`, `delete`, `list`, `clear`, `clone`, `configure`, `getSettings`) + `createContext` + `defaultContext`.
6. **Hệ thống Theme Hợp nhất & WCAG (`src/themes/index.ts`):**
   - Đủ **12 preset chuẩn** (`sgk-vietnam` → `exam-universal`) với chung **10 slots** (`canvas`, `grid`, `axis`, `ink`, `primary`, `secondary`, `accent`, `highlight`, `muted`, `series`) và đủ **10 API**.
   - Đã kiểm định tự động **12/12 preset đạt `contrastRatio(ink, canvas) >= 4.5`** (WCAG AA).
7. **Serialization (`src/serialization/index.ts`) & Subpath Placeholders cho Wave 2:**
   - Đủ **4 hàm chuẩn**: `encodeJson` ↔ `decodeJson` (an toàn `BigInt`, `NaN`, `±Infinity`, có `schemaVersion: '2.0'` + kiểm tra khớp tên gói), `exportTable`, `exportDelimited` (RFC 4180).
   - Các placeholder typed sạch cho `./ir`, `./svg`, `./canvas` sẵn sàng cho Wave 2.

---

## 3. Ghi chú Kỹ thuật phát sinh & Đã xử lý trong Wave 1

1. **Narrowing của `assertPlainObject` dưới `exactOptionalPropertyTypes`:** Trong `src/internal/validation/index.ts`, việc khai báo `asserts value is Record<string, unknown>` làm TypeScript thu hẹp kiểu interface đã biết (`ContextOptions`, `TableOptions`) thành `{}` tại điểm gọi. Đã sửa thành `asserts value is object` và `rejectUnknownKeys(obj: object, ...)`, giữ nguyên 100% type safety mà không mất thông tin kiểu interface.
2. **Độ chính xác `kahanSum([1e16, 1, -1e16])`:** Công thức Kahan cổ điển mất phần dư `+1` khi `|v| > |sum|` ở bước cộng `-1e16`. Đã nâng cấp lên biến thể **Neumaier-Kahan**, cho kết quả chính xác `1` trong test `wave1-foundation.test.ts`.

---

## 4. Checklist Nghiệm thu Wave 1 (`AGENTS.md` Mục 7.8) & Sẵn sàng Wave 2

- [x] `AGENTS.md` đã bổ sung quy tắc báo cáo Wave vào `docs/reviews/ver2/`.
- [x] `src/` 100% `.ts` strict, `0` file `.js` trong `src/`, `0` dependencies, `"sideEffects": false`, `0` import `node:*` trong `src/`.
- [x] Cả 4 gói build sạch `dist/` (`.js` + `.d.ts` cho đủ 8 subpaths) và pass `24/24` subtest (`6/6` mỗi gói).
- [x] **Sẵn sàng chuyển sang Wave 2:** Triển khai đầy đủ `./ir` (`SceneIR`, `buildScene`, `createSceneBuilder`, `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels`), `./svg` (`SvgDriver`, `renderSvg`) và `./canvas` (`CanvasDriver`, `renderCanvas`).
