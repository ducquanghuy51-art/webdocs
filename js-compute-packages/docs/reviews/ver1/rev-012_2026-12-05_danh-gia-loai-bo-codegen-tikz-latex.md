# Báo cáo Đánh giá & Loại bỏ Codegen TikZ/LaTeX

- **Ngày:** 2026-12-05
- **Phạm vi:** `fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`, `JSAtlas`
- **Trạng thái:** Đã hoàn tất thực thi cả 4 giai đoạn

---

## 1. Đánh giá hiện trạng & Lý do loại bỏ

1. **Lệch trọng tâm & không thể tự kiểm chứng:** 4 thư viện là **JS/TS Compute & Web Vector Rendering Engines** (SVG/Canvas/SceneIR). Sinh mã TikZ (`\begin{tikzpicture}`) và bảng LaTeX (`\begin{tabular}`) thuộc hệ sinh thái biên dịch TeX riêng, không thể render hoặc kiểm tra lỗi trực quan trong trình duyệt/Node.
2. **Bất đối xứng giữa 4 gói:**
   - `fastcalc.js`: không có TikZ codegen (chỉ có `ast-to-tex.ts` format biểu thức toán cho Web).
   - `fastgeo.js`: có `./tikz` (`TikzDriver`, `exportTikZ`) và nhánh `output === 'latex'` trong `src/core/export/legend.js`.
   - `fastgraph.js`: có `./tikz` (`src/drivers/tikz.ts`, `tikz-themes.ts`), `src/drivers/table.ts` (sinh `\begin{tabular}`), và các ví dụ/test TikZ.
   - `faststat.js`: có `./codegen` (`toLatex`, `toTikZ`) và re-export tại `src/index.ts`.
3. **Coupling ẩn ở `fastgraph.js`:** `svg.ts`, `canvas.ts`, `scene-builder.ts`, `scene-themes.ts`, và `themes/index.ts` đều import `ThemeRegistry`, `withTheme`, `TIKZ_THEMES`, `TIKZ_COLORS` từ `src/drivers/tikz-themes.ts`.
4. **Phân biệt rõ phạm vi giữ lại:** Giữ nguyên các bộ format công thức toán & render nhãn KaTeX/SVG trên web (`fastcalc.js/src/internal/symbolic/ast-to-tex.ts`, `fastgeo.js/src/core/math/format.js`, `fastgeo.js/src/themes/latex-styler.js`, `fastgraph.js/src/drivers/latex-adapter.ts`).

---

## 2. Kết quả thực thi (4 Giai đoạn)

- **Giai đoạn 1:** Tách `ThemeRegistry`, `withTheme`, `getActiveStyleScope` sang `fastgraph.js/src/themes/scope.ts`; gỡ nhánh `latex` khỏi `fastgeo.js/src/core/export/legend.js`; chuyển `fastgraph.js/src/drivers/table.ts` sang Markdown (mặc định) và HTML (`format: 'html'`).
- **Giai đoạn 2:** Xóa `./tikz` (`fastgeo.js`, `fastgraph.js`) và `./codegen` (`faststat.js`), xóa test/gallery TikZ tương ứng. Kiểm chứng: `fastgeo.js` (`224/224` pass), `fastgraph.js` (`20/20` files, `74/74` tests pass), `faststat.js` (`12/12` files, `42/42` tests pass).
- **Giai đoạn 3 & 4:** Gỡ alias/loader `tikz`/`codegen` khỏi `JSAtlas` (`vite.config.ts`, `verify-examples.mjs`, `sandboxWorker.ts`, `JsLiveRunner.tsx`), đổi nhóm `4c` thành `4c. Bảng biểu, Đề thi & Xuất dữ liệu` (`graphics-tables-exports`). Chạy `npm run atlas:verify` (`8/8` MWE pass) và `npm run atlas:build` (`built in 2.22s`).
