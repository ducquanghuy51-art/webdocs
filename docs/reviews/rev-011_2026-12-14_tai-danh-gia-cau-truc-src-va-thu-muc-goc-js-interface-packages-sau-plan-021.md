# Tái đánh giá Cấu trúc `src/` & Thư mục gốc `js-interface-packages` sau `plan-021` (`rev-011`)

- **Ngày:** 2026-12-14
- **Phạm vi:** Toàn bộ 5 gói trong `js-interface-packages/` (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `scene-renderer`, `domain-visuals`)
- **Tiền nhiệm (Trước đó):** [rev-010](rev-010_2026-12-14_tai-danh-gia-cau-truc-src-va-thu-muc-goc-js-interface-packages-sau-plan-020.md) · [plan-021](../plans/plan-021_2026-12-14_don-sach-artifact-cuc-bo-va-tach-test-2-goi-loi-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [rev-012](rev-012_2026-12-14_danh-gia-toan-dien-component-va-lech-pha-js-compute-trong-js-interface-packages.md)

---

## 1. Cấu trúc thực tế bên trong `src/` của từng thư viện

Sau `plan-021`, **5/5 gói** đều sạch hoàn toàn tệp test trong `src/` (`0` tệp `*.test.*`).

### 1.1. Ba Studio (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`)

Cả 3 Studio đều dùng chung bộ khung Vite + React 19 và chuẩn thư viện 6 ngăn:
- Entry & ứng dụng Studio: `src/App.tsx`, `src/main.tsx`, `src/index.css`, `src/app/`.
- Thư viện `src/lib/`: **chỉ gồm duy nhất `src/lib/index.ts` + đúng 6 ngăn** (`core`, `layouts`, `primitives`, `domains`, `compute`, và `<slide|video|book>`).

| Gói | Cây `src/` thực tế | Khác biệt chuyên biệt (có chủ đích) |
| --- | --- | --- |
| **`slidekit-studio/src/`** | `App.tsx`, `main.tsx`, `index.css`, `app/` (`CatalogApp.tsx`, `components/`, `data/`), `lib/` (`index.ts`, `core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `slide/`) | Chuẩn tối giản, không có phần ngoài `app/` và `lib/`. |
| **`remotion-studio/src/`** | `App.tsx`, `main.tsx`, `index.css`, **`Root.tsx`**, **`index.ts`**, `app/` (`showcase/`), `lib/` (`index.ts`, `core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `video/`) | Có thêm `Root.tsx` + `index.ts` (`registerRoot`) bắt buộc theo chuẩn **Remotion CLI** để đăng ký Composition render video. |
| **`mdx-book-studio/src/`** | `App.tsx`, `main.tsx`, `index.css`, `app/` (`BookStudioApp.tsx`, `components/`, `lib/`, `reference/`, `preview.css`), `lib/` (`index.ts`, `core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `book/`), **`schema/`**, **`compiler/`**, **`server/`** | Có thêm 3 phần hệ thống sách (`schema/`, `compiler/`, `server/`) phục vụ biên dịch `.mdx`, CLI `mdx-books` và cổng đọc `fastdocs`. |

### 1.2. Hai gói lõi dùng chung (`scene-renderer`, `domain-visuals`)

Hai gói này là **thư viện thuần (headless/NPM packages)**, không có ứng dụng Vite Studio (`src/app/`):
- **`scene-renderer/src/`:** 8 file mã nguồn (`UnifiedSceneView.tsx`, `hit-test.ts`, `latex-overlay.ts`, `playback.ts`, `theme-bridge.ts`, `types.ts`, `viewport.ts`, `index.ts`).
- **`domain-visuals/src/`:** 7 thư mục chuyên biệt (`adapters/`, `schemas/`, `math/`, `physics/`, `chemistry/`, `code/`, `charts/`) + `index.ts`, `math-label.tsx`, `theme.ts`.

---

## 2. Các thư mục NGOÀI `src/` — Ý nghĩa và sự khác nhau

| Nhóm gói | Thư mục ngoài `src/` thực tế (trừ `node_modules/`, `.git/`) | Ý nghĩa & Khác biệt |
| --- | --- | --- |
| **`slidekit-studio`** | `dist/`, `docs/`, `examples/`, `scripts/`, `tests/` | **Đạt chuẩn 100% (5 thư mục chuẩn ngoài `src/`).** |
| **`remotion-studio`** | `dist/`, `docs/`, `examples/`, `scripts/`, `tests/` | **Đạt chuẩn 100%, khớp y hệt `slidekit-studio`** (đã xóa `out/`). |
| **`mdx-book-studio`** | `dist/`, `docs/`, `examples/`, `scripts/`, `tests/`, **`dist-app/`**, **`.claude/`** | Có đủ 5 thư mục chuẩn như 2 studio trên (đã xóa `.pack/`, `.mdx-books/`). Chỉ khác 2 thư mục gitignored: **`dist-app/`** (tách output build UI Vite khỏi `dist/` thư viện `mdx-books`) và **`.claude/`** (cấu hình IDE cục bộ của Claude Code). |
| **`scene-renderer`** | `dist/`, `tests/` | **Khớp 100% với `domain-visuals`** (gói lõi thuần: chỉ `dist/`, `src/`, `tests/`). |
| **`domain-visuals`** | `dist/`, `tests/` | **Khớp 100% với `scene-renderer`**. |

*(Về tệp cấu hình ở gốc: cả 3 Studio dùng chung `index.html`, `vite.config.ts`, `tsconfig.json`, `package.json`, `package-lock.json`, `.gitignore`, `AGENTS.md`; chỉ khác ở tệp công cụ đặc thù như `remotion.config.js` ở `remotion-studio`, `tsconfig.build.json` / `README.md` / `CLAUDE.md` ở `mdx-book-studio`, và `vitest.config.ts` ở 2 studio dùng Vitest).*

---

## 3. Kết luận

Đến thời điểm sau `plan-021`, **toàn bộ 5/5 gói trong `js-interface-packages/` đã hội tụ hoàn toàn về mặt cấu trúc** (được bảo vệ tự động bởi `node scripts/verify-interface-symmetry.mjs`):
- **`slidekit-studio` ↔ `remotion-studio`:** trùng khớp 100% thư mục gốc (`dist`, `docs`, `examples`, `scripts`, `src`, `tests`) và kiến trúc `src/app/` + `src/lib/`.
- **`mdx-book-studio`:** trùng khớp hoàn toàn khung Studio trên, chỉ giữ thêm phần lõi biên dịch/server (`schema/`, `compiler/`, `server/`) và `dist-app/` tách biệt build npm `mdx-books` cho `fastdocs`.
- **`scene-renderer` ↔ `domain-visuals`:** trùng khớp 100% cấu trúc gói lõi thuần (`dist`, `src`, `tests`).
