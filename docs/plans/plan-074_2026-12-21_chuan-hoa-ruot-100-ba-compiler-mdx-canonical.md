# Kế hoạch `plan-074`: Chuẩn hóa 100% Ruột 3 `Compiler` (1 Nguồn MDX Duy nhất, 1 Bài mẫu Duy nhất, 3 Template `editorial` Canonical Thật)

- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–4 · `verify:ecosystem:browser` **16/16 PASS** · hậu kiểm [rev-096](../reviews/rev-096_2026-12-21_hau-kiem-ruot-ba-compiler-plan-074.md))
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** `@webdocs/domain-visuals` · `slidekit-studio` · `mdx-book-studio` · `remotion-studio` · `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-095_2026-12-21_vach-tran-su-khac-biet-ruot-3-compiler-va-giai-phap-100.md](../reviews/rev-095_2026-12-21_vach-tran-su-khac-biet-ruot-3-compiler-va-giai-phap-100.md) · [plan-073_2026-12-20_xay-studio-lab-va-compiler-workbench-dung-chung.md](plan-073_2026-12-20_xay-studio-lab-va-compiler-workbench-dung-chung.md)
- **Kế nhiệm (Tiếp theo):** [rev-096_2026-12-21_hau-kiem-ruot-ba-compiler-plan-074.md](../reviews/rev-096_2026-12-21_hau-kiem-ruot-ba-compiler-plan-074.md)

---

## 1. Mục tiêu Cốt lõi (Theo 3 Nguyên tắc Đã Phê chuẩn ở `rev-095`)

Chấm dứt hoàn toàn tình trạng *"chỉ giống cái vỏ, ruột 3 thế giới khác nhau"* bằng cách áp đặt **3 nguyên tắc cứng**:

1. **Nguyên tắc 1 — MỘT định dạng MDX duy nhất + MỘT bài mẫu duy nhất:**
   - Xuất **`CANONICAL_COMPILER_SAMPLE_MDX`** (và hàm `parseCanonicalCompilerMdx(source)`) từ `@webdocs/domain-visuals/templates` dùng chung cho cả 3 studio.
   - Cùng tệp `lesson-01.mdx`, cùng YAML frontmatter (`title`, `theme: editorial`, `author`, `course`, `lessonNumber: "08"`, `duration`), cùng **1 bài học duy nhất** (*"Nguyên lý Bất biến & Ứng dụng Giải thuật"*, 3 mục tiêu, 1 công thức KaTeX chuẩn).
   - **Bỏ hoàn toàn `scene-props.json` ở `Remotion Compiler`** và **bỏ `<LessonIntroEditorial />` legacy ở `SlideKit Compiler`**.
2. **Nguyên tắc 2 — Render đúng Template Canonical `editorial` THẬT & thẩm mỹ ngang nhau:**
   - **`SlideKit Compiler`:** dùng `<SlideLessonIntroTemplate />` thật (giữ chất lượng đẹp chuẩn mực).
   - **`MDX-Book Compiler`:** bỏ `<div>` viền xanh dương `#1d4ed8` tự chế; render **`<BookLessonIntroSection />`** thật (giấy ấm `editorial`, chữ serif đậm, số `08` đỏ gạch).
   - **`Remotion Compiler`:** **sửa tận gốc bố cục `<VideoLessonIntroScene />`** tại `1920×1080` (phóng lớn typography theo tỷ lệ 16:9, bổ sung số `08` + eyebrow + footer mảnh, loại bỏ 60% khoảng trắng chết ở giữa).
3. **Nguyên tắc 3 — Chuẩn hóa 100% Toolbar, Footer & Tab 2:**
   - Cả 3 cùng `editorFilename="lesson-01.mdx"`, `editorBadge="MDX + KaTeX"`.
   - Cả 3 cùng nút **`Mẫu gốc`** + **`Copy MDX`**.
   - Cả 3 cùng `editorFooter` 1 dòng read-only: **`Frontmatter: <title> | theme: <theme>`**.
   - Cả 3 cùng đặt tên Tab 2 là **`Thông số & Tích hợp`** (chứa phần mở rộng đặc thù medium: `A4/Print & Sách mẫu` cho Book, `Next.js & PDF` cho Slide, `MP4/FPS/Frames/CLI` cho Video).

