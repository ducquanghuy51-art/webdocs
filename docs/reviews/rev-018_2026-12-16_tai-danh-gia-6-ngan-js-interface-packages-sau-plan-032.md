# Tái đánh giá Toàn diện 6 Ngăn `js-interface-packages` sau `plan-032` (`rev-018`)

- **Ngày:** 2026-12-16
- **Phạm vi:** 5 gói `js-interface-packages` (`@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`), `fastdocs`, `scripts/verify-interface-symmetry.mjs`, `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`
- **Tiền nhiệm (Trước đó):** [rev-017](rev-017_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-031.md) · [plan-032](../plans/plan-032_2026-12-15_toi-uu-dai-han-p3-rev-017-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** *(chưa có)*

> Tài liệu này đối chiếu kết quả thực tế sau khi hoàn thành trọn vẹn 6 giai đoạn của [plan-032](../plans/plan-032_2026-12-15_toi-uu-dai-han-p3-rev-017-js-interface-packages.md) theo đúng khung 7 mục của [rev-015](rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md), [rev-016](rev-016_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-024-den-030.md) và [rev-017](rev-017_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-031.md), nhằm kiểm chứng toàn bộ chuỗi `plan-024` → `plan-032` đã cải thiện được gì và còn điểm nào chưa đồng nhất.

---

## Bảng Tiến hóa 4 Mốc (`rev-015` → `rev-016` → `rev-017` → `rev-018`)

| Tiêu chí / Ngăn | Mốc `rev-015` (Trước) | Mốc `rev-016` (Sau `plan-024`–`030`) | Mốc `rev-017` (Sau `plan-031`) | Mốc `rev-018` (Sau `plan-032`) | Kết luận |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **Kiểm soát CI (`verify-interface-symmetry.mjs`)** | 5 mục cơ bản | 11 mục (`11/11 PASS`) | 12 mục (`12/12 PASS`) + `ALL_6_TSC_PASS` | **13 mục (`13/13 PASS`)** + **`ALL_6_TSC_PASS`** | **Đạt 100%** |
| **`export *` trần trong `src/lib/**`** | Rải rác khắp 3 Studio | Còn **48** tệp (41 + 3 + 4) | **0** tệp trên cả 3 Studio | **0** tệp trên cả 3 Studio | **Đạt 100%** |
| **`@deprecated` trong `src/lib/**`** | Nhiều ở `compute/`, `domains/`, `slide/` | Còn **17** tệp ở `remotion-studio` | **0** tệp trên cả 3 Studio | **0** tệp trên cả 3 Studio | **Đạt 100%** |
| **1. Tích hợp `js-compute`** | Alias, re-export adapter, thiếu showcase | 12/12 `fast*`, 12/12 showcase, `FastSceneView`/`FastTableView` | Giữ vững **100%**, 0 alias, 0 re-export | Giữ vững **100%**, 0 alias, 0 re-export | **Đạt 100%** |
| **2. `core/`** | Thiếu `tokens/`, còn `kernel/`, import chéo | `slidekit` thiếu `tokens/` & `runtime/` | 3/3 Studio đủ `core/{tokens,runtime}` | **3/3 Studio đủ `core/{tokens,runtime}`**, 0 `export *`, 0 import ngược | **Đạt 100%** |
| **3. `layouts/`** | Thiếu `comparison`/`focus` ở `mdx-book` | 5/5 khung cốt lõi, 0 `export *`, 0 `@deprecated` | 5/5 khung cốt lõi, 0 `export *`, 0 `@deprecated` | **5/5 khung cốt lõi**, 0 `export *`, 0 `@deprecated` | **Đạt 100%** |
| **4. `primitives/`** | `mdx-book` lệch, `remotion` có `@deprecated` | `slidekit` 11 nhóm, `remotion` 1 `@deprecated` | 5/5 nhóm cốt lõi, 0 `export *`, 0 `@deprecated` | **5/5 nhóm cốt lõi**, **0 `export *`**, **0 `@deprecated`** | **Đạt 95%** *(có chủ đích)* |
| **5. `domains/`** | Lẫn tên `Domain*`, `*View` | 26/26 `Slide*\|Video*\|Book*`, `remotion` 16 `@deprecated` | 26/26 `Slide*\|Video*\|Book*`, 0 `export *`, 0 `@deprecated` | **26/26 `Slide*\|Video*\|Book*`**, **0 `export *`**, **0 `@deprecated`** | **Đạt 95%** *(có chủ đích)* |
| **6. `compute/`** | Có `fast-error-box`, `src/compiler/` | `slidekit` còn 1 `export *` | 4/4 thư mục, 6/6 tệp chuẩn, 0 `export *`, 0 `@deprecated` | **4/4 thư mục**, **6/6 tệp chuẩn**, **0 `export *`**, **0 `@deprecated`** | **Đạt 100%** |
| **7. `slide/ \| video/ \| book/`** | 3 cấu trúc rời rạc, lệch theme/template | 5 tiểu-ngăn (21 thư mục con), 4 theme, 26/26 templates; còn style cũ ở `slidekit` & alias `classic`/`notebook` | Đủ 21 thư mục con, 100% tiền tố `Slide*\|Video*\|Book*`, 26 `Video*Scene`/`Book*Section` còn mỏng, `slidekit` còn 78 file style cũ | **Đủ 21/21 thư mục con**, `slidekit` hợp nhất về **26 `Slide*Template.tsx` thuần** (`-156` file trong `slide/`), `mdx-book` xóa sạch alias `classic`/`notebook`, **26 `Video*Scene` & 26 `Book*Section` giàu nội dung + Showcase/Preview**, khóa CI **Mục 13** | **Đạt 100%** |

---

## 1. Thành phần Tích hợp `js-compute`

- **Trạng thái hiện tại:** Giữ vững **100%** chuẩn `COMPUTE_VISUAL_CONTRACT v3` trên cả 3 Studio:
  - Dùng chung `@webdocs/scene-renderer` (`UnifiedSceneView`, `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage`, `CanonicalThemeId`) và `@webdocs/domain-visuals` (26 component miền, 15 `adapt*ToProps`, `CANONICAL_TEMPLATE_PURPOSES`).
  - Cả 3 Studio đều có đúng cặp `FastSceneView` + `FastTableView` tại `src/lib/compute/views/`, phủ đủ **12/12 gói `fast*`**, **12/12 showcase**, và mô hình 2 tầng `examples/` (`examples/fast-compute-showcase/` + `examples/{decks,videos,books}/`).
  - **0** alias, **0** re-export thừa.
- **Khác biệt bản chất được giữ nguyên:** `mdx-book-studio` biên dịch `fast*` ở build-time (Node CLI), còn `slidekit-studio` và `remotion-studio` thực thi `fast*` ở runtime trình duyệt.

---

## 2. Ngăn `core/`

| Studio | Thư mục con (`src/lib/core/`) | Số file `.ts/.tsx` *(không tính `dist/`)* | `tokens/` & `runtime/` | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `animation`, `motion`, `runtime`, `state`, `text`, `timeline`, `tokens`, `transitions`, `types` (**9**) | **34** | **Có đủ** | **0** | **0** |
| **`remotion-studio`** | `motion`, `runtime`, `timeline`, `tokens`, `types`, `utils` (**6**) | **36** | **Có đủ** | **0** | **0** |
| **`mdx-book-studio`** | `links`, `preferences`, `progress`, `runtime`, `state`, `text`, `tokens`, `types` (**8**) | **20** | **Có đủ** | **0** | **0** |

- **Đánh giá:** Ổn định 100%, phụ thuộc một chiều và không có import ngược (được kiểm tra bởi Mục 6 & Mục 12 của `verify-interface-symmetry.mjs`).

---

## 3. Ngăn `layouts/`

| Studio | Thư mục con (`src/lib/layouts/`) | Số file `.ts/.tsx` *(không tính `dist/`)* | 5 Khung cốt lõi (`shell`, `grid`, `split`, `comparison`, `focus`) | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `comparison`, `focus`, `grid`, `shell`, `split` (**5**) | **11** | Đủ 5/5 | **0** | **0** |
| **`remotion-studio`** | `comparison`, `focus`, `grid`, `math`, `shell`, `split` (**6**) | **13** | Đủ 5/5 (+ `math/`) | **0** | **0** |
| **`mdx-book-studio`** | `comparison`, `focus`, `grid`, `shell`, `split` (**5**) | **11** | Đủ 5/5 | **0** | **0** |

- **Đánh giá:** Đối xứng 100% ở 5 khung cốt lõi, `remotion-studio` giữ thêm `math/` cho bố cục công thức video.

---

## 4. Ngăn `primitives/`

| Studio | Thư mục con (`src/lib/primitives/`) | Số file `.ts/.tsx` *(không tính `dist/`)* | 5 Nhóm cốt lõi | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `animation`, `code`, `data`, `diagrams`, `effects`, `media`, `overlays`, `shared`, `signatures`, `surfaces`, `typography` (**11**) | **57** | Đủ 5/5 | **0** | **0** |
| **`remotion-studio`** | `code`, `effects`, `media`, `overlays`, `surfaces`, `typography` (**6**) | **40** | Đủ 5/5 (+ `effects/`) | **0** | **0** |
| **`mdx-book-studio`** | `code`, `media`, `overlays`, `surfaces`, `typography` (**5**) | **15** | Đủ 5/5 | **0** | **0** |

- **Đánh giá:** Đạt chuẩn 5 nhóm cốt lõi, 0 `export *`, 0 `@deprecated`. Khác biệt số lượng nhóm con là có chủ đích phương tiện (`slidekit-studio` phục vụ gallery 36 primitive tương tác của SlideKit Web App).

---

## 5. Ngăn `domains/`

| Studio | Thư mục con (`src/lib/domains/`) | Số file `.ts/.tsx` *(không tính `dist/`)* | 26/26 `Slide* \| Video* \| Book*` | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `charts`, `chemistry`, `code`, `math`, `physics`, `shared` (**6**) | **7** | **26/26 `Slide*`** | **0** | **0** |
| **`remotion-studio`** | `charts`, `chemistry`, `code`, `math`, `native`, `physics`, `shared` (**7**) | **190** | **26/26 `Video*`** | **0** | **0** |
| **`mdx-book-studio`** | `charts`, `chemistry`, `code`, `dispatcher`, `math`, `physics` (**6**) | **7** | **26/26 `Book*`** | **0** | **0** |

- **Đánh giá:** 26/26 component miền tuân thủ tiền tố `Slide* | Video* | Book*`, 0 `export *`, 0 `@deprecated`. `remotion-studio` giữ `native/` (190 file) để phục vụ hơn 60 video mẫu bản địa trong `examples/videos/`.

---

## 6. Ngăn `compute/`

| Studio | Thư mục con (`src/lib/compute/`) | Số file `.ts/.tsx` | 6 tệp bắt buộc | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `engines`, `runtime`, `theme`, `views` (**4**) | **8** | Đủ 6/6 | **0** | **0** |
| **`remotion-studio`** | `engines`, `runtime`, `theme`, `views` (**4**) | **8** | Đủ 6/6 | **0** | **0** |
| **`mdx-book-studio`** | `engines`, `runtime`, `theme`, `views` (**4**) | **10** | Đủ 6/6 | **0** | **0** |

- **Đánh giá:** Đồng bộ 100% về cấu trúc thư mục, tên tệp và hợp đồng hiển thị trên cả 3 Studio.

---

## 7. Ngăn `slide/ | video/ | book/` *(Trọng tâm thay đổi của `plan-032`)*

| Studio | 5 Tiểu-ngăn (21 thư mục con) | Số file `.ts/.tsx` *(không tính `dist/`)* | 4 Theme đồng tên | 26/26 Templates (số dòng code) | Showcase / Preview trong `src/app/` | `export *` / `@deprecated` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** (`slide/`) | Đủ 21/21 | **112** *(giảm từ 268, `-58,2%`)* | `editorial`, `modern`, `blueprint`, `chalkboard` | **26/26 `Slide*Template`** (`5.947` dòng · TB `228,7` · min `128` · max `377`) | Bộ chọn 4 theme trong `PropsEditor.tsx` | **0 / 0** |
| **`remotion-studio`** (`video/`) | Đủ 21/21 | **75** | `editorial`, `modern`, `blueprint`, `chalkboard` | **26/26 `Video*Scene`** (`2.268` dòng · TB `87,2` · min `56` · max `114`) | Nhóm `Video Scene Templates (26)` trong `src/app/showcase/` (`330` items) | **0 / 0** |
| **`mdx-book-studio`** (`book/`) | Đủ 21/21 | **98** *(+ `25` file `.css`)* | `editorial`, `modern`, `blueprint`, `chalkboard` *(0 alias cũ)* | **26/26 `Book*Section`** (`1.267` dòng · TB `48,7` · min `41` · max `56`) | Trang preview `#/templates` + đồng bộ `fastdocs` | **0 / 0** |

- **Những cải thiện rõ rệt nhất sau `plan-032`:**
  1. **Hợp nhất triệt để `slidekit-studio`:** Xóa bỏ hoàn toàn **78** thư mục/file TSX nhân bản 3 style (`academic-editorial`, `obsidian-kinetic`, `blueprint-studio`), giảm số file trong `src/lib/slide/` từ **268** xuống còn **112** file (`-156` file). Mỗi mục đích slide chỉ còn đúng **1 file thuần `Slide*Template.tsx`** dùng `useSlideTheme()` và CSS variables `--slide-*`.
  2. **Làm sạch triệt để theme ở `mdx-book-studio` & `fastdocs`:** Di trú toàn bộ 6 `book.yaml` mẫu sang `editorial` / `blueprint`, xóa bỏ hoàn toàn alias `"classic"` và `"notebook"` khỏi `BOOK_THEMES`, `BookTheme`, các component tích hợp và CSS `[data-style]`, đồng thời đồng bộ sang `fastdocs` qua `npm.cmd run sync:mdx-books`.
  3. **Làm giàu 26 `Video*Scene` & 26 `Book*Section` + Preview đồng bộ:** 26 `Video*Scene` có chuyển động lệch pha theo frame và nội dung STEM tiếng Việt; 26 `Book*Section` có HTML5 ngữ nghĩa, rule `[data-block="book-section"]` trong `blocks.css` của cả 4 theme và trang preview `#/templates`.
  4. **Khóa CI Mục 13:** `scripts/verify-interface-symmetry.mjs` kiểm định tự động **13/13 mục PASS**, kết hợp `guide-004` được cập nhật Mục 5.

---

## 8. Kiểm chứng Thẳng thắn: Đã Cải thiện được gì vs Điểm Chưa Đồng nhất Còn lại

### A. Đã giải quyết triệt để
- **Toàn bộ nợ P0, P1 và 3 điểm P3 từ `rev-015` → `rev-017` đã xử lý 100%.**
- Kiểm chứng kỹ thuật toàn cục sau hoàn tất `plan-032`:
  - `node scripts/verify-interface-symmetry.mjs`: **13/13 PASS** (exit `0`).
  - `npx.cmd tsc --noEmit` trên cả 6 gói (`scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`): **ALL_6_TSC_PASS** (`TSC=0`).

### B. Những điểm chưa đồng nhất thực tế còn lại (phát hiện qua kiểm toán file hệ thống)

1. **Cơ chế đóng gói `dist/` nội bộ trong `remotion-studio/src/lib/`:**
   - `remotion-studio/package.json` vẫn giữ npm `workspaces` (`src/lib/core`, `src/lib/layouts`, `src/lib/domains/*`) và lệnh `build:libs` sinh **9 thư mục `dist/`** ngay bên trong `src/lib/` (đều được gitignore, không theo dõi trong git): `core/dist`, `layouts/dist`, `primitives/dist`, `video/dist` và `domains/{charts,chemistry,code,math,physics}/dist`.
   - Trong khi đó `slidekit-studio` và `mdx-book-studio` giữ `src/lib/` hoàn toàn thuần mã nguồn (`dist/` chỉ nằm ở gốc gói khi build thư viện). Đây là khác biệt về cơ chế build của `remotion-studio` nên ghi nhận rõ để tránh nhầm lẫn khi thống kê file.
2. **Độ dày/chi tiết giữa 26 templates của 3 Studio vẫn chênh lệch theo đặc trưng render:**
   - `Slide*Template`: tổng `5.947` dòng (TB `228,7` dòng/file) do tự dàn bố cục 16:9 chi tiết bằng JSX.
   - `Video*Scene`: tổng `2.268` dòng (TB `87,2` dòng/file) và `Book*Section`: tổng `1.267` dòng (TB `48,7` dòng/file) gọn hơn vì tái sử dụng `VideoSceneScaffold` / `BookSectionScaffold` và CSS theme dùng chung. Khung API và 26 mục đích đã đối xứng 100%, chiều sâu nội dung từng template có thể tiếp tục làm giàu dần theo nhu cầu sản xuất bài giảng/sách thật.
3. **Khác biệt có chủ đích theo phương tiện (giữ nguyên, không ép đồng hóa):**
   - Số lượng nhóm phụ ở `primitives/` (`slidekit` 11, `remotion` 6, `mdx-book` 5), `domains/native/` (`remotion` 190 file animation bản địa), `book/themes/` (25 file `.css` in ấn/web của `mdx-book`), quy mô `src/app/` (`slidekit` 42 file, `remotion` 10 file, `mdx-book` 7 file) và số file trong `tests/` (`slidekit` 16, `remotion` 11, `mdx-book` 55).
