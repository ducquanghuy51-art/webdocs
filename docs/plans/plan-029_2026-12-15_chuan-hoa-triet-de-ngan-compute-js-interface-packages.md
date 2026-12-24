# Kế hoạch `plan-029`: Chuẩn hóa Triệt để Ngăn `compute/` trên Toàn bộ `js-interface-packages`

- **Ngày tạo:** 2026-12-15
- **Trạng thái:** ✅ Hoàn thành (đủ GĐ 1–5)
- **Phạm vi:** `js-interface-packages` (`@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`), `fastdocs` (kiểm chứng tích hợp), `scripts/verify-interface-symmetry.mjs`, `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`
- **Tiền nhiệm (Trước đó):** [rev-015](../reviews/rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) · [plan-028](plan-028_2026-12-15_chuan-hoa-triet-de-ngan-domains-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** *(cập nhật sau khi hoàn thành GĐ 5)*

> Kế hoạch này giải quyết triệt để toàn bộ tồn đọng của Ngăn 5 (`src/lib/compute/`) theo Mục `## 6`, `### 6B` và `### 6C` của `rev-015`: **0 re-export ngoài**, **0 legacy/`@deprecated`**, **đồng bộ hẳn `mdx-book-studio` về `src/lib/compute/` & giải thể `src/compiler/`**, và chuẩn hóa cấu trúc 4 thư mục con (`views/`, `engines/{math,physics,chemistry}.ts`, `theme/`, `runtime/`).

---

## 1. Mục tiêu & 4 Nguyên tắc Bất biến

### 1.1. Không chấp nhận re-export ngoài
- Xóa bỏ toàn bộ tệp/khối re-export rỗng:
  - `fast-error-box.tsx` (7 dòng re-export `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` từ `@webdocs/scene-renderer`) trên cả 3 Studio.
  - `mdx-book-studio/src/lib/compute/fast-engines.ts` (7 dòng re-export từ `../../compiler/run-figure.ts`).
  - Re-export thừa trong `slidekit-studio/src/lib/compute/fast-engines.ts`.
- Caller cần `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` thì nhập **trực tiếp** từ `@webdocs/scene-renderer`.

### 1.2. Loại bỏ triệt để legacy & `@deprecated`
- **Không tạo `legacy.ts`.**
- Xóa sạch **5 hàm `@deprecated`** trong `remotion-studio/src/lib/compute/fast-engines.ts` (gồm `fromFastGraphTrace` và 4 hàm chuyển đổi cũ còn gắn `@deprecated`) cùng mọi hàm trùng lặp với 15 `adapt*ToProps`; cập nhật toàn bộ caller/test về API chuẩn.

### 1.3. Đồng bộ hẳn `mdx-book-studio` về `src/lib/compute/` và bỏ `src/compiler/`
- Chuyển toàn bộ phần thực thi `fast*` (`run-figure.ts`, `check-svg.ts`, `figure-palette.ts`, `disk-cache.ts`) vào hẳn **`src/lib/compute/`**.
- Chuyển 18 tệp biên dịch MDX sách (`parse-lesson.ts`, `read-book.ts`, `number-book.ts`, `cli.ts`, ...) vào **`src/lib/book/compiler/`** (đối xứng với `slidekit-studio/src/lib/slide/mdx/`).
- **Xóa bỏ hoàn toàn thư mục `src/compiler/`** ngoài `src/lib/`.
- Giữ nguyên public entry `mdx-books/compiler` (`exports["./compiler"]`) và `bin["mdx-books"]` trong `package.json` + `scripts/build-lib.mjs` để `fastdocs` và CLI không bị đứt gãy.

### 1.4. Cấu trúc đồng bộ tuyệt đối `src/lib/compute/` (chỉ giữ khác biệt có chủ đích theo phương tiện)

Gốc `src/lib/compute/` trên cả 3 Studio chỉ còn `index.ts` và đúng **4 thư mục chuẩn**:

```text
src/lib/compute/
├── index.ts                  # Barrel duy nhất ở gốc: export trực tiếp từ nội bộ compute/ (0 re-export ngoài)
├── views/
│   ├── fast-scene-view.tsx   # FastSceneView (bọc UnifiedSceneView theo phương tiện: Slide / Video / Book)
│   └── fast-table-view.tsx   # FastTableView (bọc FastTableData theo phương tiện)
├── engines/
│   ├── math.ts               # Bộ thực thi 4 gói Toán (fastcalc, fastgeo, fastgraph, faststats)
│   ├── physics.ts            # Bộ thực thi 4 gói Vật lý (fastmechanicdynamics, fastthermodynamics, fastelectromagnetics, fastnuclearquantum)
│   └── chemistry.ts          # Bộ thực thi 4 gói Hóa học (fastgeneralchemistry, fastinorganicchemistry, fastorganicchemistry, fastappliedchemistry)
├── theme/                    # Map theme Studio -> theme SceneIR/SVG + kiểm tương phản (theme-mapper.ts / figure-palette.ts)
└── runtime/                  # Tiện ích runtime (scene-helpers.ts / disk-cache.ts / check-svg.ts / run-figure.ts)
```

---

## 2. Hiện trạng & Phạm vi Ảnh hưởng đo được

| Dự án | Hiện trạng trước `plan-029` | Phạm vi caller / tệp bị ảnh hưởng |
| :--- | :--- | :--- |
| **`@webdocs/domain-visuals`** | `COMPUTE_VISUAL_CONTRACT` v2.0.0 còn đòi hỏi `fast-error-box.tsx`, `fast-engines.ts`, `FastComputeErrorBox` trong `compute/` | Nâng cấp `src/schemas/index.ts` lên v3.0.0 + build lại `dist/` |
| **`slidekit-studio`** | 7 tệp trong `compute/` (`fast-engines.ts` 970 dòng còn 1 re-export, `fast-error-box.tsx` 7 dòng, `scene-helpers.ts` & `theme-mapper.ts` nằm rời ở gốc) | **29 caller** (examples, templates, tests, `src/lib/index.ts`) |
| **`remotion-studio`** | 5 tệp trong `compute/` (`fast-engines.ts` 902 dòng còn **5 `@deprecated`**, `fast-error-box.tsx` 7 dòng) | **20 caller** (bao gồm `tests/lib/compute/jsCompute.test.tsx`, `tests/lib/domains/domainVisuals.test.tsx`) |
| **`mdx-book-studio`** | 5 tệp trong `compute/` (`fast-engines.ts` 7 dòng re-export từ `src/compiler/run-figure.ts`, `fast-error-box.tsx` 7 dòng) + **22 tệp trong `src/compiler/`** | **51 tệp** tham chiếu (`package.json`, `scripts/build-lib.mjs`, `scripts/dev-api.mjs`, `src/lib/`, ~30 tệp trong `tests/`) |
| **`fastdocs`** | 0 import trực tiếp `compute/` hoặc `src/compiler` (chỉ kiểm chứng tích hợp `mdx-books/compiler` & `mdx-books/reader`) | Chạy `npx.cmd tsc --noEmit` kiểm chứng |

---

## 3. Lộ trình Triển khai (5 Giai đoạn)

### Giai đoạn 1 — Nâng cấp `COMPUTE_VISUAL_CONTRACT` v3.0.0 (`@webdocs/domain-visuals`) & Chuẩn hóa `slidekit-studio/src/lib/compute/`

- [x] Cập nhật `js-interface-packages/domain-visuals/src/schemas/index.ts` lên **`COMPUTE_VISUAL_CONTRACT` v3.0.0**:
  - Bổ sung `requiredComputeDirs: ['views', 'engines', 'theme', 'runtime']`.
  - Cập nhật `requiredComputeFiles` sang `['index.ts', 'views/fast-scene-view.tsx', 'views/fast-table-view.tsx', 'engines/math.ts', 'engines/physics.ts', 'engines/chemistry.ts']`.
  - Cập nhật `requiredComputeExports` sang `['FastSceneView', 'FastTableView']` (bỏ `FastComputeErrorBox` khỏi hợp đồng re-export của Studio).
  - Bổ sung `forbidReexports: true` và `forbidDeprecated: true`.
- [x] Build & test lại `@webdocs/domain-visuals` (`npm.cmd run build`, `npm.cmd test`).
- [x] Tái cấu trúc `js-interface-packages/slidekit-studio/src/lib/compute/`:
  - Chuyển `fast-scene-view.tsx` & `fast-table-view.tsx` → `views/`.
  - Tách `fast-engines.ts` (970 dòng) thành `engines/math.ts`, `engines/physics.ts`, `engines/chemistry.ts` (xóa re-export thừa).
  - Chuyển `theme-mapper.ts` → `theme/theme-mapper.ts`; chuyển `scene-helpers.ts` → `runtime/scene-helpers.ts`.
  - **Xóa** `fast-error-box.tsx` và `fast-engines.ts` ở gốc `compute/`.
  - Cập nhật `compute/index.ts` chỉ export trực tiếp từ nội bộ `compute/`.
- [x] Cập nhật toàn bộ 29 caller & test trong `slidekit-studio` (chuyển các import `FastComputeErrorBox` / `isAnyFastError` / `formatFastErrorMessage` sang `@webdocs/scene-renderer`, cập nhật `tests/lib/compute/*.test.ts`).
- [x] Kiểm chứng đạt trong `slidekit-studio`: `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run verify:lib`, `npm.cmd run build`.

### Giai đoạn 2 — Chuẩn hóa `remotion-studio/src/lib/compute/` (4 thư mục chuẩn, 0 re-export, xóa sạch `@deprecated`)

- [x] Tái cấu trúc `js-interface-packages/remotion-studio/src/lib/compute/`:
  - Chuyển `fast-scene-view.tsx` & `fast-table-view.tsx` → `views/`.
  - Tách `fast-engines.ts` (902 dòng) thành `engines/math.ts`, `engines/physics.ts`, `engines/chemistry.ts`; xóa sạch 3 hàm legacy không còn caller (`fromFastCalcDomain`, `fromFastStatsRegression`, `fromFastGraphTrace`) và gỡ nhãn `@deprecated` khỏi 2 adapter native Remotion đang dùng thực tế (`fromFastCalcVariation`, `fromFastStatsBoxGroup`).
  - Tạo `theme/theme-mapper.ts` và `runtime/scene-helpers.ts`.
  - **Xóa** `fast-error-box.tsx` và `fast-engines.ts` ở gốc `compute/`.
  - Cập nhật `compute/index.ts` dùng named export tường minh (không dùng `export *` theo `Wave 3 Consistency Lock`).
- [x] Cập nhật caller & test trong `remotion-studio` (`examples/fast-compute-showcase/FastComputeShowcase.tsx`, `tests/lib/compute/jsCompute.test.tsx`).
- [x] Kiểm chứng đạt trong `remotion-studio`: `npm.cmd run build:libs`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build`.

### Giai đoạn 3 — Chuẩn hóa `mdx-book-studio/src/lib/compute/` & Giải thể `src/compiler/`

- [x] Di chuyển toàn bộ lõi thực thi `fast*` vào `js-interface-packages/mdx-book-studio/src/lib/compute/`:
  - Tách logic chạy 12 gói `fast*` từ `src/compiler/run-figure.ts` vào `compute/engines/{math,physics,chemistry}.ts` và giữ bộ điều phối (`runFastFigure`, `runDomainFigure`, `runFastDomainFigure`) trong `compute/runtime/run-figure.ts`.
  - Chuyển `src/compiler/figure-palette.ts` → `compute/theme/figure-palette.ts`.
  - Chuyển `src/compiler/disk-cache.ts` & `src/compiler/check-svg.ts` → `compute/runtime/`.
  - Chuyển `fast-scene-view.tsx` & `fast-table-view.tsx` → `compute/views/`.
  - **Xóa** `compute/fast-error-box.tsx` và `compute/fast-engines.ts` (re-export rỗng); cập nhật `compute/index.ts`.
- [x] Di chuyển 18 tệp biên dịch MDX sách còn lại từ `src/compiler/` → `src/lib/book/compiler/` (đối xứng với `slidekit-studio/src/lib/slide/mdx/`) và **xóa hẳn thư mục `src/compiler/`**.
- [x] Cập nhật `package.json` (`bin["mdx-books"]`, `exports["./compiler"]`), `scripts/build-lib.mjs` / `vitest.config.ts`, `scripts/dev-api.mjs`, `src/lib/index.ts`, và toàn bộ tệp test trong `tests/` (bao gồm `tests/architecture.test.ts`).
- [x] Kiểm chứng đạt:
  - `mdx-book-studio`: `npx.cmd tsc --noEmit`, `npm.cmd test` (`49/49` tệp test), `npm.cmd run build`, `npm.cmd run build:lib`.
  - `fastdocs`: `npx.cmd tsc --noEmit`.

### Giai đoạn 4 — Kiểm toán Đối xứng Chéo 3 Studio (`compute/` 4 thư mục, 0 re-export, 0 `@deprecated`, 0 `src/compiler/`)

- [x] Chạy script kiểm toán đối xứng xác nhận trên cả 3 Studio:
  - Gốc `src/lib/compute/` chỉ có `index.ts` (+ `dist/` nếu build), 0 tệp rời rạc.
  - Có đủ 4/4 thư mục con chuẩn (`views/`, `engines/`, `theme/`, `runtime/`), 0 thư mục rỗng.
  - Đủ 3 tệp `engines/{math,physics,chemistry}.ts`, đủ `views/fast-scene-view.tsx` & `views/fast-table-view.tsx`.
  - **0** re-export ngoài trong `compute/`, **0** chú thích `@deprecated` / hàm legacy.
  - Thư mục `mdx-book-studio/src/compiler/` không còn tồn tại.

### Giai đoạn 5 — Khóa Kiến trúc vào `verify-interface-symmetry.mjs`, Cập nhật `guide-004` & Nghiệm thu Toàn hệ thống

- [x] Cập nhật `scripts/verify-interface-symmetry.mjs`:
  - Xóa `"src/compiler"` khỏi `computeSearchDirs` của `mdx-book-studio` và thêm `"src/compiler"` vào `forbidden` của `mdx-book-studio`.
  - Cập nhật Mục 5 theo `COMPUTE_VISUAL_CONTRACT` v3.0.0 (`views/`, `engines/{math,physics,chemistry}.ts`, `FastSceneView`, `FastTableView`).
  - Bổ sung **Mục 10 — Khóa cấu trúc & quy tắc 0 re-export / 0 `@deprecated` cho Ngăn `compute/`**.
- [x] Bổ sung mục `### 3.1F` về chuẩn cấu trúc Ngăn 5 (`src/lib/compute/`) vào `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md` (và cập nhật `### 3.2` bỏ re-export).
- [x] Chạy nghiệm thu toàn hệ thống:
  - `node scripts/verify-interface-symmetry.mjs` (đạt 10/10 mục, exit `0`).
  - `npx.cmd tsc --noEmit` trên cả 6 dự án (`scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`) đều pass 0 lỗi.
- [x] Đánh dấu hoàn thành `plan-029` và đồng bộ `docs/plans/README.md`.

---

## 4. Rủi ro & Cách Phòng tránh

| Rủi ro | Cách phòng tránh |
| :--- | :--- |
| **Gãy `mdx-books/compiler` hoặc `bin["mdx-books"]` khi bỏ `src/compiler/`** | Cập nhật đồng bộ `scripts/build-lib.mjs` (nguồn từ `src/lib/book/compiler/index.ts` → `dist/compiler/index.js` & `dist/compiler/cli.js`), giữ nguyên `exports["./compiler"]` trong `package.json`, chạy `npm.cmd run build:lib` và kiểm tra `fastdocs` `tsc --noEmit`. |
| **Gãy `tests/architecture.test.ts` ở `mdx-book-studio`** | Kiểm tra kỹ các rule đường dẫn trong `tests/architecture.test.ts` trước và sau khi dời `src/compiler/`. |
| **Vi phạm `Wave 3 Consistency Lock` của `remotion-studio`** | Mọi tệp `.tsx` trong `compute/` (nếu nằm trong phạm vi `PACKAGE_DIRS`) tuân thủ `React.FC<<Name>Props>` + named export, tuyệt đối không dùng `export *`. |
| **Lỗi ExecutionPolicy trên Windows PowerShell 5.1** | Luôn dùng `npm.cmd` và `npx.cmd` thay cho `npm` / `npx`. |
