# Kế hoạch `plan-032`: Tối ưu dài hạn P3 từ `rev-017` trên `js-interface-packages` & `fastdocs`

- **Mã tài liệu:** `plan-032`
- **Ngày lập:** 2026-12-15
- **Trạng thái:** ✅ Hoàn thành (6/6 giai đoạn hoàn thành)
- **Tiền nhiệm (Trước đó):** [rev-017](../reviews/rev-017_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-031.md) · [plan-031](plan-031_2026-12-15_giai-quyet-triet-de-ton-dong-rev-016-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [rev-018](../reviews/rev-018_2026-12-16_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-032.md)
- **Phạm vi:** `js-interface-packages/slidekit-studio`, `js-interface-packages/remotion-studio`, `js-interface-packages/mdx-book-studio`, `fastdocs`, `scripts/`, `docs/guides/`

---

## 1. Mục tiêu & 3 Trụ cột P3 từ `rev-017`

Kế hoạch này thực hiện trọn vẹn 3 khuyến nghị tối ưu dài hạn (P3) được nêu trong [rev-017](../reviews/rev-017_2026-12-15_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-031.md):

1. **Hợp nhất 78 file TSX kế thừa ở `slidekit-studio` → 26 component thuần `Slide*Template.tsx`:**
   - Xóa bỏ tình trạng nhân bản 3 biến thể style tách file (`academic-editorial.tsx`, `obsidian-kinetic.tsx`, `blueprint-studio.tsx`) trên 26 mục đích slide (`78` file TSX).
   - Mỗi mục đích slide trở thành **1 component thuần duy nhất** (`Slide*Template.tsx`) đọc trực tiếp `useSlideTheme()` và CSS variables `--slide-*` của cả 4 theme chuẩn (`editorial`, `modern`, `blueprint`, `chalkboard`).
2. **Dọn sạch alias theme cũ (`classic` / `notebook`) ở `mdx-book-studio` & `fastdocs`:**
   - Di trú 6 sách mẫu trong `mdx-book-studio/examples/books/*/book.yaml` (`5` sách `classic` → `editorial`, `1` sách `notebook` → `blueprint`; `modern-sample` giữ nguyên `modern`).
   - Gỡ bỏ hoàn toàn alias `"classic"` và `"notebook"` khỏi `BOOK_THEMES`, `BookTheme`, các component tích hợp (`fast-scene-view.tsx`, `fast-table-view.tsx`, `domain-figure-view.tsx`), CSS `[data-style]` selectors và test liên quan; chạy `npm.cmd run sync:mdx-books` ở `fastdocs`.
3. **Làm giàu chiều sâu 26 `Video*Scene` (`remotion-studio`) & 26 `Book*Section` (`mdx-book-studio`) + Showcase/Preview + Khóa CI Mục 13:**
   - Nâng cấp 26 `Video*Scene` theo đặc thù nhóm (`opening`, `theory`, `analysis`, `practice`, `stem`) và đăng ký mục `Video Scene Templates (26)` vào `remotion-studio/src/app/showcase/registry.tsx` (`@remotion/player`).
   - Nâng cấp 26 `Book*Section` theo đặc thù học thuật/tương tác, bổ sung rule `[data-block="book-section"]` vào `blocks.css` của cả 4 theme (`editorial`, `modern`, `blueprint`, `chalkboard`), thêm trang preview vào `mdx-book-studio/src/app/`, đồng bộ `fastdocs`.
   - Khóa kiểm định tự động **Mục 13** trong `scripts/verify-interface-symmetry.mjs` (cấm file nhân bản 3 style ở `slidekit` và bắt buộc `BOOK_THEMES` đúng 4 theme chuẩn) và cập nhật `docs/guides/guide-004`.

---

## 2. Hai điểm xác nhận với chủ dự án trước khi xóa/gỡ

> [!IMPORTANT]
> Trong quá trình thực hiện kế hoạch, cần xác nhận rõ hai quyết định có tính phá vỡ tương thích ngược (breaking cleanup):
> 1. **GĐ 1–2 (`slidekit-studio`):** Đồng ý **xóa vĩnh viễn 78 file TSX tách style cũ** (`academic-editorial.tsx`, `obsidian-kinetic.tsx`, `blueprint-studio.tsx` trong 26 thư mục mục đích) sau khi đã thay thế bằng 26 file `Slide*Template.tsx` dùng `useSlideTheme()` + CSS vars `--slide-*`?
> 2. **GĐ 3 (`mdx-book-studio` & `fastdocs`):** Đồng ý **gỡ bỏ hoàn toàn alias `"classic"` và `"notebook"`** khỏi `BOOK_THEMES` / `BookTheme` / CSS `[data-style]` sau khi di trú 6 `book.yaml` mẫu sang `editorial` và `blueprint`?

---

## 3. Lộ trình 6 Giai đoạn

### Giai đoạn 1: Hợp nhất 14 mục đích đầu của `slidekit-studio` (`opening/` 4 + `theory/` 4 + `analysis/` 6) ✅
- [x] **Bước 1.1:** Kiểm tra `slidekit-studio/src/lib/slide/templates/` đối với 14 mục đích thuộc `opening/` (4), `theory/` (4), `analysis/` (6).
- [x] **Bước 1.2:** Tạo 14 component thuần `Slide*Template.tsx` (1 file/mục đích) dùng `useSlideTheme()` và CSS variables `--slide-*` tương thích cả 4 theme (`editorial`, `modern`, `blueprint`, `chalkboard`).
- [x] **Bước 1.3:** Giữ export tương thích tạm thời ở `<purpose>/index.ts` trong giai đoạn chuyển tiếp trước GĐ 2 để `registry.ts` và `src/app/` chưa gãy build trong lúc chưa xong GĐ 2.
- [x] **Bước 1.4:** Xóa 42 thư mục/file TSX style cũ của 14 mục đích này.
- [x] **Kiểm chứng GĐ 1:** `npx.cmd tsc --noEmit` (`exit 0`), `npm.cmd test` (`119/119 pass`), `node scripts/verify-interface-symmetry.mjs` (`12/12 PASS`).

### Giai đoạn 2: Hợp nhất 12 mục đích còn lại của `slidekit-studio` (`practice/` 6 + `stem/` 6) & cập nhật `registry` / `src/app/` ✅
- [x] **Bước 2.1:** Tạo 12 component thuần `Slide*Template.tsx` cho 12 mục đích thuộc `practice/` (6) và `stem/` (6), dùng `useSlideTheme()` và `--slide-*`.
- [x] **Bước 2.2:** Xóa 36 thư mục/file TSX style cũ còn lại (`42 + 36 = 78` thư mục style cũ đã dọn sạch).
- [x] **Bước 2.3:** Cập nhật `slidekit-studio/src/lib/slide/templates/registry.ts` trỏ thẳng về 26 `Slide*Template.tsx` mới (`component` gắn trực tiếp trong `SLIDE_TEMPLATE_REGISTRY`).
- [x] **Bước 2.4:** Bổ sung bộ chọn 4 theme chuẩn (`editorial`, `modern`, `blueprint`, `chalkboard`) tại `slidekit-studio/src/app/components/PropsEditor.tsx`.
- [x] **Bước 2.5:** Cập nhật `catalog-integrity.test.ts` (khóa `0` thư mục style cũ còn sót) và `slidekit-studio/AGENTS.md`.
- [x] **Kiểm chứng GĐ 2:** `LEGACY_DIR_COUNT=0`, `npx.cmd tsc --noEmit` (`exit 0`), `npm.cmd test` (`119/119 pass`), `node scripts/verify-interface-symmetry.mjs` (`12/12 PASS`).

### Giai đoạn 3: Di trú `book.yaml` & dọn sạch alias `"classic"` / `"notebook"` ở `mdx-book-studio` & `fastdocs` ✅
- [x] **Bước 3.1:** Cập nhật 6 `book.yaml` trong `mdx-book-studio/examples/books/*/`:
  - `block-samples`, `calculus-intro`, `calculus-models`, `derivative`, `derivative-showcase`: `theme: classic` → `theme: editorial`
  - `notebook-sample`: `theme: notebook` → `theme: blueprint`
  - (`modern-sample`: giữ nguyên `theme: modern`)
- [x] **Bước 3.2:** Gỡ alias `"classic"` và `"notebook"` khỏi `BOOK_THEMES`, `BookTheme`, `resolveBookTheme`, `BookStyleContext`, `read-book.ts`, `scaffold.ts`, `fast-scene-view.tsx`, `fast-table-view.tsx`, `domain-figure-view.tsx`, `src/app/` (`design-choice.ts`, `theme-choice.tsx`, `preview.css`), CSS `[data-style]` selectors và các unit test (`tests/` + `compile-baseline.json`); đồng bộ `fastdocs/src/components/reader/MdxReaderShell.tsx`.
- [x] **Bước 3.3:** Chạy `npm.cmd run build:lib` (`mdx-book-studio`) và `npm.cmd run sync:mdx-books` (`fastdocs`).
- [x] **Kiểm chứng GĐ 3:** `mdx-book-studio` `tsc --noEmit` (`exit 0`), `fastdocs` `tsc --noEmit` (`exit 0`), `mdx-book-studio` Vitest (`47` file pass ở lượt chạy tổng + `demo-design.test.ts` `15/15`, `reading-options.test.ts` `20/20`, `compile-baseline.test.ts` `9/9` pass sau chỉnh sửa), `node scripts/verify-interface-symmetry.mjs` (`12/12 PASS`).

### Giai đoạn 4: Làm giàu 26 `Video*Scene` (`remotion-studio`) & đăng ký Showcase ✅
- [x] **Bước 4.1:** Nâng cấp `VideoSceneScaffold.tsx` (`groupTag`, `accentStrip`) và toàn bộ 26 `Video*Scene` theo đặc thù 5 nhóm (`opening` 4, `theory` 4, `analysis` 6, `practice` 6, `stem` 6) với motion lệch pha (`useSafeFrame`, `resolveStaggeredReveal`, `useMotionProgress`) và dữ liệu/đồ họa STEM tiếng Việt.
- [x] **Bước 4.2:** Đăng ký nhóm `Video Scene Templates (26)` vào `remotion-studio/src/app/showcase/subgroups.ts` & `remotion-studio/src/app/showcase/registry.tsx` (`@remotion/player`, `1280×720`, `30fps`, `90` frames) và cập nhật `tests/app/showcase/subgroups.test.ts` (`330` items).
- [x] **Kiểm chứng GĐ 4:** `remotion-studio` `npx.cmd tsc --noEmit` (`exit 0`), `npm.cmd test` (`161/161 pass`, 11 suites), `node scripts/verify-interface-symmetry.mjs` (`12/12 PASS`).

### Giai đoạn 5: Làm giàu 26 `Book*Section` (`mdx-book-studio`), CSS 4 theme & trang preview ✅
- [x] **Bước 5.1:** Nâng cấp `book-section-scaffold.tsx` (`groupTag`) và toàn bộ 26 `Book*Section` theo đặc thù 5 nhóm (`opening` 4, `theory` 4, `analysis` 6, `practice` 6, `stem` 6) với nội dung học thuật STEM tiếng Việt, bảng/SVG/details đóng mở, giữ tương thích ngược mọi props.
- [x] **Bước 5.2:** Bổ sung rule `[data-block="book-section"]` vào `blocks.css` của cả 4 theme (`editorial`, `modern`, `blueprint`, `chalkboard`).
- [x] **Bước 5.3:** Thêm trang preview `#/templates` cho 26 `Book*Section` trong `mdx-book-studio/src/app/` (`components/book-templates-preview.tsx` + `BookStudioApp.tsx`).
- [x] **Bước 5.4:** Build `mdx-book-studio` (`npm.cmd run build:lib`) và đồng bộ `fastdocs` (`npm.cmd run sync:mdx-books`).
- [x] **Kiểm chứng GĐ 5:** `mdx-book-studio` `tsc --noEmit` (`exit 0`), `318/318` tests pass (`book-catalog.test.tsx`, `theme.test.ts`, `notebook-theme.test.ts`, `modern-theme.test.ts`), `fastdocs` `tsc --noEmit` (`exit 0`), `node scripts/verify-interface-symmetry.mjs` (`12/12 PASS`).

### Giai đoạn 6: Khóa CI Mục 13, cập nhật `guide-004` & kiểm chứng toàn cục ✅
- [x] **Bước 6.1:** Bổ sung **Mục 13** vào `scripts/verify-interface-symmetry.mjs`:
  - Cấm sự tồn tại của thư mục/file nhân bản 3 style (`academic-editorial`, `obsidian-kinetic`, `blueprint-studio`) trong `slidekit-studio/src/lib/slide/templates/`.
  - Bắt buộc `BOOK_THEMES` của `mdx-book-studio` chỉ chứa đúng 4 theme chuẩn (`editorial`, `modern`, `blueprint`, `chalkboard`), không còn `"classic"` / `"notebook"`.
  - Bắt buộc cả 4 file `themes/{editorial,modern,blueprint,chalkboard}/blocks.css` đều có selector `[data-block="book-section"]` và không còn `[data-style="classic"]` / `[data-style="notebook"]`.
- [x] **Bước 6.2:** Cập nhật `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md` (bổ sung Mục 5 chuẩn template thuần 1-file/mục-đích & 4 theme đồng bộ).
- [x] **Bước 6.3:** Chạy kiểm chứng toàn cục:
  - `node scripts/verify-interface-symmetry.mjs` → **13/13 PASS**
  - `tsc --noEmit` trên cả 6 gói (`ALL_6_TSC_PASS`: `scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`).
- [x] **Bước 6.4:** Đánh dấu hoàn thành toàn bộ các bước trong `plan-032` và đồng bộ `docs/plans/README.md`.
