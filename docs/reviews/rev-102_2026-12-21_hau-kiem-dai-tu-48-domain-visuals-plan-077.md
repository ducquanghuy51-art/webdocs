# Hậu kiểm `rev-102`: Đại tu Toàn diện `48/48 Domain Visuals` & 3 Vỏ Studio theo Hiến pháp `design-003` (`plan-077`)

- **Ngày tạo:** 2026-12-21
- **Trạng thái:** ✅ Đạt chuẩn xuất bản học thuật (**Craft Gate: 94/100**, **0 lỗi P0**, **0 lỗi P1**, **16/16 cổng CI PASS**)
- **Phạm vi:** `@webdocs/domain-visuals` (`48/48` components) · `slidekit-studio` (`:3101`) · `mdx-book-studio` (`:3102`) · `remotion-studio` (`:3100`) · `scripts/verify-interface-symmetry.mjs` (Mục 30)
- **Tiền nhiệm (Trước đó):** [plan-077](../plans/plan-077_2026-12-21_dai-tu-toan-dien-48-domain-visuals-theo-design-003.md) · [design-003](../design/design-003_2026-12-21_hien-phap-thiet-ke-toi-thuong-48-domain-visuals-ba-studio.md) · [rev-099](rev-099_2026-12-21_danh-gia-toan-dien-chat-luong-domains-mdxbook-va-slidekit.md)
- **Kế nhiệm (Tiếp theo):** Chưa có

---

## 1. Tổng hợp Kết quả Kiểm định Tự động (CI & Test Suite)

| Hạng mục | Lệnh / Tệp | Kết quả thực tế |
| :--- | :--- | :--- |
| **Contract Test `48 × 4` Theme (`192` bản render SSR)** | [all-48-contract.test.ts](../../js-interface-packages/domain-visuals/tests/all-48-contract.test.ts) | **PASS** — `48/48` × `['editorial','modern','blueprint','chalkboard']`, `latexMode="svg-foreign-object"`, 0 `NaN`, 0 `undefined`, 0 double-escape `vecR`/`vecF`/`ddagger`/`\hat{y}` (đã lọc `<annotation>` của KaTeX MathML) |
| **Toàn bộ unit test `@webdocs/domain-visuals`** | `npm.cmd test` | **60/60 PASS** (0 fail) |
| **Khóa kiến trúc Mục 30 (`design-003`)** | [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) | **PASS** — M1–M30 đạt (3/3 shells mặc định `'svg-foreign-object'`, 3/3 Vite entry import `dv-katex.css`, `geometry-utils.ts` + `dist/styles/dv-katex.css` tồn tại, `fitBoundsToViewport` được gọi, 0 mã màu hardcode `#2563eb`/`#1d4ed8`) |
| **Hệ sinh thái `16/16` cổng CI** | `npm.cmd run verify:ecosystem:browser` | **16/16 PASS** (exit code `0`) |
| **`remotion-studio` vitest** | `tests/lib/domains/domainVisuals.test.tsx` (đã cập nhật dấu trừ Unicode `−13.6`) | **201/201 PASS** |
| **`mdx-book-studio` vitest + Geometry Gate** | `verify:geometry` | **7/7 PASS** · 4 WCAG AA themes + **86** audit items |
| **`slidekit-studio` Geometry Gate** | `verify:geometry` | **3/3 PASS** · 4 WCAG AA themes + **75** audit items |

> Ghi chú sửa lỗi trong GĐ 8: `remotion-studio/tests/lib/domains/domainVisuals.test.tsx` dòng 200 còn khẳng định dấu gạch ngang ASCII `'-13.6'`, trong khi `EnergyLevelView` đã nâng cấp lên dấu trừ chuẩn Unicode `'−13.6'` (`U+2212`) theo `design-003`. Đã sửa assertion khớp chuẩn và chạy lại toàn bộ `16/16` cổng PASS.

---

## 2. Kiểm toán Pixel Thực tế (`1440×900` qua Playwright MCP — Soi trực tiếp PNG)

Toàn bộ **11/11** ảnh chụp thực tế phủ đủ **3 Studio × 4 Canonical Themes × 5 môn (`math`, `physics`, `chemistry`, `charts`, `code`)**:

