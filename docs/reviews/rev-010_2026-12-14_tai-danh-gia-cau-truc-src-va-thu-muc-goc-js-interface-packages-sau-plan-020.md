# Tái đánh giá Cấu trúc `src/` & Thư mục gốc `js-interface-packages` sau `plan-020` (`rev-010`)

- **Ngày:** 2026-12-14
- **Phạm vi:** Toàn bộ 5 gói trong `js-interface-packages/` (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `scene-renderer`, `domain-visuals`)
- **Tiền nhiệm (Trước đó):** [rev-009](rev-009_2026-12-14_danh-gia-do-chuan-chinh-cau-truc-src-va-thu-muc-goc-js-interface-packages.md) · [plan-020](../plans/plan-020_2026-12-14_dong-bo-toan-dien-vite-va-cau-truc-thu-muc-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [plan-021](../plans/plan-021_2026-12-14_don-sach-artifact-cuc-bo-va-tach-test-2-goi-loi-js-interface-packages.md)

---

## 1. Cấu trúc thực tế bên trong `src/` của từng thư viện

### 1.1. Ba Studio chính (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`)

Cả 3 studio hiện **đã đạt chuẩn đồng nhất** ở lõi giao diện & ứng dụng:
- Đều có `src/App.tsx`, `src/main.tsx`, `src/index.css`.
- Đều tách ứng dụng preview sang `src/app/`.
- Đều có `src/lib/` chỉ chứa **duy nhất `index.ts` + đúng 6 ngăn** (`core`, `layouts`, `primitives`, `domains`, `compute`, và `<slide|video|book>`), **0** file test và **0** file rời trong `src/lib/`.

Cây `src/` chi tiết của từng studio:

| Gói | Cấu trúc thực tế `src/` | Khác biệt còn lại & Lý do |
| --- | --- | --- |
| **`slidekit-studio/src/`** | `App.tsx`, `main.tsx`, `index.css`, `app/` (`CatalogApp.tsx`, `components/`, `data/`), `lib/` (`index.ts`, `core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `slide/`) | **Gọn nhất, không có thư mục thừa.** |
| **`remotion-studio/src/`** | `App.tsx`, `main.tsx`, `index.css`, **`Root.tsx`**, **`index.ts`**, `app/` (`showcase/`), `lib/` (`index.ts`, `core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `video/`) | Có thêm `Root.tsx` + `index.ts` (`registerRoot`) ở gốc `src/` — **bắt buộc theo chuẩn Remotion CLI** để render video. |
| **`mdx-book-studio/src/`** | `App.tsx`, `main.tsx`, `index.css`, `app/` (`BookStudioApp.tsx`, `components/`, `lib/`, `reference/`, `preview.css`), `lib/` (`index.ts`, `core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `book/`), **`schema/`**, **`compiler/`**, **`server/`** | Có thêm 3 phần backend/CLI (`schema/`, `compiler/`, `server/`) phục vụ biên dịch sách `.mdx`, đóng gói CLI `mdx-books` và cổng đọc `fastdocs`. Đây là khác biệt **chức năng hệ thống**, không phải sự hỗn loạn cấu trúc. |

### 1.2. Hai gói lõi dùng chung (`scene-renderer`, `domain-visuals`)

Hai gói này là thư viện thuần (không có ứng dụng Vite Studio riêng), nên chưa theo khuôn `src/app/` + `src/lib/`:
- **`scene-renderer/src/`:** Chứa phẳng 8 file mã nguồn (`UnifiedSceneView.tsx`, `hit-test.ts`, `latex-overlay.ts`, `playback.ts`, `theme-bridge.ts`, `types.ts`, `viewport.ts`, `index.ts`) và **1 file test nằm trong `src/`** (`scene-renderer.test.ts`).
- **`domain-visuals/src/`:** Chia theo miền (`adapters/`, `schemas/`, `math/`, `physics/`, `chemistry/`, `code/`, `charts/`, `index.ts`, `math-label.tsx`, `theme.ts`) và **1 file test nằm trong `src/`** (`domain-visuals.test.ts`).

---

## 2. Các thư mục NGOÀI `src/` — Ý nghĩa và sự khác nhau

### 2.1. Thư mục nguồn chuẩn (đồng bộ 100% ở 3 Studio)

| Thư mục | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` | `scene-renderer` / `domain-visuals` | Ý nghĩa |
| --- | :---: | :---: | :---: | :---: | --- |
| `docs/` | ✔ | ✔ | ✔ | — | Tài liệu thiết kế, kiến trúc, hướng dẫn riêng của từng studio. |
| `examples/` | ✔ | ✔ | ✔ | — | Dữ liệu mẫu & ví dụ hoàn chỉnh (deck mẫu, video mẫu, `books/`). |
| `scripts/` | ✔ | ✔ | ✔ | — | Script build/verify/dev-api (`verify-lib.mjs`, `build-libs.mjs`, `build-lib.mjs`, `dev-api.mjs`). |
| `tests/` | ✔ | ✔ | ✔ | — *(test nằm ở `src/`)* | Toàn bộ unit/contract/host tests tập trung. |

### 2.2. Thư mục build / cache / công cụ cục bộ (không phải mã nguồn)

| Thư mục | Có ở gói nào | Ý nghĩa & Lý do xuất hiện |
| --- | --- | --- |
| `dist/` | Cả 5 gói | Output build thư viện / Vite app (đều đã nằm trong `.gitignore`). |
| `dist-app/` | `mdx-book-studio` | Output `vite build` của ứng dụng Studio (`src/app/`), tách riêng khỏi `dist/` để không ghi đè bản build thư viện `mdx-books` (`schema/`, `compiler/`, `lib/`, `server/`). |
| `out/` | `remotion-studio` | Output render video `.mp4`/`.png` của Remotion CLI (đã đưa vào `.gitignore`). |
| `.mdx-books/` | `mdx-book-studio` | Cache biên dịch cục bộ của CLI `mdx-books`. |
| `.pack/` | `mdx-book-studio` | Nơi chứa file `.tgz` khi chạy `npm run pack:lib` để test cài đặt ở `tests/host-next/`. |
| `.claude/` | `mdx-book-studio` | Thư mục cấu hình cục bộ của Claude Code (tương tự file `CLAUDE.md`). |

### 2.3. Tệp cấu hình ở gốc — Khác biệt còn lại

- **Đã đồng bộ ở cả 3 Studio:** `index.html`, `vite.config.ts`, `tsconfig.json`, `package.json`, `package-lock.json`, `.gitignore`, `AGENTS.md`.
- **Khác biệt nhỏ theo công cụ:**
  - `vitest.config.ts`: có ở `remotion-studio` và `mdx-book-studio`; `slidekit-studio` dùng `node:test` qua `scripts/run-tests.mjs` nên chưa dùng `vitest.config.ts`.
  - `remotion.config.js`: chỉ có ở `remotion-studio` (cấu hình Remotion CLI).
  - `tsconfig.build.json`: có ở `mdx-book-studio`, `scene-renderer`, `domain-visuals` (các gói xuất bản `dist/*.d.ts`).
  - `CLAUDE.md`, `README.md`: chỉ có ở `mdx-book-studio`.
  - `.env.example`: có ở `slidekit-studio`, `remotion-studio`; không có ở `mdx-book-studio`.

---

## 3. Kết luận

1. **Về kiến trúc mã nguồn (`src/lib/` + `src/app/` + `docs/` + `examples/` + `scripts/` + `tests/`):** Cả 3 Studio (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`) hiện **đã đạt chuẩn đồng bộ**. Các thư mục khác biệt còn lại trong `src/` (`Root.tsx`/`index.ts` của Remotion; `schema/`/`compiler/`/`server/` của `mdx-book-studio`) đều là phần lõi chuyên biệt bắt buộc của từng công cụ, không phải rác cấu trúc.
2. **Nếu muốn đồng bộ nốt về mặt hình thức (tùy chọn):**
   - Dọn các thư mục artifact cục bộ không thuộc repo (`.pack/`, `.mdx-books/`, `out/`) và chuẩn hóa `.claude/` / `CLAUDE.md`.
   - Chuyển 2 file test trong `scene-renderer/src/scene-renderer.test.ts` và `domain-visuals/src/domain-visuals.test.ts` ra `tests/` ở mỗi gói để 5/5 gói đều sạch test trong `src/`.
