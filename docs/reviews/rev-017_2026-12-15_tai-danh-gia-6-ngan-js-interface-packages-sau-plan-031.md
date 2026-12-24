# Tái đánh giá Toàn diện 6 Ngăn `js-interface-packages` sau `plan-031` (`rev-017`)

- **Ngày:** 2026-12-15
- **Phạm vi:** 5 gói `js-interface-packages` (`@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`), `fastdocs`, `scripts/verify-interface-symmetry.mjs`, `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`
- **Tiền nhiệm (Trước đó):** [rev-016](rev-016_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-024-den-030.md) · [plan-031](../plans/plan-031_2026-12-15_giai-quyet-triet-de-ton-dong-rev-016-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [plan-032](../plans/plan-032_2026-12-15_toi-uu-dai-han-p3-rev-017-js-interface-packages.md)

> Tài liệu này đối chiếu kết quả thực tế sau [plan-031](../plans/plan-031_2026-12-15_giai-quyet-triet-de-ton-dong-rev-016-js-interface-packages.md) theo đúng cấu trúc 7 mục của [rev-015](rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) và [rev-016](rev-016_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-024-den-030.md), xác minh xem toàn bộ chuỗi `plan-024` → `plan-031` đã giải quyết được gì và còn điểm nào chưa xử lý.

---

## Bảng Tiến hóa 3 Mốc (`rev-015` → `rev-016` → `rev-017`)

| Tiêu chí / Ngăn | Mốc `rev-015` (Trước) | Mốc `rev-016` (Sau `plan-024`–`030`) | Mốc `rev-017` (Sau `plan-031`) | Kết luận |
| :--- | :--- | :--- | :--- | :---: |
| **Kiểm soát CI (`verify-interface-symmetry.mjs`)** | 5 mục cơ bản | 11 mục (`11/11 PASS`) | **12 mục (`12/12 PASS`)** + **`ALL_6_TSC_PASS`** | **Đạt 100%** |
| **`export *` trần trong `src/lib/**`** | Rải rác khắp 3 Studio | Còn **48** tệp (41 + 3 + 4) | **0** tệp trên cả 3 Studio | **Đạt 100%** |
| **`@deprecated` trong `src/lib/**`** | Nhiều ở `compute/`, `domains/`, `slide/` | Còn **17** tệp ở `remotion-studio` | **0** tệp trên cả 3 Studio | **Đạt 100%** |
| **1. Tích hợp `js-compute`** | Alias, re-export adapter, thiếu showcase | 12/12 `fast*`, 12/12 showcase, `FastSceneView`/`FastTableView` | Giữ vững **100%**, 0 alias, 0 re-export | **Đạt 100%** |
| **2. `core/`** | Thiếu `tokens/`, còn `kernel/`, import chéo | `slidekit` thiếu `tokens/` & `runtime/` | **3/3 Studio đủ `core/{tokens,runtime}`**, 0 `export *`, 0 import ngược | **Đạt 100%** |
| **3. `layouts/`** | Thiếu `comparison`/`focus` ở `mdx-book` | 5/5 khung cốt lõi, 0 `export *`, 0 `@deprecated` | **5/5 khung cốt lõi**, 0 `export *`, 0 `@deprecated` | **Đạt 100%** |
| **4. `primitives/`** | `mdx-book` lệch, `remotion` có `@deprecated` | `slidekit` 11 nhóm, `remotion` 1 `@deprecated` | **5/5 nhóm cốt lõi**, **0 `export *`**, **0 `@deprecated`** | **Đạt 95%** |
| **5. `domains/`** | Lẫn tên `Domain*`, `*View` | 26/26 `Slide*\|Video*\|Book*`, `remotion` 16 `@deprecated` | **26/26 `Slide*\|Video*\|Book*`**, **0 `export *`**, **0 `@deprecated`** | **Đạt 95%** |
| **6. `compute/`** | Có `fast-error-box`, `src/compiler/` | `slidekit` còn 1 `export *` | **4/4 thư mục**, **6/6 tệp chuẩn**, **0 `export *`**, **0 `@deprecated`** | **Đạt 100%** |
| **7. `slide/ \| video/ \| book/`** | 3 cấu trúc rời rạc, lệch theme/template | 5 tiểu-ngăn (21 thư mục con), 4 theme, 26/26 templates; `slidekit` còn 11 symbol & 34 `export *`, `Video*Scene`/`Book*Section` còn tĩnh | **Đủ 21 thư mục con**, **100% tiền tố `Slide*\|Video*\|Book*`**, `26 Video*Scene` có motion frame-driven, `26 Book*Section` có HTML5 + CSS vars + `paged.css`, `fastdocs` lockfile sạch + `sync:mdx-books` | **Đạt 95%** |

---

## 1. Thành phần Tích hợp `js-compute`

- **Trạng thái hiện tại:** cả 3 Studio dùng chung `@webdocs/scene-renderer` (`UnifiedSceneView`, `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage`, `CanonicalThemeId`) và `@webdocs/domain-visuals` (26 component miền, 15 `adapt*ToProps`, `CANONICAL_TEMPLATE_PURPOSES`).
- **Trên 3 Studio:** đều có đúng cặp `FastSceneView` + `FastTableView` tại `src/lib/compute/views/`, đủ **12/12 gói `fast*`**, và mô hình 2 tầng `examples/` (`examples/fast-compute-showcase/` + `examples/{decks,videos,books}/`).
- **Khác biệt bản chất còn giữ:** `mdx-book-studio` biên dịch `fast*` ở build-time (Node CLI), còn `slidekit-studio` và `remotion-studio` chạy `fast*` ở runtime trình duyệt.

---

## 2. Ngăn `core/`

| Studio | Thư mục con (`src/lib/core/`) | Số file `.ts/.tsx` | `tokens/` & `runtime/` | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `animation`, `motion`, `runtime`, `state`, `text`, `timeline`, `tokens`, `transitions`, `types` (**9**) | **34** | **Có đủ** (`SLIDE_CORE_TOKENS`, `SlideRuntimeProvider`) | **0** | **0** |
| **`remotion-studio`** | `motion`, `runtime`, `timeline`, `tokens`, `types`, `utils` (**6**) | **36** | **Có đủ** | **0** | **0** |
| **`mdx-book-studio`** | `links`, `preferences`, `progress`, `runtime`, `state`, `text`, `tokens`, `types` (**8**) | **20** | **Có đủ** | **0** | **0** |

- **Đã cải thiện:** `slidekit-studio` đã bổ sung `core/tokens/` (`SLIDE_CORE_TOKENS`, `buildSlideThemeCssVars`) và `core/runtime/` (`SlideRuntimeProvider`, `useSlideRuntime`, `computeSlideScale`); cả 3 Studio đạt **0 `export *`**, **0 `@deprecated`**, **0 import ngược** (bị khóa bởi Mục 6 & Mục 12).

---

## 3. Ngăn `layouts/`

| Studio | Thư mục con (`src/lib/layouts/`) | Số file `.ts/.tsx` | 5 Khung cốt lõi (`shell`, `grid`, `split`, `comparison`, `focus`) | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `comparison`, `focus`, `grid`, `shell`, `split` (**5**) | **11** | Đủ 5/5 | **0** | **0** |
| **`remotion-studio`** | `comparison`, `focus`, `grid`, `math`, `shell`, `split` (**6**) | **13** | Đủ 5/5 (+ `math/`) | **0** | **0** |
| **`mdx-book-studio`** | `comparison`, `focus`, `grid`, `shell`, `split` (**5**) | **11** | Đủ 5/5 | **0** | **0** |

- **Đánh giá:** Ổn định, đối xứng, không còn bất kỳ tồn đọng kiến trúc nào.

---

## 4. Ngăn `primitives/`

| Studio | Thư mục con (`src/lib/primitives/`) | Số file `.ts/.tsx` | 5 Nhóm cốt lõi | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `animation`, `code`, `data`, `diagrams`, `effects`, `media`, `overlays`, `shared`, `signatures`, `surfaces`, `typography` (**11**) | **57** | Đủ 5/5 | **0** | **0** |
| **`remotion-studio`** | `code`, `effects`, `media`, `overlays`, `surfaces`, `typography` (**6**) | **40** | Đủ 5/5 (+ `effects/`) | **0** | **0** |
| **`mdx-book-studio`** | `code`, `media`, `overlays`, `surfaces`, `typography` (**5**) | **15** | Đủ 5/5 | **0** | **0** |

- **Đã cải thiện:** Xóa sạch `export *` và gỡ `@deprecated` trong `TitleCard.tsx` (`remotion-studio`).
- **Chưa đồng nhất số lượng (chủ đích phương tiện):** `slidekit/primitives/` giữ 11 nhóm (57 file) vì phục vụ catalog 36 primitive gallery của SlideKit Web App.

---

## 5. Ngăn `domains/`

| Studio | Thư mục con (`src/lib/domains/`) | Số file `.ts/.tsx` | 26/26 `Slide* \| Video* \| Book*` | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `charts`, `chemistry`, `code`, `math`, `physics`, `shared` (**6**) | **7** | **26/26 `Slide*`** | **0** | **0** |
| **`remotion-studio`** | `charts`, `chemistry`, `code`, `math`, `native`, `physics`, `shared` (**7**) | **190** | **26/26 `Video*`** | **0** | **0** |
| **`mdx-book-studio`** | `charts`, `chemistry`, `code`, `dispatcher`, `math`, `physics` (**6**) | **7** | **26/26 `Book*`** | **0** | **0** |

- **Đã cải thiện:** Gỡ toàn bộ **16** file `@deprecated` và **2** `export *` trong `remotion/domains/`, cùng `export *` trong `slidekit/domains/` & `mdx-book/domains/`.
- **Khác biệt có chủ đích:** `remotion/domains/` vẫn giữ 190 file animation Remotion bản địa phục vụ hơn 60 video mẫu trong `examples/videos/`.

---

## 6. Ngăn `compute/`

| Studio | Thư mục con (`src/lib/compute/`) | Số file `.ts/.tsx` | 6 tệp bắt buộc | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `engines`, `runtime`, `theme`, `views` (**4**) | **8** | Đủ 6/6 | **0** | **0** |
| **`remotion-studio`** | `engines`, `runtime`, `theme`, `views` (**4**) | **8** | Đủ 6/6 | **0** | **0** |
| **`mdx-book-studio`** | `engines`, `runtime`, `theme`, `views` (**4**) | **10** | Đủ 6/6 | **0** | **0** |

- **Đánh giá:** Ngăn `compute/` đạt đồng bộ **100%** trên cả 3 Studio.

---

## 7. Ngăn `slide/ | video/ | book/`

| Studio | 5 Tiểu-ngăn (21 thư mục con) | Số file `.ts/.tsx` | 4 Theme đồng tên | 26/26 Templates | `export *` | `@deprecated` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** (`slide/`) | Đủ 21/21 | **268** | `editorial`, `modern`, `blueprint`, `chalkboard` | **26/26 `Slide*Template`** | **0** | **0** |
| **`remotion-studio`** (`video/`) | Đủ 21/21 | **75** | `editorial`, `modern`, `blueprint`, `chalkboard` | **26/26 `Video*Scene`** | **0** | **0** |
| **`mdx-book-studio`** (`book/`) | Đủ 21/21 | **98** | `editorial`, `modern`, `blueprint`, `chalkboard` | **26/26 `Book*Section`** | **0** | **0** |

- **Đã cải thiện sau `plan-031`:**
  - Xóa sạch **34** `export *` và đổi nốt **11** symbol trong `slide/navigation/` (`SlideMorphProvider`, `SlideMorphElement`, `SlideSplitPanelTransition`, `SlideTransitionStageRenderer`, `SlideIrisApertureOverlay`, `SlideGlassPrismOverlay`, `SlideEditorialSlitOverlay`, `SlideLiquidInkBloomOverlay`, `SlideChromaticWarpOverlay`, `SlideBlueprintScanlineOverlay`, `SlideOrigamiFoldOverlay`).
  - Nâng cấp 26 `Video*Scene` với chuyển động frame-driven (`useMotionProgress`, `resolveStaggeredReveal`, `resolveSceneProgress`) và 26 `Book*Section` với HTML5 ngữ nghĩa + biến CSS 4 theme × 3 chế độ màu + `break-inside: avoid` tương thích `paged.css`.
  - Bọc 26 `Slide*Template` với `buildSlideThemeCssVars(activeId)` (`--slide-bg`, `--slide-surface`, `--slide-text`, `--slide-muted`, `--slide-accent`, `--slide-border`).
  - Sửa triệt để `fastdocs/package-lock.json` (`overrides` + `npm.cmd run sync:mdx-books`), loại bỏ bước giải nén tarball thủ công.

---

## 8. Kiểm chứng Thẳng thắn: Đã Giải quyết Triệt để vs Điểm Tùy chọn Về sau

1. **Nợ kiến trúc P0 / P1 còn lại:** **0**. Mọi quy chuẩn đối xứng 6 ngăn, tiền tố, `0 export *`, `0 @deprecated`, `core/{tokens,runtime}`, 4 theme, 26/26 templates và typecheck cả 6 dự án đã được khóa cứng bằng `scripts/verify-interface-symmetry.mjs` (**12/12 PASS**) và `ALL_6_TSC_PASS`.
2. **3 điểm tùy chọn (P3 — tối ưu dài hạn khi phát triển sản phẩm):**
   - **Gộp vật lý 78 biến thể `slidekit`:** 26 `Slide*Template` hiện đã có lớp bọc CSS variables chuẩn, nhưng bên trong vẫn ủy quyền cho 78 file TSX cũ (`academic-editorial`, `obsidian-kinetic`, `blueprint-studio`); `chalkboard` dùng nền `#14261c` bọc ngoài bản editorial. Có thể gộp về 26 file thuần dùng `--slide-*` CSS vars nếu muốn giảm số lượng file từ 268 xuống ~70.
   - **Gỡ alias `"classic"` / `"notebook"` ở `mdx-book-studio`:** vẫn được giữ trong `BOOK_THEMES` để không làm gãy các sách mẫu cũ dùng `book.yaml` `theme: classic|notebook`.
   - **Làm giàu nội dung từng nhóm chuyên môn:** bộ 26 `Video*Scene` và 26 `Book*Section` đã có khung chuẩn, sẵn sàng mở rộng từng nhóm (`opening`, `theory`, `analysis`, `practice`, `stem`) theo nhu cầu bài giảng và sách thật.
