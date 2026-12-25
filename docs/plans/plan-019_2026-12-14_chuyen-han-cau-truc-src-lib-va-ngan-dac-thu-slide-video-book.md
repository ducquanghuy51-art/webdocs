# Kế hoạch Chuyển hẳn Cấu trúc `src/lib/` & Ngăn Đặc thù `slide` / `video` / `book` (`plan-019`)

- **Trạng thái:** ✅ Hoàn thành (4/4 GĐ)
- **Ngày tạo:** 2026-12-14
- **Phạm vi:** `js-interface-packages/slidekit-studio`, `js-interface-packages/mdx-book-studio`, `fastdocs`, `js-interface-packages/remotion-studio`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-008](../reviews/rev-008_2026-12-14_danh-gia-chuyen-han-cau-truc-src-lib-khong-giu-duong-dan-cu.md) · [plan-018](plan-018_2026-12-14_chuan-hoa-cau-truc-thu-muc-6-ngan-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [rev-009](../reviews/rev-009_2026-12-14_danh-gia-do-chuan-chinh-cau-truc-src-va-thu-muc-goc-js-interface-packages.md)

---

## Mục tiêu & Nguyên tắc thực thi

1. **Chuẩn hóa tuyệt đối gốc thư viện `src/lib/`** trên cả 3 gói `js-interface-packages`, không giữ các đường dẫn chuyển tiếp cũ (`src/slidekit/`, `src/engine/`, `src/slides/`, `src/mdx/`, `src/slide-kit/`, `src/reader/`, `src/core/`, `src/libs/`, `src/adapters/`, `src/lib/medium/`).
2. **Định danh ngăn thứ 6 theo đúng đầu ra đặc thù:**
   - `slidekit-studio` → `src/lib/slide/`
   - `remotion-studio` → `src/lib/video/`
   - `mdx-book-studio` → `src/lib/book/` (gồm `src/lib/book/themes/{classic,modern,notebook}`)
3. **Tách bạch ứng dụng demo & dữ liệu mẫu** (`src/app/`, `examples/`, `books/`) khỏi cây thư viện `src/lib/`. Riêng `mdx-book-studio` giữ `src/compiler/` và `src/server/` ở cấp `src/`.
4. **Thực thi cuốn chiếu từng dự án** (tuân thủ `AGENTS.md` gốc khi chuyển dự án), xác minh test/build/typecheck xanh ở cuối mỗi giai đoạn.

---

## Giai đoạn 1: `slidekit-studio` — Cắt hẳn sang `src/lib/` + `slide/` ✅
- [x] **1.1.** Tạo cây `src/lib/{core,layouts,primitives,domains,compute,slide}` và di chuyển toàn bộ file từ `src/slidekit/*` sang tương ứng (`medium/` → `slide/`).
- [x] **1.2.** Hợp nhất hoặc di chuyển nốt mã thư viện còn sót trong `src/engine/`, `src/slides/`, `src/mdx/`, `src/slide-kit/` vào đúng 6 ngăn trong `src/lib/`; tách shell demo/viewer vào `src/app/`.
- [x] **1.3.** Cập nhật toàn bộ ~75 import nội bộ, `tsconfig.json`, `vite.config.ts`, `domains.test.ts` và `slidekit-studio/AGENTS.md`.
- [x] **1.4.** Xóa hoàn toàn các thư mục cũ (`src/slidekit/`, `src/engine/`, `src/slides/`, `src/mdx/`, `src/slide-kit/`).
- [x] **Kiểm chứng GĐ 1:** Chạy `npm test` và `npm run build` (hoặc `tsc --noEmit`) trong `js-interface-packages/slidekit-studio` đạt 100% PASS.

## Giai đoạn 2: `mdx-book-studio` + `fastdocs` — Cắt hẳn sang `src/lib/` + `book/` ✅
- [x] **2.1.** Tạo `src/lib/{core,layouts,primitives,domains,compute,book}` trong `mdx-book-studio`; chuyển toàn bộ mã runtime từ `src/reader/` và `src/core/` (nếu thuộc runtime library) vào `src/lib/`; chuyển `themes/{classic,modern,notebook}` vào `src/lib/book/themes/`. Giữ nguyên `src/compiler/` và `src/server/` ở cấp `src/`.
- [x] **2.2.** Cập nhật toàn bộ ~70 import nội bộ, `tsconfig.json`, `tsconfig.build.json`, `package.json` (`exports`: `./reader` và `./themes/*.css` trỏ tới output build mới từ `src/lib/book/themes/*.css`), `tests/architecture.test.ts`, và `mdx-book-studio/AGENTS.md` (§5).
- [x] **2.3.** Xóa hoàn toàn `src/reader/`, `src/core/` cũ (sau khi đã chuyển hết sang `src/lib/`).
- [x] **2.4.** Rebuild `mdx-book-studio` (`npm run build:lib`), kiểm tra `fastdocs` (0 deep import) vẫn resolve đúng `mdx-books/reader` và `mdx-books/themes/*.css`.
- [x] **Kiểm chứng GĐ 2:** Chạy test & build trong `mdx-book-studio` và build/check `fastdocs` đạt 100% PASS.

## Giai đoạn 3: `remotion-studio` — Cắt hẳn sang `src/lib/` + `video/` ✅
- [x] **3.1.** Di chuyển `src/libs/*` sang `src/lib/*` và đổi ngăn `medium/` → `video/`. Dọn `src/adapters/` vào đúng ngăn trong `src/lib/` và gom `src/examples/` vào `src/app/examples/` (tách khỏi cây thư viện).
- [x] **3.2.** Cập nhật `"workspaces": ["src/lib/*"]` trong `package.json`, `scripts/build-libs.mjs` (`LIBS_DIR = path.join(ROOT_DIR, 'src', 'lib')`), `tsconfig.json`, `vite.config.ts`.
- [x] **3.3.** Cập nhật toàn bộ ~511 import (`@lib/`, `libs/`, `adapters/`, `examples/`), `src/showcase/registry.tsx` (304 mục gắn `filePath`), `src/showcase/sourceAnalysis.ts`, `src/lib/__tests__/contracts.test.tsx`, và `remotion-studio/AGENTS.md`.
- [x] **3.4.** Xóa hoàn toàn các thư mục cũ (`src/libs/`, `src/adapters/`, `src/examples/` ở gốc `src/`).
- [x] **Kiểm chứng GĐ 3:** Chạy `npm run build:libs`, `npm run typecheck` (hoặc `tsc --noEmit`), và `npm test` trong `js-interface-packages/remotion-studio` đạt 100% PASS.

## Giai đoạn 4: `scripts/verify-interface-symmetry.mjs` — Strict Check & Tổng nghiệm thu ✅
- [x] **4.1.** Nâng cấp `scripts/verify-interface-symmetry.mjs` sang chế độ kiểm tra **strict**:
  - Bắt buộc tồn tại `src/lib/{core,layouts,primitives,domains,compute}` ở cả 3 studio.
  - Bắt buộc ngăn thứ 6 đúng tên: `src/lib/slide` (`slidekit-studio`), `src/lib/video` (`remotion-studio`), `src/lib/book` (`mdx-book-studio`).
  - Cấm tồn tại các thư mục legacy (`src/slidekit`, `src/libs`, `src/reader`, `src/adapters`, `src/lib/medium`, v.v.).
- [x] **4.2.** Chạy `node scripts/verify-interface-symmetry.mjs` và tổng kiểm tra test/build toàn bộ 3 studio + `fastdocs`.
- [x] **4.3.** Cập nhật trạng thái hoàn thành vào `plan-019` và `docs/plans/README.md`.