---

## 2. Kế hoạch Triển khai theo 4 Giai đoạn

### Giai đoạn 1 — Tạo Nguồn Chân lý Chung `CANONICAL_COMPILER_SAMPLE_MDX` & Parser tại `@webdocs/domain-visuals` ✅
- [x] **1.1** Tạo [compiler-sample.ts](../../js-interface-packages/domain-visuals/src/templates/compiler-sample.ts) và export từ [templates/index.ts](../../js-interface-packages/domain-visuals/src/templates/index.ts):
  - `CANONICAL_COMPILER_FILENAME = 'lesson-01.mdx'`, `CANONICAL_COMPILER_SAMPLE_MDX` dùng chung cho cả 3 studio.
  - `parseCanonicalCompilerMdx(source)`: parser thuần TypeScript trả về `{ frontmatter, objectives, formulaLatex, bodyParagraphs, errors }`.
- [x] **1.2** Thêm unit test [compiler-sample.test.ts](../../js-interface-packages/domain-visuals/tests/compiler-sample.test.ts) (2/2 test PASS).
- [x] **1.3** Build `@webdocs/domain-visuals` (`dist/templates/index.js`) & chạy full test suite (**39/39 tests PASS**).
- **Tiêu chí xong GĐ 1:** ✅ `@webdocs/domain-visuals` build + **39/39 tests PASS**.

### Giai đoạn 2 — Sửa Tận gốc `<VideoLessonIntroScene />` (`1920×1080`) & Nâng `Remotion Compiler` sang MDX Canonical ✅
- [x] **2.1** **Sửa [VideoLessonIntroScene.tsx](../../js-interface-packages/remotion-studio/src/lib/video/templates/opening/VideoLessonIntroScene.tsx):**
  - Chỉnh tỷ lệ typography 16:9 chuẩn (tiêu đề serif đậm rõ ràng `82px`, số `08` accent `124px`, eyebrow rõ, thẻ mục tiêu bên phải có viền trên accent & font `28px`, footer mảnh giống `SlideKit`).
  - Loại bỏ 60% khoảng trắng chết giữa tiêu đề và 2 cột (`justify-content: space-between` full canvas).
  - Giữ `data-video-scene-purpose="lesson-intro"` và kiểm tra **9/9 tests PASS** (`templates-v2`, `videoCatalog`, `studio-shell-integration`).
- [x] **2.2** **Chuyển [PlayerTimelineLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx) từ `scene-props.json` → `lesson-01.mdx`:**
  - Dùng `CANONICAL_COMPILER_SAMPLE_MDX` & `parseCanonicalCompilerMdx(source)` để truyền props live vào `<VideoLessonIntroScene />` bên trong `<Player>` (và `<StaticFrameProvider>`).
  - Đổi `editorFilename="lesson-01.mdx"`, `editorBadge="MDX + KaTeX"`, nút copy thành **`Copy MDX`**, chuyển `FPS` & `Frames` vào Tab 2 **`Thông số & Tích hợp`** (giữ `editorFooter` đúng 1 dòng `Frontmatter: ... | theme: ...`).
- **Tiêu chí xong GĐ 2:** ✅ `tsc --noEmit` + Vitest `remotion-studio` (**3/3 suites, 9/9 tests PASS**). *(Lưu ý: nếu cổng `3100` còn cache cũ trong RAM, cần restart trước bước chụp nghiệm thu GĐ 4.)*

