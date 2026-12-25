# Kế hoạch Đồng bộ Toàn diện Vite & Cấu trúc Thư mục Gốc / Nội bộ `js-interface-packages` (`plan-020`)

- **Trạng thái:** ✅ Hoàn thành (5/5 GĐ)
- **Ngày tạo:** 2026-12-14
- **Phạm vi:** `js-interface-packages/{slidekit-studio, remotion-studio, mdx-book-studio}`, `fastdocs`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-009](../reviews/rev-009_2026-12-14_danh-gia-do-chuan-chinh-cau-truc-src-va-thu-muc-goc-js-interface-packages.md) · [plan-019](plan-019_2026-12-14_chuyen-han-cau-truc-src-lib-va-ngan-dac-thu-slide-video-book.md)
- **Kế nhiệm (Tiếp theo):** [rev-010](../reviews/rev-010_2026-12-14_tai-danh-gia-cau-truc-src-va-thu-muc-goc-js-interface-packages-sau-plan-020.md)

---

## Kiến trúc Đích Thống nhất (Unified Blueprint)

Sau khi hoàn thành `plan-020`, cả 3 studio (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`) sẽ **đồng bộ 100%** từ thư mục gốc, framework chạy preview (**Vite + React 19**), đến cấu trúc bên trong `src/lib/`:

```text
<studio>/
├── docs/                  # Tài liệu thiết kế, hướng dẫn nội bộ
├── scripts/               # Build & kiểm tra thư viện / dev middleware
├── examples/              # Dữ liệu mẫu & ví dụ hoàn chỉnh (tách khỏi src/)
├── tests/                 # Toàn bộ unit/contract/host tests tập trung
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── app/               # Ứng dụng Studio/Preview/Showcase (Vite + React)
│   └── lib/               # CHỈ gồm index.ts + đúng 6 ngăn (không file rời, không __tests__)
│       ├── index.ts
│       ├── core/
│       ├── layouts/
│       ├── primitives/
│       ├── domains/       # math/, physics/, chemistry/, charts/, code/
│       ├── compute/
│       └── <slide|video|book>/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── vitest.config.ts
├── package.json
└── AGENTS.md
```

*(Ghi chú riêng theo đặc thù công cụ: `mdx-book-studio` giữ thêm `src/schema/` — đổi tên từ `src/core/` để tránh trùng `src/lib/core/` — cùng `src/compiler/` và `src/server/` cho CLI/API xuất bản sách, đồng thời giữ nguyên public `exports` `./core`, `./compiler`, `./server`, `./reader`, `./lib`, `./themes/*.css` để `fastdocs` không gãy; `remotion-studio` giữ thêm `src/Root.tsx`, `src/index.ts`, `remotion.config.js` cho Remotion CLI/Player).*

---

## Giai đoạn 1: `slidekit-studio` — Chuẩn hóa `scripts/`, `examples/`, `tests/` & Dọn gốc ✅
- [x] **1.1.** Tạo `scripts/` (thêm `scripts/verify-lib.mjs` và `scripts/run-tests.mjs` kiểm tra export, typecheck & chạy test) để đồng bộ với 2 studio còn lại.
- [x] **1.2.** Chuyển dữ liệu mẫu từ `src/app/data/examples/` (5 thư mục bài giảng + compute/mdx) ra `examples/` ở gốc; cập nhật import trong `src/app/data/live-deck-registry.ts` và các bài test liên quan.
- [x] **1.3.** Tập trung toàn bộ **16 tệp `*.test.ts`** từ `src/app/` và `src/lib/` về thư mục `tests/` ở gốc; cập nhật `package.json` (`"test": "node scripts/run-tests.mjs"`, `"verify:lib": "node scripts/verify-lib.mjs"`).
- [x] **1.4.** Dọn tệp tàn dư template ở gốc (`bun.lock`, `metadata.json`) và cập nhật `slidekit-studio/AGENTS.md`.
- [x] **Kiểm chứng GĐ 1:** `node scripts/verify-lib.mjs`, toàn bộ 16 test trong `tests/` (`node scripts/run-tests.mjs`), và `vite build` đạt 100% PASS.

## Giai đoạn 2: `remotion-studio` — Làm sạch `src/lib/`, Gom `examples/` & `tests/` ✅
- [x] **2.1.** Tạo `src/lib/index.ts` (public barrel cho 6 ngăn của `remotion-studio`).
- [x] **2.2.** Gỡ import ngược từ `src/lib/video/index.ts` trỏ sang `../../app/examples/index` (chỉ giữ `timeline`, `stage`, `runtime` và video helpers trong `src/lib/video/`).
- [x] **2.3.** Di chuyển `src/app/examples/` (98 composition mẫu) ra `examples/` ở gốc; cập nhật `src/Root.tsx`, `src/App.tsx` (`import.meta.glob`), `src/app/showcase/registry.tsx` (`filePath` & `packageName: 'examples'`).
- [x] **2.4.** Di chuyển toàn bộ **10 tệp test** (`src/lib/__tests__/*`, `src/lib/domains/domainVisuals.test.tsx`, `src/lib/compute/jsCompute.test.tsx`, `src/app/showcase/*.test.ts`) về `tests/` ở gốc; thêm `vitest.config.ts`; xóa `src/lib/__tests__/`.
- [x] **2.5.** Gom `designs/` vào `docs/design/app-interface-concepts/`; đưa `out/` vào `.gitignore`; dọn `bun.lock`, `metadata.json`; cập nhật `remotion-studio/AGENTS.md`.
- [x] **Kiểm chứng GĐ 2:** `node scripts/build-libs.mjs`, `tsc --noEmit`, `vitest run`, và `vite build` đạt 100% PASS.

## Giai đoạn 3: `mdx-book-studio` (Phần 1) — Phân ngăn thật `src/lib/`, Đổi `src/core/` → `src/schema/`, Chuẩn hóa `examples/` & `tests/` ✅
- [x] **3.1.** Phân bổ toàn bộ **36 tệp dàn phẳng** ở gốc `src/lib/` vào đúng 6 ngăn (`core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `book/`), sao cho gốc `src/lib/` **chỉ còn duy nhất `index.ts`** + 6 thư mục ngăn.
- [x] **3.2.** Đổi tên `src/core/` → `src/schema/` để hết trùng tên với `src/lib/core/`; cập nhật import trong `src/compiler/`, `src/server/`, `src/lib/`, `tests/` và giữ nguyên `exports["./core"]` trong `package.json` trỏ tới `./dist/schema/index.js` để `fastdocs` tương thích 100%.
- [x] **3.3.** Chuẩn hóa thư mục ngoài `src/`:
  - Chuyển `books/` → `examples/books/`.
  - Chuyển `examples/host-next/` → `tests/host-next/` (cập nhật `"test:host": "node tests/host-next/run-test.mjs"`).
  - Tạo `scripts/build-lib.mjs` (thay cho one-liner inline trong `package.json`).
  - Cập nhật `tests/architecture.test.ts` (`["schema", "compiler", "lib", "server"]`), `tsconfig.build.json`, và `mdx-book-studio/AGENTS.md`.
- [x] **Kiểm chứng GĐ 3:** `npm run build:lib`, `vitest run --dir tests`, và `fastdocs` (`tsc --noEmit` + `vitest run`) đạt 100% PASS.

## Giai đoạn 4: `mdx-book-studio` (Phần 2) — Chuyển hẳn `demo/` (Next.js) sang Vite + React 19 (`src/app/`) ✅
- [x] **4.1.** Tạo cấu hình Vite chuẩn ở gốc `mdx-book-studio`: `index.html`, `vite.config.ts`, `tsconfig.json` (tách biệt với `tsconfig.build.json`), cập nhật `src/main.tsx`, `src/App.tsx`, `src/index.css`.
- [x] **4.2.** Chuyển API đọc thư viện & tài nguyên (`library`, `lesson`, `asset`, `media`, `simulation`, `preview`, `version`) thành Vite dev-server middleware tại `scripts/dev-api.mjs` gắn qua `configureServer`.
- [x] **4.3.** Chuyển giao diện & trang xem trước cùng `preview.css`, `reference/original-*.css`, `theme-choice.tsx`, `design-choice.ts` sang `src/app/` (`BookStudioApp.tsx`).
- [x] **4.4.** Xóa hoàn toàn thư mục `demo/`; gỡ phụ thuộc `next` khỏi `mdx-book-studio/package.json` (`devDependencies`), cập nhật scripts `"dev": "vite --port=3003 --host=0.0.0.0"`, `"build": "vite build"`, `"typecheck": "tsc --noEmit"`.
- [x] **4.5.** Kiểm chứng lại `fastdocs` (`tsc --noEmit` + `vitest run`) và `tests/package.test.ts`.
- [x] **Kiểm chứng GĐ 4:** `node scripts/build-lib.mjs`, `tsc --noEmit`, `vitest run` (10/10 tệp bị ảnh hưởng, 353/353 test), `vite build` trong `mdx-book-studio` và toàn bộ kiểm tra của `fastdocs` đạt 100% PASS.

## Giai đoạn 5: `scripts/verify-interface-symmetry.mjs` (Ultra-Strict) & Tổng nghiệm thu ✅
- [x] **5.1.** Nâng cấp `scripts/verify-interface-symmetry.mjs` kiểm tra thêm 3 lớp ràng buộc mới:
  1. **Cấu trúc gốc đồng bộ:** Cả 3 studio đều có `docs/`, `scripts/`, `examples/`, `tests/`, `index.html`, `vite.config.ts`, `tsconfig.json`, `vitest.config.ts` (riêng `slidekit-studio` dùng `tsx --test` qua `scripts/run-tests.mjs`).
  2. **Sạch đường dẫn cũ & dư thừa:** Cấm tồn tại `demo/`, `books/`, `designs/`, `bun.lock`, `metadata.json`, `src/core/`, `src/lib/__tests__/`, test trong `src/`, và cấm file `.ts`/`.tsx` rời nằm ở gốc `src/lib/` (ngoài `src/lib/index.ts`).
  3. **Bắt buộc `src/lib/index.ts`** tồn tại ở cả 3 studio.
- [x] **5.2.** Chạy `node scripts/verify-interface-symmetry.mjs` và chạy kiểm tra `tsc --noEmit` cho cả 3 studio + `fastdocs`.
- [x] **5.3.** Cập nhật trạng thái hoàn thành vào `plan-020` và `docs/plans/README.md`.