| # | Studio | Component | Môn | Theme | Tệp ảnh | Đánh giá trực quan thực tế |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `MDX-Book` (`:3102`) | `BookPeriodicTableHighlight` | Chemistry | `editorial` | [phase8-mdx-editorial-periodic.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-mdx-editorial-periodic.png) | **Đạt xuất sắc.** Đủ ký hiệu nguyên tố `H..Og`, ghi chú `*f-block: Lanthanides (57–71) · Actinides (89–103)`, ô `6 C` nổi bật màu đỏ đất `#7c2d23` chuẩn `editorial`. |
| 2 | `MDX-Book` (`:3102`) | `BookHeatmapMatrix` | Charts | `editorial` | [phase8-mdx-editorial-heatmap.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-mdx-editorial-heatmap.png) | **Đạt xuất sắc.** Ma trận `3×3` tương phản chữ tự động (chữ trắng trên nền đậm, chữ tối trên nền nhạt), dấu trừ Unicode `−0.35`, `−0.18`, `−0.3`, colorbar mượt. |
| 3 | `MDX-Book` (`:3102`) | `BookCodeWindow` | Code | `editorial` | [phase8-mdx-editorial-code.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-mdx-editorial-code.png) | **Đạt xuất sắc.** Syntax highlighting thuần TS (`function`, `return`, `sum`), badge `TS`, số dòng căn phải gọn, header kem ấm hài hòa `editorial`. |
| 4 | `MDX-Book` (`:3102`) | `BookElectricCircuit` | Physics | `blueprint` | [phase8-mdx-blueprint-circuit.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-mdx-blueprint-circuit.png) | **SVG đạt xuất sắc** (nền xanh đậm, dây cyan/emerald, knockout mask sạch, KaTeX `U`, `12V`, `I`, `R₁`, `R₂` sắc nét). *Ghi chú P2 ngoài phạm vi `domain-visuals`:* vỏ card bọc ngoài và chữ tiêu đề trang showcase `MDX-Book` ở theme `blueprint` còn dùng nền trắng/chữ xám tối. |
| 5 | `SlideKit` (`:3101`) | `SlideScatterRegression` | Charts | `modern` | [phase8-slide-modern-scatter.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-slide-modern-scatter.png) | **Đạt xuất sắc.** Nền `#09090b`, đường hồi quy hổ phách nổi bật, điểm xanh trời, KaTeX `R² = 0.996` sắc nét, ticks trục rõ. |
| 6 | `SlideKit` (`:3101`) | `SlideForceVector` | Physics | `modern` | [phase8-slide-modern-force.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-slide-modern-force.png) | **Đạt xuất sắc.** Vector `F₁`, `F₂`, hợp lực nét đứt `R` có mũi tên KaTeX thật (`\vec{R}`, `\vec{F}`), đường gióng hình bình hành cân đối, 0 lỗi double-escape. |
| 7 | `SlideKit` (`:3101`) | `SlideUnitCircle` | Math | `chalkboard` | [phase8-slide-chalkboard-unitcircle.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-slide-chalkboard-unitcircle.png) | **Đạt.** Đường tròn phấn rõ nét trên nền `#13261d`, cung góc `θ = 120°`, KaTeX `π`, `π/2`, `3π/2`, `0`, thanh readout gọn không chạm biên dưới. *Ghi chú P2:* `tan θ = -1.732` vẫn dùng hyphen `-` thay vì `−`. |
| 8 | `SlideKit` (`:3101`) | `SlideTraceTable` | Code | `chalkboard` | [phase8-slide-chalkboard-tracetable.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-slide-chalkboard-tracetable.png) | **Đạt xuất sắc.** Bảng booktabs trên nền phấn xanh, hàng đang chạy nổi màu vàng và ô biến đổi (`step`, `lo`) được tô nhẹ dễ phân biệt. |
| 9 | `Remotion` (`:3100`) | `VideoEnergyProfile` | Chemistry | `editorial` | [phase8-remotion-editorial-energy.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-remotion-editorial-energy.png) | **Đạt.** Đường cong năng lượng màu đỏ đất, ký hiệu trạng thái chuyển tiếp `‡` chuẩn, KaTeX `ΔH = -20` và `E_a = 85`, tiếng Việt rõ. *Ghi chú P2:* nhãn `E_a = 85` hơi cắt ngang mũi tên dọc; có thể dịch phải thêm `~28px` ở đợt polish sau. |
| 10 | `Remotion` (`:3100`) | `VideoCodeDiff` | Code | `modern` | [phase8-remotion-modern-codediff.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-remotion-modern-codediff.png) | **Đạt xuất sắc.** Đếm `+1 -1`, tiền tố `−`/`+` phân biệt an toàn cả khi in đen trắng, syntax highlighting sắc nét trên nền tối. |
| 11 | `Remotion` (`:3100`) | `VideoGeometryCanvas` | Math | `editorial` | [phase8-remotion-editorial-geometry.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/ac8a0449-4cf8-4973-8022-a532f76e7ce8/scratch/phase8-remotion-editorial-geometry.png) | **Đạt xuất sắc.** Tam giác `ABC` tự căn tỷ lệ `1:1` đầy khung (`fitBoundsToViewport`), nhãn đỉnh KaTeX `A`, `B`, `C` thoáng, không cắt mép. |

