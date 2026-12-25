# Kế hoạch Sửa Triệt để Lỗi Thị giác 28 Templates & Xây dựng Cổng Kiểm định Bounding-Box (`plan-049`)

- **Ngày:** 2026-12-17
- **Phạm vi:** `VideoSceneScaffold`, `VideoSceneShell`, toàn bộ **28/28 canonical templates** (+ 19 tệp có mẫu `accentSoft` + `accent`), và bộ test đo bounding-box trên trình duyệt trong `js-interface-packages/remotion-studio/`.
- **Tài liệu chuẩn đối chiếu:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) (Mục 7–8) · [remotion-studio/AGENTS.md](../../js-interface-packages/remotion-studio/AGENTS.md)
- **Tiền nhiệm (Trước đó):** [rev-049](../reviews/rev-049_2026-12-17_phan-tich-loi-thi-giac-va-checklist-ra-soat-toan-thu-vien.md) · [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [plan-048](plan-048_2026-12-17_tai-thiet-ke-va-tinh-chinh-88-component-tuan-thu-design-001.md)
- **Kế nhiệm (Tiếp theo):** [rev-050](../reviews/rev-050_2026-12-17_hau-kiem-thi-giac-bounding-box-28-templates.md) *(Báo cáo hậu kiểm thị giác & bounding-box 28/28 templates)*
- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–4 — **168/168 lượt đo trình duyệt PASS** · [rev-050](../reviews/rev-050_2026-12-17_hau-kiem-thi-giac-bounding-box-28-templates.md))

---

## 1. Lộ trình 4 Giai đoạn

| Giai đoạn | Mục tiêu chính | Phạm vi | Trạng thái |
| :---: | :--- | :--- | :---: |
| **GĐ 1** | **Sửa lõi `VideoSceneScaffold` & `VideoSceneShell`:** An toàn flex overflow (`flex-start` + `minHeight: 0`), tách cỡ tiêu đề scene co theo `stage`, `surfaceMode='read'` frameless mặc định (≤ 2 lớp bề mặt), ẩn `groupTag` mặc định (`showDevMeta = false`). | `VideoSceneScaffold.tsx`, `VideoSceneShell.tsx`, `video-template-helpers.ts` | [x] ✅ Hoàn tất |
| **GĐ 2** | **Xử lý triệt để tương phản `accent`-on-`accentSoft`:** Chuyển chữ công thức/nội dung chính trên nền `accentSoft` sang `theme.colors.textPrimary` ở cả Dark và Light theme. | **19 tệp** trong `src/lib/` (ưu tiên 17 template trong `video/templates/`) | [x] ✅ Hoàn tất |
| **GĐ 3** | **Rà soát & Chuẩn hóa Mật độ / Tỷ lệ trên đủ 28/28 Templates:** Khoảng thở đáy, co kích thước theo `stage`, bỏ vạch nhấn lặp lại trên đủ 5 nhóm (`opening/` 4, `theory/` 6, `analysis/` 6, `practice/` 6, `stem/` 6). | **28/28 templates** | [x] ✅ Hoàn tất |
| **GĐ 4** | **Xây dựng Cổng Kiểm định Bounding-Box trên Trình duyệt & Xuất `rev-050`:** Chế độ render cô lập template + script Playwright đo `getBoundingClientRect()` (28 templates × 3 viewport × 2 theme) đạt `0 overflow, 0 overlap, header ≤ 24%`, kèm `tsc`, `vite build`, `vitest`. | Browser audit harness + `rev-050` | [x] ✅ Hoàn tất (168/168 PASS · [rev-050](../reviews/rev-050_2026-12-17_hau-kiem-thi-giac-bounding-box-28-templates.md)) |

---

## 2. Chi tiết Kỹ thuật Từng Giai đoạn

### Giai đoạn 1: Sửa lõi `VideoSceneScaffold` & `VideoSceneShell`
- [x] **Chống tràn ngược & bảo vệ `minHeight: 0`:**
  - Tại `VideoSceneScaffold.tsx` và `VideoSceneShell.tsx`, đổi `justifyContent: 'center'` trên khung thân thành `justifyContent: 'flex-start'` kết hợp `minHeight: 0` và `marginBlock: 'auto'` an toàn khi nội dung nhỏ hơn khung, đảm bảo khối con không bao giờ tràn ngược lên đè vỡ viền trên.
  - Giữ khoảng thở rõ ràng giữa `<header>`, thân scene và `<footer>` / progress bar.
- [x] **Cỡ tiêu đề scene thích ứng theo `stage` (`Viewport-Aware Header`):**
  - Không dùng `theme.typography.titleSize` (`96px` dành cho `TitleCard`) cho tiêu đề của `VideoSceneScaffold`.
  - Co cỡ tiêu đề theo `stage.height` / `stage.width` (tối đa `54px` ở 1920×1080 và co theo `stageScale` ở 1280×720 / 9:16), đảm bảo toàn bộ `<header>` chiếm **≤ 22–24%** chiều cao stage.
- [x] **Quy tắc ≤ 2 lớp bề mặt (`surfaceMode='read'` frameless mặc định):**
  - Đổi mặc định hiển thị khung thân của `surfaceMode='read'` sang **frameless** (không bọc card viền + `borderTop: 3px` chồng lên các thẻ nội dung bên trong); giữ tùy chọn `'persuade'` / `'operate'` khi cần khung nhấn riêng.
