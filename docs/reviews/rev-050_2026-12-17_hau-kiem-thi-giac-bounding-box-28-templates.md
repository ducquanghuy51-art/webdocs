# Báo cáo Hậu kiểm Thị giác & Đo Bounding-Box 28 Templates (`rev-050`)

- **Ngày hậu kiểm:** 2026-12-17
- **Phạm vi:** Toàn bộ **28/28 canonical `Video*Scene` templates** (`opening/` 4, `theory/` 6, `analysis/` 6, `practice/` 6, `stem/` 6) bọc trong `VideoSceneScaffold` / `VideoSceneShell`
- **Tài liệu chuẩn:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) (Mục 7–8) · [plan-049](../plans/plan-049_2026-12-17_sua-loi-thi-giac-28-templates-va-kiem-dinh-bounding-box.md)
- **Tiền nhiệm (Trước đó):** [plan-049](../plans/plan-049_2026-12-17_sua-loi-thi-giac-28-templates-va-kiem-dinh-bounding-box.md) · [rev-049](rev-049_2026-12-17_phan-tich-loi-thi-giac-va-checklist-ra-soat-toan-thu-vien.md)
- **Kế nhiệm (Tiếp theo):** [rev-051](rev-051_2026-12-17_danh-gia-thieu-sot-nghiem-trong-cua-design-001.md)

---

## 1. Kết quả Đo Hình học Thực tế trên Trình duyệt (Playwright — 168/168 PASS)

Chế độ render cô lập `?auditTemplate=matrix&theme=<id>&w=<w>&h=<h>` (`TemplateGeometryAuditHarness.tsx`) đã được chạy thực tế trên trình duyệt qua MCP `playwright` với bộ tiêu chí trong `scripts/verify-template-geometry.mjs`:
- `topOverlap <= 1px` & `bottomOverlap <= 1px` (không tràn ngược lên đè `<header>` hay đè xuống `<footer>` / progress bar).
- `verticalOverflow <= 2px` & `horizontalOverflow <= 2px` (`scrollHeight <= clientHeight + 2`, `scrollWidth <= clientWidth + 2`).
- `headerRatio <= 0.24` ở các khung 16:9 (`1920×1080` và `1280×720`).
- `hasLeakedGroupTag === false` (không rò rỉ `OPENING/THEORY/ANALYSIS/PRACTICE/STEM · <N>` ra UI người học).

| Tổ hợp Viewport × Theme | Số template đo | Số template PASS | Lỗi tràn / chồng lấn / rò rỉ |
| :--- | :---: | :---: | :---: |
| `1920×1080` · `modern` (Dark) | 28 | **28 / 28** | 0 |
| `1920×1080` · `editorial` (Light) | 28 | **28 / 28** | 0 |
| `1280×720` · `modern` (Dark) | 28 | **28 / 28** | 0 |
| `1280×720` · `editorial` (Light) | 28 | **28 / 28** | 0 |
| `1080×1920` · `modern` (Dark) | 28 | **28 / 28** | 0 |
| `1080×1920` · `editorial` (Light) | 28 | **28 / 28** | 0 |
| **Tổng cộng** | **168 lượt đo** | **168 / 168 (100%)** | **0** |

---

## 2. Tóm tắt Thay đổi Đã Thực hiện Trong `plan-049`

1. **GĐ 1 — Sửa lõi `VideoSceneScaffold` & `VideoSceneShell`:**
   - Đổi `justifyContent: 'center'` sang `justifyContent: 'flex-start'` + `minHeight: 0` + wrapper `marginBlock: 'auto'` an toàn.
   - Tách cỡ tiêu đề scene khỏi `titleSize` (`96px`), dùng `sceneTitleSize` co theo `stageScale` (tối đa `54px` ở 1080p).
   - Đặt `surfaceMode = 'read'` sang **frameless** mặc định (tối đa 2 lớp bề mặt), ẩn `groupTag` mặc định (`showDevMeta = false`), và sửa tương phản pill eyebrow.
2. **GĐ 2 — Xử lý triệt để tương phản `accent`-on-`accentSoft` (11 tệp):**
   - Chuyển toàn bộ chữ công thức / nội dung chính trên nền `accentSoft` sang `theme.colors.textPrimary` (`textSecondary` cho `{speaker}` phụ) ở 9 template + `TraceTruthTable` + `CodeHttpApiPlayground`.
3. **GĐ 3 — Chuẩn hóa Mật độ / Tỷ lệ trên đủ 28/28 Templates:**
   - Thêm `resolveTemplateTypeScale(theme, stage)` trong `video-template-helpers.ts`, loại bỏ toàn bộ `titleSize`/`headingSize` quá khổ (`RAW_TITLE_HEADING_IN_28_TEMPLATES=0`), bỏ vạch nhấn lặp trên thẻ con, và co SVG minh họa theo `maxHeight: typeScale.svgMaxH`.
4. **GĐ 4 — Cổng Kiểm định Hình học Trình duyệt:**
   - Thêm `src/app/audit/TemplateGeometryAuditHarness.tsx` (kích hoạt qua `?auditTemplate=...` trong `src/main.tsx`) và `scripts/verify-template-geometry.mjs`.

---

## 3. Kết quả Kiểm định Kỹ thuật Sau Chỉnh sửa Cuối

| Kiểm tra | Kết quả | Chi tiết |
| :--- | :---: | :--- |
| **Browser Geometry Gate (Playwright)** | **✅ 168/168 PASS** | 28 templates × 3 viewports × 2 themes (`failed: []`) |
| **`npx.cmd tsc --noEmit`** | **✅ PASS** | `exit 0` |
| **`npm.cmd run build` (`vite build`)** | **✅ PASS** | `exit 0` (3278 modules transformed) |
| **`npx.cmd vitest run tests/lib/video/videoCatalog.test.tsx tests/lib/contracts.test.tsx`** | **✅ PASS** | **2/2 files, 124/124 tests PASS** |
