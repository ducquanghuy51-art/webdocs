# Đánh giá Chuyển hẳn Cấu trúc `src/lib/` & Ngăn Đặc thù `slide` / `video` / `book` (`rev-008`)

- **Ngày:** 2026-12-14
- **Phạm vi:** `js-interface-packages` (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`), `fastdocs`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-007](rev-007_2026-12-14_khung-phan-loai-va-doi-chieu-kien-truc-js-interface-packages.md) · [plan-018](../plans/plan-018_2026-12-14_chuan-hoa-cau-truc-thu-muc-6-ngan-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [plan-019](../plans/plan-019_2026-12-14_chuyen-han-cau-truc-src-lib-va-ngan-dac-thu-slide-video-book.md)

---

## 1. Hai khoảng hở thiết kế sau `plan-018`

Sau khi hoàn thành `plan-018`, cả 3 gói `js-interface-packages` đã có 6 ngăn chức năng ở tầng bề mặt (`core`, `layouts`, `primitives`, `domains`, `compute`, `medium`), nhưng vẫn còn 2 bất nhất mang tính chuyển tiếp do giữ đường dẫn cũ để tương thích ngược:

1. **Gốc thư viện (`lib root`) chưa đồng bộ thành `src/lib/`:**
   - `slidekit-studio`: đặt lõi thư viện tại `src/slidekit/` (vẫn còn `src/engine/`, `src/slides/`, `src/mdx/`, `src/slide-kit/`).
   - `remotion-studio`: đặt lõi thư viện tại `src/libs/` (chia workspace `@lib/*` + còn `src/adapters/`, `src/examples/`).
   - `mdx-book-studio`: đặt lõi thư viện tại `src/reader/` (cùng với `src/core/`, `src/compiler/`, `src/server/`).
   - Hệ quả: `src/` vừa chứa mã thư viện vừa lẫn ứng dụng demo (`App.tsx`, `showcase/`, `books/`, `examples/`).

2. **Tên ngăn thứ 6 (`medium/`) còn trừu tượng, chưa phản ánh đúng đầu ra đặc thù & vị trí `themes`/`examples`:**
   - Ngăn thứ 6 hiện gọi chung là `medium/` thay vì tên đầu ra đặc thù của từng studio:
     - `slidekit-studio` → `src/lib/slide/` (deck, slide frame, presenter, transitions, `slide/themes`).
     - `remotion-studio` → `src/lib/video/` (timeline, camera, scene, audio, transitions, subtitle).
     - `mdx-book-studio` → `src/lib/book/` (toc, chapter, page-nav, search, annotations, `book/themes/{classic,modern,notebook}`).
   - `examples/` và `books/` cần tách rõ là dữ liệu mẫu / ứng dụng demo ở `src/app/` hoặc thư mục mẫu riêng, không nằm lẫn trong cây thư viện `src/lib/`.
   - Riêng `mdx-book-studio` giữ `src/compiler/` và `src/server/` ở cấp `src/` (không nhét vào `src/lib/`) vì đây là toolchain build/CLI & dev server chứ không phải runtime UI library.

---

## 2. Kiểm toán liên kết cứng (Hard-Coupling Audit) trước khi cắt hẳn đường dẫn cũ

| Dự án | Số import cũ cần dọn | Điểm neo kỹ thuật & cấu hình nhạy cảm | Tác động & rủi ro |
| --- | --- | --- | --- |
| `slidekit-studio` | **75** import (`engine/`, `slides/`, `mdx/`, `slide-kit`) | `domains.test.ts`, `slidekit-studio/AGENTS.md`, `vite.config.ts` / `tsconfig.json` | Rủi ro thấp nhất; toàn bộ nằm nội bộ `slidekit-studio`, không có consumer ngoài `webdocs`. |
| `mdx-book-studio` + `fastdocs` | **70** import (`reader/`, `core/`, `compiler/`) | `tests/architecture.test.ts` (khẳng định `["core", "compiler", "reader", "server"]`), `package.json` (`exports`: `./reader`, `./themes/*.css`, `build:lib`), `tsconfig.build.json` (`rootDir: "src"`, `outDir: "dist"`), `mdx-book-studio/AGENTS.md` §5 | `fastdocs` có **0** deep import vào nội bộ `mdx-books/*` (chỉ dùng public `mdx-books/reader` và `mdx-books/themes/*.css`), nên chỉ cần giữ/cập nhật `package.json` `exports` trỏ vào `dist/lib/book/themes/*.css` và `dist/lib/index.js` là `fastdocs` an toàn. |
| `remotion-studio` | **511** import (`@lib/`, `libs/`, `adapters/`, `examples/`) | `"workspaces": ["src/libs/*"]` trong `package.json`, `scripts/build-libs.mjs` (`LIBS_DIR = 'src/libs'`), `tsconfig.json`, `vite.config.ts`, `src/libs/__tests__/contracts.test.tsx`, `src/showcase/registry.tsx` (304 mục gắn `filePath`), `src/showcase/sourceAnalysis.ts`, `remotion-studio/AGENTS.md` | Rủi ro cao nhất về khối lượng; cần cập nhật đồng bộ alias `@lib/*` → `src/lib/*`, `build-libs.mjs`, `showcase/registry.tsx` và chạy `build:libs` + `typecheck` + `test`. |
| `webdocs/` | — | `scripts/verify-interface-symmetry.mjs` | Cần nâng cấp kiểm tra đối xứng sang chế độ **strict**: bắt buộc đúng `src/lib/{core,layouts,primitives,domains,compute,<slide|video|book>}` và cấm các thư mục chuyển tiếp cũ (`src/slidekit`, `src/libs`, `src/reader`, `src/adapters`, `src/lib/medium`). |

---

## 3. Lộ trình chuyển hẳn 4 đợt (Hard-Cutover Roadmap)

Để kiểm soát rủi ro hồi quy và tách bạch từng dự án (theo quy tắc hỏi/đồng ý khi chuyển dự án trong `AGENTS.md`), lộ trình cắt hẳn đường dẫn cũ được chia làm **4 đợt**:

1. **Đợt 1 (`slidekit-studio`):** Dựng `src/lib/{core,layouts,primitives,domains,compute,slide}`, di chuyển toàn bộ file từ `src/slidekit/`, `src/engine/`, `src/slides/`, `src/mdx/`, `src/slide-kit/` sang `src/lib/`, cập nhật 75 import, dọn sạch thư mục cũ, tách demo shell vào `src/app/`, cập nhật `domains.test.ts` & `slidekit-studio/AGENTS.md`.
2. **Đợt 2 (`mdx-book-studio` + kiểm chứng `fastdocs`):** Dựng `src/lib/{core,layouts,primitives,domains,compute,book}` (chuyển `themes/` vào `src/lib/book/themes/`), giữ `src/compiler/` & `src/server/` ở `src/`, cập nhật 70 import, cập nhật `package.json` (`exports`, `build:lib`) & `tests/architecture.test.ts` & `mdx-book-studio/AGENTS.md`, rebuild `dist/` và kiểm chứng `fastdocs` không gãy.
3. **Đợt 3 (`remotion-studio`):** Chuyển `src/libs/*` → `src/lib/*` và `medium/` → `video/`, dọn `src/adapters/` & `src/examples/` vào đúng ngăn (`src/lib/` hoặc `src/app/examples/`), cập nhật `"workspaces"` trong `package.json`, `scripts/build-libs.mjs`, `tsconfig.json`, `vite.config.ts`, `src/showcase/registry.tsx` (304 `filePath`), `contracts.test.tsx`, 511 import, và `remotion-studio/AGENTS.md`.
4. **Đợt 4 (`scripts/verify-interface-symmetry.mjs`):** Nâng cấp script kiểm tra đối xứng ở gốc lên chế độ **strict** (`src/lib/` + đúng ngăn `slide`/`video`/`book`, cấm tồn tại thư mục legacy) và chạy kiểm chứng toàn bộ 3 studio + `fastdocs`.