---

## 3. Bảng điểm Craft Gate 100 Điểm (`design-003`)

| Tiêu chí | Điểm tối đa | Điểm đạt | Căn cứ |
| :--- | :---: | :---: | :--- |
| **LaTeX / KaTeX thật mặc định & không double-escape** | 25 | **24** | 3/3 shells mặc định `svg-foreign-object`, `dv-katex.css` trên 3 Vite entry, 192/192 SSR renders sạch. Trừ 1 điểm nhỏ cho dấu `-` ở readout `SlideUnitCircle`. |
| **Hình học chính xác, căn tỷ lệ & chống chồng nhãn** | 25 | **23** | `fitBoundsToViewport`, `trimEndpoint`, Halo/Knockout áp dụng toàn diện. Trừ 2 điểm cho offset nhỏ nhãn `E_a = 85` đè mũi tên ở `EnergyProfileView`. |
| **Tương phản WCAG AA & 4 Canonical Themes** | 20 | **19** | 4/4 palettes khớp cứng `design-003`, 0 `#2563eb`/`#1d4ed8` hardcode, auto-contrast `HeatmapMatrixView`. Trừ 1 điểm cho vỏ showcase `MDX-Book` `blueprint` Dark (ngoài lõi SVG). |
| **Ký hiệu học thuật quốc tế (ISO/IEC/IUPAC/ASA/Code)** | 15 | **15** | Đủ ký hiệu IEC 60617, `H..Og` + f-block, half-harpoon, booktabs, tokenizer TS thuần. |
| **Tự động hóa CI & độ bền chéo 3 Studio** | 15 | **13** | Mục 30 CI khóa cứng, `16/16` cổng PASS, `60/60` `domain-visuals` PASS. Trừ 2 điểm cho vỏ stage Remotion căn trái nhẹ & nhãn breadcrumb `ProbabilityStatisticsPresentation`. |
| **Tổng cộng** | **100** | **94 / 100** | **PASS (Mục tiêu ≥ 90/100, 0 lỗi P0, 0 lỗi P1)** |

---

## 4. Tồn đọng P2 (Tùy chọn Polish — Không chặn nghiệm thu)

1. `mdx-book-studio` showcase detail view ở theme `blueprint` Dark: đổi nền card bọc ngoài và màu chữ tiêu đề/mô tả theo token tối của theme.
2. `remotion-studio` Domains detail view: căn giữa ngang khung SVG bên trong stage và đổi breadcrumb `ProbabilityStatisticsPresentation` về đúng tên nhóm domain.
3. `EnergyProfileView`: dịch nhẹ nhãn `E_a` sang phải để không cắt ngang trục mũi tên dọc.
4. `UnitCircleView`: chuyển dấu trừ readout `tan θ` / `cos θ` sang Unicode `−` (`U+2212`).
