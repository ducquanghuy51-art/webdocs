# Đánh giá Chi tiết Nhóm Văn bản Khoa học, Chữ Động & Số liệu (`primitives-typography`) (`rev-037`)

- **Ngày:** 2026-12-17
- **Phạm vi:** `js-interface-packages/remotion-studio/src/lib/primitives/typography/` (`Latex.tsx`, `EquationSweep.tsx`, `KineticText.tsx`, `AnimatedNumber.tsx`, `VideoTypography.tsx`) và nhóm `primitives-typography` trên Showcase
- **Tài liệu liên quan:** [guide-007](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) · [rev-032](rev-032_2026-12-17_danh-gia-khat-khe-core-primitives-va-general-presentation.md)
- **Tiền nhiệm (Trước đó):** [rev-036_2026-12-17_hoan-tat-chuan-hoa-100-phan-tram-ten-va-phan-nhom-remotion.md](rev-036_2026-12-17_hoan-tat-chuan-hoa-100-phan-tram-ten-va-phan-nhom-remotion.md)
- **Kế nhiệm (Tiếp theo):** *(Chờ chủ dự án duyệt lập `plan-*` bổ sung component cho `primitives/typography/`)*

---

## 1. Đánh giá Hiện trạng các Component đang có

Nhóm `primitives-typography` (`Văn bản Khoa học, Chữ Động & Số liệu`) hiện có **5 tệp nguồn**, trong đó **4 component** được đưa lên Showcase:

| Thành phần | Quy mô | Điểm mạnh kỹ thuật đã đạt | Hạn chế hiện tại |
| :--- | :---: | :--- | :--- |
| **`Latex` / `SvgLatex`** (`Latex.tsx`) | 581 dòng | Hỗ trợ `MathRenderBackend` (KaTeX `trust: false`), tô màu token an toàn qua `colorizeLatex()` theo theme/series, có `measureLatexWidthPx` / `measureLatexHeightPx`. | Chỉ render chuỗi LaTeX thuần; không trộn được văn bản xuôi + công thức; chưa có chú thích từng hạng tử. |
| **`EquationSweep`** (`EquationSweep.tsx`) | 239 dòng | Có 3 chế độ (`reveal`, `sweep-highlight`, `dual-wave`), hỗ trợ `ltr`/`rtl`, `beamWidthPx`, tích hợp `useMotionProgress` + `useRenderCapabilities`. | Chỉ quét sáng theo phương ngang; chưa biến đổi (morph) giữa 2 bước công thức; chưa highlight chọn lọc từng hạng tử bất kỳ. |
| **`KineticText`** (`KineticText.tsx`) | 472 dòng | Chuẩn hóa Unicode NFC + `Intl.Segmenter` bảo vệ dấu tiếng Việt (`overflowPadding: '0.16em'`), 5 preset (`mask-up`, `blur-fade`, `spring-pop`, `wave-rise`, `typewriter`), có `totalRevealFrames` chống tràn timeline. | Chỉ nhận `text: string` thuần (không hỗ trợ LaTeX/in đậm/nhấn từ khóa giữa câu); chỉ có hiệu ứng xuất hiện đầu vào, thiếu đổi chữ tại chỗ và karaoke theo nhịp đọc. |
| **`AnimatedNumber`** (`AnimatedNumber.tsx`) | 288 dòng | Hỗ trợ 2 chế độ (`interpolate`, `odometer`), `Intl.NumberFormat` (`vi-VN`), `prefix`/`suffix`, có `formatLatex` render qua `<Latex />`. | Chỉ nội suy 1 số thực đơn; chưa hỗ trợ trực tiếp ký hiệu khoa học $a \times 10^n$, sai số $\pm$, khoảng giá trị, hay huy hiệu tăng/giảm (delta). |
| **`VideoTypography.tsx`** (`VideoHeading`, `VideoKicker`, `VideoCaption`) | 70 dòng | Gọn nhẹ, chuẩn kích thước cơ bản cho khung 16:9 (`44px`, `18px`, `22px`). | **Lỗi nghiêm trọng:** hardcode màu sáng (`#0f172a`, `#2563eb`, `#475569`) thay vì đọc `useVideoTheme()` nên bị chìm chữ trên nền tối; thiếu `VideoBody`; **chưa có trên Showcase**. |

---

## 2. Phân tích Chi tiết Các Thiếu sót (Gap Analysis)

### 2.1. Nhóm Văn bản Khoa học (Scientific Typography)
1. **Thiếu `RichMathText` (Văn bản trộn chữ xuôi + LaTeX inline + nhấn mạnh):**
   - Trong bài giảng và tài liệu STEM, 80% câu văn là dạng hỗn hợp (ví dụ: *"Vì $\Delta = b^2 - 4ac > 0$ nên hàm số đạt cực trị tại $x_1, x_2$"*). Hiện tác giả phải ghép thủ công nhiều `<span>` và `<Latex>`, dễ lệch baseline, gãy dòng xấu và không chạy animation đồng bộ.
2. **Thiếu `AnnotatedEquation` (Giải phẫu / Chú thích hạng tử công thức):**
   - Chưa có primitive để gắn nhãn/ngoặc/mũi tên giải thích ý nghĩa từng biến ngay trên công thức (ví dụ $F = G\frac{m_1 m_2}{r^2}$ chú thích $G$, $m_1, m_2$, $r$).
3. **Thiếu `EquationMorph` (Biến đổi công thức mượt giữa các bước):**
   - `AlgStepDerivation` bên `math` chỉ hiện từng dòng tĩnh tuần tự; ở tầng typography chưa có primitive chuyển động trượt/hoán đổi hạng tử khi rút gọn hoặc chuyển vế.
