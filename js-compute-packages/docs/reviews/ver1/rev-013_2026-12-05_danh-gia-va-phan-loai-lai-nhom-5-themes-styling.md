# Báo cáo Đánh giá & Phân loại lại Nhóm 5 (`themes-styling`)

- **Ngày:** 2026-12-05
- **Phạm vi:** `JSAtlas/scripts/sync-js-libraries.mjs`, 4 thư viện (`fastgeo`, `fastcalc`, `fastgraph`, `faststat`)
- **Trạng thái:** Đã triển khai `5a / 5b / 5c`

---

## 1. Vấn đề phát hiện khi kiểm toán

1. **Khóa cứng 13 symbol (`CANONICAL_THEME_SET`):** Nhiều API Theme thực tế bị văng sang nhóm khác:
   - `fastgeo`: `getGlobalTheme`, `setGlobalTheme`, `getThemeStyle` ở `3b`; `ctx.isThemesOn` ở `2c`.
   - `fastcalc`: `ctx.setTheme`, `ctx.setVariationTheme` ở `2c`.
   - `fastgraph`: `ThemeRegistry`, `TIKZ_THEMES`, `TIKZ_COLORS` ở `4b`.
   - `faststat`: `THEME_COUNT` ở `3b`; `parseCssColor`, `mixColor` ở `4a`.
2. **Trộn lẫn 3 mục đích tra cứu:** Chọn preset, đổi/tùy biến theme theo scope, và tính toán màu/WCAG/CSS.

---

## 2. Phân loại mới `5a / 5b / 5c`

- **5a (`themes-presets`) — Bộ Theme chuẩn & Tra cứu:** `THEMES`, `THEME_IDS`, `THEME_COUNT`, `getTheme`, `ThemeRegistry`, `BUILTIN_STYLE_THEMES`, `TIKZ_THEMES`, `ThemeId`, `ThemeSpec`, `ResolvedTheme`.
- **5b (`themes-scope`) — Tùy biến, Phạm vi & Trạng thái Theme:** `defineTheme`, `resolveTheme`, `withTheme`, `getGlobalTheme`, `setGlobalTheme`, `getThemeStyle`, `setTheme`, `setVariationTheme`, `isThemesOn`, `ctx.*`.
- **5c (`themes-color-wcag`) — Màu sắc, Tương phản WCAG & Xuất CSS:** `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars`, `parseCssColor`, `mixColor`, `SEMANTIC_RGB_COLORS`, `TIKZ_COLORS`.

---

## 3. Kết quả sau đồng bộ

- `fastgeo.ts`: `5a:6 | 5b:7 | 5c:4`
- `fastcalc.ts`: `5a:6 | 5b:5 | 5c:4`
- `fastgraph.ts`: `5a:8 | 5b:3 | 5c:5`
- `faststat.ts`: `5a:7 | 5b:3 | 5c:6`
- `npm run atlas:verify`: `8 passed, 0 failed`; `npm run atlas:build`: `built in 2.19s`.
