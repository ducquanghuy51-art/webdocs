# Kế hoạch Nâng cấp & Mở rộng Nhóm Lý thuyết & Định lý (Tầng 1 + Tầng 2: 26 → 28 Canonical Templates) (`plan-046`)

- **Ngày:** 2026-12-17
- **Phạm vi:** `js-interface-packages/domain-visuals`, `js-interface-packages/remotion-studio`, `js-interface-packages/slidekit-studio`, `js-interface-packages/mdx-book-studio`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-040_2026-12-17_danh-gia-nhom-ly-thuyet-va-dinh-ly.md](../reviews/rev-040_2026-12-17_danh-gia-nhom-ly-thuyet-va-dinh-ly.md)
- **Kế nhiệm (Tiếp theo):** *(Chờ chủ dự án duyệt triển khai — lưu ý quy tắc liên dự án: khi đụng `domain-visuals`, `slidekit-studio`, `mdx-book-studio` sẽ tuân thủ `AGENTS.md` của từng dự án)*
- **Trạng thái:** ✅ Hoàn thành (Giai đoạn 1–4)

---

## Giai đoạn 1 — Mở rộng Hợp đồng Chuẩn tại `@webdocs/domain-visuals` (26 → 28 Purposes) ✅
- [x] **1.1.** Bổ sung 2 purpose mới vào `CANONICAL_TEMPLATE_PURPOSES` (nhóm `'theory'`) trong `js-interface-packages/domain-visuals/src/schemas/`:
  - `'theorem-corollary-edge'`: Hệ quả, Điều kiện Biên & Phản ví dụ (*Corollaries, Boundary Conditions & Counterexample*).
  - `'property-axioms'`: Hệ Tiên đề & Bảng Tính chất (*Axioms & Mathematical/Physical Properties*).
- [x] **1.2.** Build lại `@webdocs/domain-visuals` (`npm run build` & `npm test`) để xuất `dist/schemas/index.d.ts` mới cho cả 3 studio (`10/10` tests PASS).

## Giai đoạn 2 — Nâng cấp 4 Template Hiện có + Thêm 2 Template Mới tại `remotion-studio` ✅
- [x] **2.1. Nâng cấp Tầng 1 cho 4 template `templates/theory/` hiện có:**
  - Tích hợp `TheoryRichText` (KaTeX `trust: false`, 0 phụ thuộc `@lib/primitives`) vào `VideoConceptDefinitionScene`, `VideoIntuitionAnalogyScene`, `VideoKeyTakeawayQuoteScene`, `VideoTheoremProofScene` để render `$inline$` / `$$display$$` LaTeX (tương thích ngược 100% với plain text).
  - Bỏ giới hạn cứng `slice(0, 3)` / `slice(0, 4)`, chuyển lưới linh hoạt theo số phần tử.
  - Thêm `visual?: ReactNode` (chia 2 cột khi có hình minh họa) và `conditions?: string[]` cho `VideoConceptDefinitionScene`.
  - Thêm `activeStepIndex?: number`, `proofMethod?: 'direct' | 'induction' | 'contradiction'`, `corollaries?: string[]`, `counterexample?: string`, và `visual?: ReactNode` cho `VideoTheoremProofScene`.
- [x] **2.2. Xây dựng 2 Template mới trong `src/lib/video/templates/theory/`:**
  - `VideoTheoremCorollaryScene.tsx` (`purpose: 'theorem-corollary-edge'`): Định lý gốc + Điều kiện áp dụng + Danh sách Hệ quả + Khung Phản ví dụ khi vi phạm giả thiết.
  - `VideoPropertyAxiomsScene.tsx` (`purpose: 'property-axioms'`): Hệ Tiên đề / Tính chất (tên tính chất + biểu thức LaTeX + điều kiện/ví dụ minh họa).
- [x] **2.3.** Đăng ký cả 2 vào `VIDEO_TEMPLATE_REGISTRY`, `templates/index.ts`, `video/index.ts`, `registry.tsx` (Showcase: **354 mục**), và cập nhật `videoCatalog.test.tsx` (`28/28` templates PASS).

## Giai đoạn 3 — Đồng bộ Đối xứng tại `slidekit-studio` & `mdx-book-studio` ✅
- [x] **3.1. `slidekit-studio`:** Thêm `SlideTheoremCorollaryEdgeTemplate.tsx` & `SlidePropertyAxiomsTemplate.tsx` (kèm `meta.ts`, 3 style variants mỗi mục) trong `src/lib/slide/templates/theory/`, đăng ký `SLIDE_TEMPLATE_REGISTRY` (28/28, 84 variants), `tsc --noEmit` + `catalog-integrity.test.ts` (4/4 PASS).
- [x] **3.2. `mdx-book-studio`:** Thêm `book-theorem-corollary-section.tsx` & `book-property-axioms-section.tsx` trong `src/lib/book/templates/theory/`, đăng ký `BOOK_TEMPLATE_REGISTRY` (28/28), export qua `book/index.ts`, `tsc --noEmit` + `book-catalog.test.tsx` (3/3 PASS).

## Giai đoạn 4 — Cập nhật Gate Đối xứng & Kiểm chứng Toàn Kho ✅
- [x] **4.1.** Cập nhật kiểm tra số lượng template trong `scripts/verify-interface-symmetry.mjs` (`26` → `28` templates cho `Slide*`, `Video*`, `Book*`) và `docs/guide/guide-007*`.
- [x] **4.2.** Đã chạy build & test cho `domain-visuals` (10/10 PASS), `remotion-studio` (`build:libs` 9/9, `tsc`, `vite build`, `vitest` 24/24 PASS), `slidekit-studio` (`tsc` + `catalog-integrity` 4/4 PASS), `mdx-book-studio` (`tsc` + `book-catalog` 3/3 PASS).
- [x] **4.3.** Chạy `node d:\webdocs\scripts\verify-interface-symmetry.mjs` đạt **13/13 PASS** (`28/28 SLIDE_TEMPLATE_REGISTRY`, `28/28 VIDEO_TEMPLATE_REGISTRY`, `28/28 BOOK_TEMPLATE_REGISTRY`).
