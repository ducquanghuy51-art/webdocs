# Slide Catalog v2 — STEM & Presentation Masterplan (78 Slides · 26 Purposes)

Tài liệu tổng hợp kiến trúc **Slide Catalog v2** cho thư viện `src/slide-kit/` và ứng dụng **SlideKit Studio**, tuân thủ nghiêm ngặt quy chuẩn `AGENTS.md` (Opinionated Specialization, sân khấu cố định `1280×720`, tách biệt hoàn toàn `src/slide-kit/` khỏi `src/catalog/`).

---

## 1. Hệ 3 Phong cách Thị giác Lõi (Publication-Grade)

Mỗi mục đích slide được hiện thực hóa thành **3 component độc lập hoàn toàn** (tuyệt đối không gộp `variant`):

| Style ID | Nhãn hiển thị | Sắc thái | Tinh thần thẩm mỹ |
| :--- | :--- | :--- | :--- |
| `academic-editorial` | Academic Editorial | Light (`#FAF8F5`) | Sách chuyên khảo / giáo trình chuẩn in ấn (Serif + Sans, mực đỏ trầm, khung chứng minh tinh tế) |
| `obsidian-kinetic` | Obsidian Kinetic | Dark (`#0A0D12`) | Keynote hiện đại tương phản cao (kính mờ tinh giản, điểm nhấn cyan/emerald/amber, chuyển động sắc bén) |
| `blueprint-studio` | Blueprint Studio | Light (`#F4F6F9`) | Bản vẽ kỹ thuật / phòng thí nghiệm chuẩn SI (lưới tọa độ kỹ thuật, chữ monospace `tabular-nums`, bảng thông số) |

---

## 2. Danh mục 26 Mục đích Slide (78 Components)

### A. 14 Mục đích Nền tảng (42 Slides · Nâng cấp Metadata `subjects`, `flowStage`, `subjectPresets`)
1. `lesson-intro` — Mở đầu Bài học (`opening`) · Có Preset Toán / Lý / Hóa / Tin
2. `agenda-roadmap` — Lộ trình Nội dung (`opening`)
3. `section-divider` — Ngắt Chuyển Chương (`opening`)
4. `concept-definition` — Định nghĩa Khái niệm & Công thức KaTeX (`theory`) · Có Preset Toán / Lý / Hóa / Tin
5. `intuition-analogy` — Trực giác & Phép tương đồng (`theory`)
6. `key-takeaway-quote` — Thông điệp Cốt lõi & Trích dẫn (`closing`) · Có Preset Toán / Lý / Hóa / Tin
7. `split-comparison` — So sánh Đối chiếu 2 Cột (`visual`)
8. `pillar-grid` — Hệ 3–4 Trụ cột Kiến thức (`theory`)
9. `visual-spotlight` — Sơ đồ Trọng tâm & Chú giải (`visual`)
10. `timeline-evolution` — Dòng thời gian & Tiến hóa (`visual`)
11. `step-derivation` — Suy diễn Công thức Từng bước (`practice` · `StepItem`)
12. `code-walkthrough` — Phân tích Mã nguồn Đồng bộ Dòng (`practice` · `StepItem`)
13. `worked-example` — Ví dụ Có Lời giải Từng bước (`practice` · `StepItem`)
14. `summary-checklist` — Tổng kết & Phiếu Tự kiểm tra (`closing`)

### B. 4 Mục đích Luồng Thuyết trình Hiện đại (12 Slides Mới)
15. `narrative-hook` — Mở bài Nghịch lý & Câu hỏi Trung tâm (`opening` · `presentation`)
16. `data-story-chart` — Kể chuyện Dữ liệu & Biểu đồ KPI (`visual` · `presentation`, `math`, `cs`)
17. `process-framework` — Khung Phương pháp (Chevron / Chu trình / Ma trận 2×2) (`theory` · `presentation`)
18. `closing-qa` — Kết bài & Phiên Hỏi đáp Thảo luận (`closing` · `presentation`, `math`, `physics`, `chemistry`, `cs`)

### C. 8 Mục đích Chuyên sâu STEM — Toán · Lý · Hóa · Tin (24 Slides Mới)
19. `theorem-proof` — Định lý, Bổ đề & Chứng minh Toán học (`theory` · `math`)
20. `function-analysis` — Khảo sát Hàm số, Đạo hàm & Tích phân SVG (`visual` · `math`)
21. `physics-force-diagram` — Sơ đồ Lực Free-Body Diagram & Phương trình Newton (`visual` · `physics`)
22. `physics-experiment-lab` — Thí nghiệm Vật lý, Hồi quy Tuyến tính & Sai số SI (`practice` · `physics`)
23. `chemistry-reaction` — Phản ứng Hóa học, Cơ chế & Giản đồ Năng lượng Hoạt hóa (`visual` · `chemistry`)
24. `chemistry-molecular` — Cấu trúc Phân tử 2D, Lai hóa & Độ phân cực (`visual` · `chemistry`)
25. `algorithm-trace` — Truy vết Giải thuật & Trạng thái Mảng/Con trỏ (`practice` · `cs` · `StepItem`)
26. `system-architecture` — Kiến trúc Hệ thống Phân tán DAG, SLA & Terminal (`visual` · `cs`)

---

## 3. 5 Bộ Deck Trình chiếu Mẫu (40 Slides Hoàn chỉnh)

Tích hợp sẵn trong **Live Deck Demo** với thanh chuyển 5 bộ deck tức thì, giữ nguyên phím tắt `←/→/Space`, `O` (Overview), `F` (Fullscreen), URL sync `?s=`, và chế độ xuất PDF `?print=1`:

1. **Toán học** — *Giải tích Lồi, Cực trị Hàm số & Hội tụ* (8 slides)
2. **Vật lý** — *Động lực học Lực, Hệ quy chiếu & Thí nghiệm Dao động* (8 slides)
3. **Hóa học** — *Năng lượng Hoạt hóa, Cơ chế $S_N2$ & Cấu trúc Phân tử* (8 slides)
4. **Tin học** — *Từ Tìm kiếm Nhị phân $O(\log n)$ đến Kiến trúc Edge 120k RPS* (8 slides)
5. **Keynote** — *Kể chuyện Dữ liệu, Khung Vận hành & Chiến lược Sản phẩm* (8 slides)

---

## 4. Trạng thái Thực thi (C1–C6)

- [x] **C1** — Engine Metadata v2, Pure STEM Geometry (`stem-geometry.ts` + tests) & 4 Presentation Purposes (12 slides).
- [x] **C2** — 4 Math & Physics Specialized Purposes (12 slides).
- [x] **C3** — 4 Chemistry & Computer Science Specialized Purposes (12 slides).
- [x] **C4** — Nâng cấp 42 slides hiện hữu, đăng ký đủ 26 purposes / 78 slides vào `registry.ts`, `index.ts`, `mdx-components.tsx` & `catalog-integrity.test.ts`.
- [x] **C5** — Nâng cấp Slide Catalog Studio (lọc theo Môn học, Chặng, tìm kiếm tiếng Việt bỏ dấu, Trio 3-Theme Matrix, Safe Grid `1280×720`, Subject Preset Switcher) & 5 Demo Decks.
- [x] **C6** — Kiểm thử đơn vị, kiểm tra ranh giới thư viện, biên dịch TypeScript/Vite & kiểm định trực quan trên trình duyệt thực tế.