4. **Thiếu `ChemFormula` / `ScientificUnit` (Ký hiệu Hóa học & Đơn vị SI chuẩn):**
   - Viết công thức hóa học (`H₂SO₄`, mũi tên thuận nghịch, trạng thái `(aq)`/`(s)`) hoặc đại lượng kèm đơn vị SI (`9.81 m/s²`, `± 0.05 cm`) hiện đều phải viết LaTeX thô dễ sai quy ước in đứng/nghiêng.

### 2.2. Nhóm Chữ động (Kinetic & Editorial Typography)
5. **Thiếu `InlineEmphasisText` (Nhấn từ khóa ngay trong câu):**
   - Chưa có cách đánh dấu 1–2 cụm từ trong câu để tự động vẽ gạch chân (`underline-draw`), quét bút dạ (`marker-highlight`), hoặc bật màu nhấn đúng thời điểm nói mà không cần căn tọa độ pixel thủ công bằng `HighlighterSweep`.
6. **Thiếu `RotatingText` (Thay thế / Lật cụm từ tại chỗ):**
   - Cần cho các câu mẫu giữ nguyên khung và thay lần lượt đối tượng minh họa (trượt dọc / lật 3D / mờ chéo).
7. **Thiếu `KaraokeCaption` (Phụ đề đồng bộ từng từ):**
   - Nhu cầu thiết yếu cho video ngắn (`VideoVerticalShortStage`), bài giảng thuyết minh AI: hiển thị cụm 1–2 dòng phụ đề, tô màu từng từ theo mốc thời gian (`wordTimings`) và có nền tương phản an toàn.
8. **Thiếu `BulletRevealList` (Danh sách ý chính động):**
   - Hiển thị danh sách gạch đầu dòng / đánh số có stagger, icon/huy hiệu bước, và chế độ tập trung làm nổi mục hiện hành (`activeIndex` + `dimInactive`).
9. **Thiếu `QuoteBlock` (Trích dẫn / Phát biểu Định lý):**
   - Thiếu khung typography cho câu trích dẫn, phát biểu định lý/định luật hoặc câu hỏi mở bài.

### 2.3. Nhóm Số liệu & Đo lường (Metrics & Scientific Numbers)
10. **Thiếu `ScientificNumber` (Số khoa học $a \times 10^n$ & Sai số $\pm$):**
    - Hiện `AnimatedNumber` chưa nội suy được riêng phần định trị $a$ và số mũ $10^n$, cũng như chưa hỗ trợ hiển thị chuẩn cặp giá trị $\pm$ sai số hoặc khoảng $[a, b]$.
11. **Thiếu `DeltaMetric` (Số liệu kèm biến động tăng/giảm):**
    - Thiếu primitive gọn nhẹ gồm `Số chính động + Đơn vị + Nhãn Delta (▲ +12.5% / ▼ -3.1%)` dùng màu ngữ nghĩa (`success` / `danger`) cho các scene so sánh dữ liệu.
12. **Thiếu `TimecodeCounter` (Đồng hồ thí nghiệm / Đếm ngược / Tỷ lệ bước):**
    - Thiếu bộ đếm định dạng thời gian (`mm:ss.ms`) hoặc tiến độ (`Bước 03 / 10`) phục vụ mô phỏng thí nghiệm và bài tập bấm giờ.

### 2.4. Hệ thống Typography Cơ bản (`VideoTypography.tsx`)
13. **Sửa lỗi theme & bổ sung `VideoBody`:**
    - `VideoHeading`, `VideoKicker`, `VideoCaption` cần đọc màu từ `useVideoTheme()` (`colors.textPrimary`, `colors.accent`, `colors.textSecondary`), bổ sung `VideoBody`, hỗ trợ prop motion tùy chọn và đăng ký đầy đủ lên Showcase.

---

## 3. Khuyến nghị Lộ trình Phát triển (3 Đợt Ưu tiên)

| Đợt ưu tiên | Danh sách component đề xuất | Lý do & Giá trị mang lại |
| :--- | :--- | :--- |
| **Đợt 1 — Nền tảng thiết yếu** | 1. Sửa `VideoTypography.tsx` theo `useVideoTheme()` + thêm `VideoBody` + lên Showcase<br>2. **`RichMathText`** (chữ xuôi + `$...$` inline + in đậm/nhấn)<br>3. **`ScientificNumber`** ($a \times 10^n$, sai số $\pm$, đơn vị SI)<br>4. **`BulletRevealList`** (danh sách stagger + highlight mục đang nói) | Giải quyết ngay 80% nhu cầu trình bày bài giảng, định nghĩa, tóm tắt và số liệu khoa học hàng ngày mà không phải ghép JSX thủ công. |
| **Đợt 2 — Giảng dạy & Video ngắn** | 5. **`AnnotatedEquation`** (chú thích hạng tử trên công thức)<br>6. **`KaraokeCaption`** (phụ đề tô sáng từng từ)<br>7. **`InlineEmphasisText`** & **`RotatingText`**<br>8. **`DeltaMetric`** (số liệu kèm biến động tăng/giảm) | Nâng chất lượng video STEM và video dọc (Shorts/TikTok/Reels) lên ngang chuẩn motion graphics chuyên nghiệp. |
| **Đợt 3 — Chuyên sâu** | 9. **`EquationMorph`** (biến đổi hạng tử giữa 2 biểu thức)<br>10. **`ChemFormula`** (công thức & phản ứng hóa học nhanh)<br>11. **`TimecodeCounter`** & **`QuoteBlock`** | Hoàn thiện hệ sinh thái typography cho mọi kịch bản Hóa – Lý – Toán – Tin – Báo cáo số liệu. |
