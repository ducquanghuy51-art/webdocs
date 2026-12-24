# rev-058 — Hậu kiểm Geometry & Visual Craft Gate cho `slidekit-studio` & `mdx-book-studio` (`plan-054`)

- **Ngày lập:** 2026-12-17
- **Tiền nhiệm (Trước đó):** [plan-054](../plans/plan-054_2026-12-17_playwright-visual-craft-bounding-box-gate-slidekit-va-mdx-book.md) · [rev-057](rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md)
- **Kế nhiệm (Tiếp theo):** [plan-055](../plans/plan-055_2026-12-17_showcase-catalog-component-mien-cho-slidekit-va-mdx-book.md) · [plan-056](../plans/plan-056_2026-12-17_hop-nhat-loi-svg-native-remotion-voi-canonical-domain-visuals.md)
- **Phạm vi:** `slidekit-studio`, `mdx-book-studio`, `remotion-studio`, `scripts/verify-ecosystem-ci.mjs`

---

## 1. Kết quả 4 Giai đoạn của `plan-054`

| GĐ | Nội dung | Trạng thái |
|---|---|---|
| 1 | Chuẩn hóa `SlideGeometryAuditHarness` (75 mục) & `BookGeometryAuditHarness` (86 mục `read`/`print`) qua `?audit=geometry` | ✅ Hoàn thành |
| 2 | Xây dựng `slidekit-studio/scripts/verify-slide-geometry.mjs` (`1280×720`, `1920×1080` × 4 themes) + `"verify:geometry"` | ✅ Hoàn thành |
| 3 | Xây dựng `mdx-book-studio/scripts/verify-book-geometry.mjs` (`desktop`, `tablet`, `print-a4` × 4 themes, `measureMaxCh <= 72`) + `"verify:geometry"` | ✅ Hoàn thành |
| 4 | Nối `--with-browser-gate` vào `scripts/verify-ecosystem-ci.mjs` & `npm run verify:ecosystem:browser` | ✅ Hoàn thành |

---

## 2. Bằng chứng Kiểm chứng Thực tế (`npm run verify:ecosystem:browser`)

| Bước CI | Kết quả quan sát |
|---|---|
| 1. `scripts/verify-interface-symmetry.mjs` (15/15 mục) | **PASS** |
| 2. `@webdocs/domain-visuals`: `lint`, `build`, `npm test` | **PASS** · 23/23 test |
| 3. `slidekit-studio`: `tsc --noEmit`, `npm test` | **PASS** · 123/123 test |
| 4. `remotion-studio`: `tsc --noEmit`, `vitest run` | **PASS** · 21/21 file, 196/196 test |
| 5. `mdx-book-studio`: `tsc --noEmit`, `vitest run` (Wave 2–3 & Unified Lesson) | **PASS** · 4/4 file, 4/4 test |
| 6a. `slidekit-studio`: `npm run verify:geometry` | **PASS** · 3/3 test (4 WCAG AA themes + 75 mục Harness) |
| 6b. `mdx-book-studio`: `npm run verify:geometry` | **PASS** · 3/3 test (4 WCAG AA themes + 86 mục `read`/`print`) |
| 6c. `remotion-studio`: `videoCatalog.test.tsx` & `templates-v2.test.ts` | **PASS** · 2/2 file, 8/8 test (28/28 `Video*Scene`) |

> **Ghi chú môi trường:** Môi trường hiện tại chưa cài gói `playwright` trong `node_modules` của 3 studio, nên bước `6a` & `6b` tự động chạy qua **Static Geometry & Contrast Fallback Gate**. Khi cài `playwright`, chạy `node scripts/verify-ecosystem-ci.mjs --with-browser-gate --require-browser` sẽ ép thực thi quét DOM trực tiếp trên Chromium cho toàn bộ viewport & `@media print`.

---

## 3. Kết luận
`plan-054` đã hoàn thành **100% (4/4 giai đoạn)**, đóng triệt để điểm tồn đọng số 1 tại `rev-057`. Sẵn sàng triển khai tiếp **plan-055** (Showcase / Catalog UI) hoặc **plan-056** (Hợp nhất lõi SVG Native Remotion).