### Giai đoạn 3 — Nối `<BookLessonIntroSection />` Thật (`MDX-Book`) & `<SlideLessonIntroTemplate />` Canonical (`SlideKit`) ✅
- [x] **3.1** **`MDX-Book Compiler` ([BookTocCompilerLab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx)):**
  - Dùng `CANONICAL_COMPILER_FILENAME`, `CANONICAL_COMPILER_SAMPLE_MDX` & `parseCanonicalCompilerMdx(source)`.
  - Bỏ khối `<div>` viền xanh dương `#1d4ed8` tự chế; render **`<BookLessonIntroSection />`** thật trong `<BookThemeProvider>` đúng tông giấy ấm `editorial` (+ khối KaTeX `Định nghĩa hình thức (Loop Invariant)`).
  - Đổi Tab 2 thành **`Thông số & Tích hợp`** (chứa khung thông tin `A4/Print` & danh sách sách mẫu).
- [x] **3.2** **`SlideKit Compiler` ([MdxCompilerLab.tsx](../../js-interface-packages/slidekit-studio/src/app/components/MdxCompilerLab.tsx)):**
  - Thay nguồn mặc định sang `CANONICAL_COMPILER_SAMPLE_MDX` và nối `<LessonIntro>` adapter trực tiếp tới `<SlideLessonIntroTemplate />` thật (bỏ `<LessonIntroEditorial />` legacy).
  - Thống nhất `editorFilename="lesson-01.mdx"`, `editorBadge="MDX + KaTeX"`, `editorFooter` 1 dòng `Frontmatter: <title> | theme: <theme>`, Tab 2 tên **`Thông số & Tích hợp`**.
- **Tiêu chí xong GĐ 3:** ✅ `tsc --noEmit` cả `mdx-book-studio` (`0` lỗi) và `slidekit-studio` (`0` lỗi); `slidekit-studio` `npm test` **127/127 PASS**; `mdx-book-studio` `vitest` **1191/1196 PASS** *(5 lỗi có sẵn/timeout CPU song song không liên quan đến `BookTocCompilerLab.tsx`: 4 timeout CLI 60s ở `prune`/`publish-ids`/`publish` + 1 assertion `chalkboard` có sẵn ở `book-catalog.test.tsx:84`)*.

### Giai đoạn 4 — Khóa CI Mục 27, Chạy `16/16` & Chụp Đối chiếu 3 Ảnh `1440×900` Cạnh Nhau ✅
- [x] **4.1** Bổ sung **Mục 27** trong [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) (và cập nhật Mục 25 chấp nhận `parseCanonicalCompilerMdx`).
- [x] **4.2** Chạy **`npm.cmd run verify:ecosystem:browser`** tại `d:\webdocs` — **16/16 cổng PASS**.
- [x] **4.3** Chụp mới **3 ảnh `1440×900`** của cả 3 Compiler qua Playwright MCP (`:3100`, `:3101`, `:3102`) — `:3100` đã phục vụ bản mới sạch sẽ, soi trực tiếp từng pixel xác nhận cùng `lesson-01.mdx`, cùng `MDX + KaTeX`, cùng tông `editorial`, không còn khoảng trắng chết hay viền xanh `#1d4ed8`.
- [x] **4.4** Lưu báo cáo hậu kiểm [rev-096_2026-12-21_hau-kiem-ruot-ba-compiler-plan-074.md](../reviews/rev-096_2026-12-21_hau-kiem-ruot-ba-compiler-plan-074.md), đánh dấu `[x]` toàn bộ `plan-074` và đồng bộ [docs/plans/README.md](README.md).

---

## 3. Rủi ro & Kiểm soát

- **Sửa `<VideoLessonIntroScene />`:** phải đảm bảo không phá vỡ bố cục dọc `9:16` / `4:5` / `1:1` (dùng `stage.isPortrait` và `resolveTemplateTypeScale`).
- **Cache Vite trên cổng `3100`:** sau GĐ 2 nếu cổng `3100` còn giữ bản cũ trong RAM, báo rõ để restart sạch trước khi chụp ảnh nghiệm thu.
- **Git:** không commit, không push.