- [x] **Ẩn metadata nội bộ (`showDevMeta = false`):**
  - Thêm prop `showDevMeta?: boolean` (mặc định `false`) vào `VideoSceneTemplateBaseProps` / `VideoSceneScaffoldProps`; chỉ hiển thị `groupTag` (`THEORY · 01`, `STEM · 02`, ...) khi `showDevMeta === true`.
- **Tiêu chí chấp nhận GĐ 1:** Lỗi tràn viền trên, tiêu đề 96px, khung card lồng 4 tầng và nhãn `THEORY · 01` trên ảnh chụp `VideoConceptDefinitionScene` biến mất hoàn toàn; `tsc` & `videoCatalog.test.tsx` PASS.

### Giai đoạn 2: Xử lý Triệt để Tương phản `accent`-on-`accentSoft` (11 tệp thực tế có lỗi tương phản)
- [x] Quét toàn bộ 39 tệp có `accentSoft` trong `src/lib/`, xác định chính xác **11 tệp** có chữ `theme.colors.accent` / `resolvedAccent` đặt trực tiếp trên nền `theme.colors.accentSoft` (`VideoConceptDefinitionScene`, `VideoPropertyAxiomsScene`, `VideoIntuitionAnalogyScene`, `VideoChemistryReactionScene`, `VideoPhysicsExperimentLabScene`, `VideoStepDerivationScene`, `VideoSummaryChecklistScene`, `VideoClosingQaScene`, `VideoSplitComparisonScene`, `TraceTruthTable`, `CodeHttpApiPlayground`).
- [x] Với mọi khối chứa công thức toán (`TheoryRichText` / `Latex`), kết luận hoặc nội dung đọc chính nằm trên nền `theme.colors.accentSoft`: đã đổi màu chữ chính sang `theme.colors.textPrimary` (`textSecondary` cho `{speaker}` phụ).
- [x] `npx.cmd tsc --noEmit` PASS và `npx.cmd vitest run tests/lib/video/videoCatalog.test.tsx tests/lib/contracts.test.tsx` (124/124) PASS.
- **Tiêu chí chấp nhận GĐ 2:** 0 công thức hoặc nội dung chính nào dùng chữ `accent` trên nền `accentSoft`.

### Giai đoạn 3: Rà soát & Chuẩn hóa Mật độ / Tỷ lệ trên đủ 28/28 Templates
- [x] Rà soát từng nhóm `opening/` (4), `theory/` (6), `analysis/` (6), `practice/` (6), `stem/` (6):
  - Bổ sung `resolveTemplateTypeScale(theme, stage)` trong `video-template-helpers.ts`, loại bỏ toàn bộ `theme.typography.titleSize` (`96px`) và `theme.typography.headingSize` (`56px`) quá khổ trong thân 28 templates (`RAW_TITLE_HEADING_IN_28_TEMPLATES=0`).
  - Loại bỏ vạch nhấn trùng lặp trên thẻ con tại `VideoAgendaRoadmapScene`, `VideoProcessFrameworkScene`, `VideoTheoremCorollaryScene`, `VideoTheoremProofScene`.
  - Đảm bảo SVG minh họa co theo `maxHeight: typeScale.svgMaxH` (`160 * scale`) ở cả `1920×1080`, `1280×720` và `1080×1920`, không chạm sát thanh progress bar ở đáy.
- **Tiêu chí chấp nhận GĐ 3:** Toàn bộ 28/28 templates cân đối tỷ lệ ở cả 3 viewport và 2 theme.

### Giai đoạn 4: Cổng Kiểm định Đo Bounding-Box trên Trình duyệt & Xuất `rev-050`
- [x] **Endpoint/Chế độ render cô lập trong Showcase App:** Đã thêm `src/app/audit/TemplateGeometryAuditHarness.tsx` và nối vào `src/main.tsx` qua query `?auditTemplate=<purpose|matrix>&theme=<id>&w=<w>&h=<h>`.
- [x] **Script & Đo thực tế Playwright (`scripts/verify-template-geometry.mjs`):**
  - Đã chạy thực tế trên trình duyệt qua MCP `playwright` cho **28 templates × 3 viewports (`1920×1080`, `1280×720`, `1080×1920`) × 2 themes (`modern`, `editorial`) = 168 lượt đo** — đạt **168/168 PASS** (`0 overflow`, `0 overlap`, `headerRatio ≤ 0.24`, `hasLeakedGroupTag = false`).
- [x] `npx.cmd tsc --noEmit` PASS, `npm.cmd run build` (`vite build`) PASS, `npx.cmd vitest run tests/lib/video/videoCatalog.test.tsx tests/lib/contracts.test.tsx` (124/124) PASS và đã xuất [rev-050](../reviews/rev-050_2026-12-17_hau-kiem-thi-giac-bounding-box-28-templates.md).

---

## 3. Ràng buộc
- **Tương thích ngược:** Không xóa hay đổi tên các props công khai hiện có của 28 templates (`groupTag`, `surfaceMode`, v.v. vẫn nhận bình thường).
- **Phạm vi dự án:** Chỉ chỉnh sửa trong `js-interface-packages/remotion-studio/`; nếu cần cài thêm package (ví dụ `playwright` devDependency nếu máy chưa có sẵn) sẽ hỏi chủ dự án trước khi cài hoặc dùng Chrome/Playwright MCP sẵn có.
