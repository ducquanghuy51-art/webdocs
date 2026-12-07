# Điều tra Nguyên nhân Chưa Đồng nhất ở Nhóm `5. Giao diện, Theme & Tùy biến` & Giải pháp Triệt để

**Mã tài liệu:** `rev-005`  
**Ngày lập:** 2026-12-05  
**Tham chiếu:** `JSAtlas/src/data/libraries/*.ts`, `JSAtlas/scripts/sync-js-libraries.mjs`

---

## 1. Thực trạng Quan sát được trên JSAtlas

Dù cả 4 gói đã có `src/themes/` và subpath `./themes`, khi mở nhóm **5. Giao diện, Theme & Tùy biến** trên `JSAtlas` vẫn thấy 4 gói hiển thị rất khác nhau:

- **`fastgeo` (8 mục):** Chỉ hiện `BuiltinThemeName`, `defineTheme`, `getGlobalTheme`, `getThemeStyle`, `setGlobalTheme`, `ThemeDefinition`, `ThemeElementName`, `ThemeKey` — **hoàn toàn thiếu** `THEMES`, `THEME_IDS`, `getTheme`, `resolveTheme`, `withTheme`, `toThemeCssVars`, `contrastRatio`, `relativeLuminance`, `resolveContrastSafeColor`.
- **`fastcalc` (14 mục):** Gọn và đúng nhất (`13` mục chuẩn ở `fastcalc/themes` + `Theme` ở `fastcalc/graphics`).
- **`fastgraph` (17 mục):** Các hàm theme lại gắn nhãn subpath **`[fastgraph/canvas]`** thay vì `[fastgraph/themes]`, kèm thêm `ThemeRegistry`, `TIKZ_COLORS`, `TIKZ_THEMES`, `BuiltinThemeName`.
- **`faststat` (46 mục):** Bị phình to bởi 20+ kiểu phụ `GeoTheme*`/`GeoArrowStyle`... và các hàm tiện ích đồ họa/nội bộ (`deepFreeze`, `mulberry32`, `hashElementKey`, `parseCssColor`, `sketchCircle`, `sketchLine`, `sketchRect`, `generateHandHachure`, `generateWatercolorWash`, `THEME_COUNT`).

---

## 2. Nguyên nhân Gốc rễ (3 Điểm Nghẽn)

### Nguyên nhân 1 — `fastgeo.js/src/types/index.d.ts` chưa khai báo bộ API chuẩn của `./themes`
- `fastgeo.js` là gói duy nhất dùng `.d.ts` viết tay (`src/types/index.d.ts`) và trỏ cả `exports["."].types` lẫn `exports["./themes"].types` vào cùng file đó.
- File `src/types/index.d.ts` vẫn giữ 8 khai báo cũ từ `src/drivers/theme.js` (`getGlobalTheme`, `setGlobalTheme`, `getThemeStyle`, ...) và **chưa khai báo** 10+3 biểu tượng chuẩn trong `src/themes/index.js`. Vì `sync-js-libraries.mjs` đọc từ `.d.ts` nên `JSAtlas` không thấy các hàm mới của `fastgeo/themes`.

### Nguyên nhân 2 — `fastgraph.js` re-export trùng qua `./canvas` và thứ tự duyệt alphabet trong `sync-js-libraries.mjs`
- `fastgraph.js/src/drivers/canvas.ts` (và `svg.ts`) vẫn re-export toàn bộ `THEMES`, `THEME_IDS`, `getTheme`, `contrastRatio`, ...
- Trong `sync-js-libraries.mjs`, các subpath được sort theo alphabet (`./canvas` đứng trước `./themes`!). Vì `seenSymbols` ghi nhận symbol ở subpath đầu tiên gặp phải, toàn bộ API theme của `fastgraph` bị gắn nhãn `[fastgraph/canvas]` thay vì `[fastgraph/themes]`.

### Nguyên nhân 3 — `faststat.js` export quá nhiều type chi tiết & helper nội bộ trong `./themes`, và `sync-js-libraries.mjs` gom mọi `type` có chữ `Theme` vào Nhóm 5
- `faststat.js/src/themes/index.ts` export cả tiện ích nội bộ (`deepFreeze`, `mulberry32`, `hashElementKey`) và hơn 20 sub-types `Geo*`.
- Trong `sync-js-libraries.mjs`, rule `sub.endsWith('/themes') || /theme/i.test(name)` chỉ loại trừ `TYPE_NAME_RX`, nên các `type` như `GeoArrowStyle`, `GeoCanvasTexture`, `GeoThemePalette`, `GeoThemeStrokes`... bị giữ ở Nhóm 5 thay vì đưa về Nhóm 7 (`7. Kiểu dữ liệu & Hợp đồng TypeScript`).

---

## 3. Giải pháp Triệt để (Để 4 Gói Đồng nhất 100%)

1. **Cập nhật `.d.ts` của `fastgeo.js`:**
   - Tạo `fastgeo.js/src/themes/index.d.ts` (hoặc cập nhật `src/types/index.d.ts`) khai báo đầy đủ **13 biểu tượng chuẩn** (`THEMES`, `THEME_IDS`, `getTheme`, `resolveTheme`, `defineTheme`, `withTheme`, `toThemeCssVars`, `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `ThemeId`, `ThemeSpec`, `ResolvedTheme`), và trỏ `exports["./themes"].types` tới `./src/themes/index.d.ts`.
   - Loại bỏ `getGlobalTheme`, `setGlobalTheme`, `getThemeStyle` khỏi `src/drivers/index.js` & `src/types/index.d.ts` (Zero-Alias).

2. **Tách sạch `./themes` khỏi `./canvas` và `./svg` trong `fastgraph.js` + ưu tiên thứ tự `./themes`:**
   - Trong `sync-js-libraries.mjs`, ưu tiên duyệt `./themes` trước `./canvas`/`./svg` (hoặc trong `fastgraph.js/src/drivers/{svg,canvas}.ts` không re-export trùng các hàm của `./themes`).

3. **Làm sạch Nhóm 5 trong `sync-js-libraries.mjs` & `faststat.js`:**
   - Trong `sync-js-libraries.mjs`: mọi `kind === 'type'` (ngoại trừ 3 kiểu cốt lõi `ThemeId`, `ThemeSpec`, `ResolvedTheme`) đều được đưa về **Nhóm 7 (`7. Kiểu dữ liệu & Hợp đồng TypeScript`)** theo đúng quy tắc `design-002`.
   - Khi đó, cả 4 gói trên `JSAtlas` ở Nhóm 5 đều gọn gàng, đồng nhất xoay quanh **13 biểu tượng chuẩn** (`THEMES`, `THEME_IDS`, `getTheme`, `resolveTheme`, `defineTheme`, `withTheme`, `toThemeCssVars`, `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `ThemeId`, `ThemeSpec`, `ResolvedTheme`).
