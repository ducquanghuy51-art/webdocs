# Đánh giá Chi tiết Nhóm Tiêu đề & Callout Cơ bản (`primitives-overlays`) (`rev-038`)

- **Ngày:** 2026-12-17
- **Phạm vi:** `js-interface-packages/remotion-studio/src/lib/primitives/overlays/` (`TitleCard.tsx`, `CalloutBox.tsx`, `VideoCallout.tsx`) và nhóm `primitives-overlays` trên Showcase
- **Tài liệu liên quan:** [guide-007](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) · [rev-032](rev-032_2026-12-17_danh-gia-khat-khe-core-primitives-va-general-presentation.md)
- **Tiền nhiệm (Trước đó):** [rev-037_2026-12-17_danh-gia-nhom-van-ban-khoa-hoc-chu-dong-so-lieu.md](rev-037_2026-12-17_danh-gia-nhom-van-ban-khoa-hoc-chu-dong-so-lieu.md)
- **Kế nhiệm (Tiếp theo):** [plan-044](../plans/plan-044_2026-12-17_phat-trien-nhom-tieu-de-va-callout-co-ban.md) · [rev-039_2026-12-17_tong-ra-soat-trung-lap-component-toan-thu-vien.md](rev-039_2026-12-17_tong-ra-soat-trung-lap-component-toan-thu-vien.md)

---

## 1. Đánh giá Hiện trạng các Component đang có

Nhóm `primitives-overlays` (`Tiêu đề & Callout Cơ bản`) hiện chỉ có **3 tệp nguồn**, trong đó **2 component** hiển thị trên Showcase:

| Thành phần | Quy mô | Điểm mạnh đã đạt | Hạn chế hiện tại |
| :--- | :---: | :--- | :--- |
| **`TitleCard`** (`TitleCard.tsx`) | 523 dòng | Rất hoàn thiện cho màn hình mở đầu/chuyển chương: 5 variant (`centered`, `editorial`, `chapter`, `split-hero`, `glass-card`), 3 motion preset (`spring-slide`, `masked-rise`, `kinetic`), tích hợp `CompositeBackdrop`, `StageContext` safe-area, optical center và exit fade. | Luôn chiếm trọn `AbsoluteFill` (full-frame), **không dùng được làm tiêu đề đầu mục/đầu bảng đặt chung với biểu đồ hoặc nội dung khác**. |
| **`CalloutBox`** (`CalloutBox.tsx`) | 80 dòng | Đọc màu từ `useVideoTheme()`, có `Fade` + `ClipWipe` LTR, gọn nhẹ. | Quá đơn giản: chỉ có `label` + `children`; **không có `tone` ngữ nghĩa** (`info`, `warning`, `danger`, `success`, `tip`), **không có icon**, không có kiểu nền (`subtle`, `outline`, `solid`). |
| **`VideoCallout`** (`VideoCallout.tsx`) | 47 dòng | Có 4 `tone` (`info`, `accent`, `warning`, `success`). | **Lỗi nghiêm trọng:** hardcode bảng màu nền sáng (`#eff6ff`, `#fffbeb`, chữ `#1e293b`) không đọc `useVideoTheme()` nên lạc tông/chói trên nền tối; hoàn toàn tĩnh (0 animation); **chưa lên Showcase** và trùng vai trò với `CalloutBox`. |

---

## 2. Phân tích Chi tiết Các Thiếu sót (Gap Analysis)

### 2.1. Thiếu sót về Tiêu đề (Titles, Section Headers & Navigation)
1. **Thiếu `SectionHeader` (Tiêu đề đầu mục đặt trên nội dung):**
   - Trong 80% các cảnh giảng dạy (đồ thị, code, bảng biến thiên, thí nghiệm), tác giả cần một **thanh tiêu đề gọn ở phía trên** (gồm số mục/kicker + tiêu đề chính + đường kẻ nhấn động + mô tả ngắn) chứ không phải màn hình `TitleCard` full-frame.
2. **Thiếu `TopicPillBar` (Dải nhãn chủ đề / Breadcrumb ngữ cảnh):**
   - Thiếu thanh badge nhỏ ở đầu cảnh (`Toán 12 · Chương I · Bài 3`) kèm thẻ cấp độ/thời lượng để giữ mạch bài giảng xuyên suốt nhiều scene.
3. **Thiếu `EndCard` (Thẻ kết thúc / Chuyển tiếp bài học):**
   - `TitleCard` phục vụ mở bài/chương; nhóm đang thiếu thẻ kết bài (`Tóm tắt`, `Bài tiếp theo`, `Tài liệu / QR`).

### 2.2. Thiếu sót về Callout & Ghi chú (Callouts & Notices)
4. **`CalloutBox` & `VideoCallout` chưa có hệ thống Tone + Icon chuẩn theme:**
   - Thiếu bộ `tone` đầy đủ (`info`, `tip`, `warning`, `danger`, `success`, `theorem`) kèm icon SVG đồng bộ màu từ `useVideoTheme()` và các biến thể hiển thị (`accent-bar`, `subtle`, `outline`).
5. **Thiếu `FloatingNotice` (Thông báo trượt nổi tự vào/tự ẩn):**
   - Khi cần nhắc mẹo nhanh ở góc màn hình (*"Chú ý: điều kiện mẫu khác 0"*) trong lúc phần chính vẫn đang chạy, cần một toast/banner trượt vào, giữ `holdFrames`, rồi trượt/mờ ra theo 6 vị trí neo an toàn.
6. **Thiếu `MistakeVsFixCallout` (Hộp Sai lầm Thường gặp ❌ vs Cách đúng ✅):**
   - Mẫu sư phạm cực kỳ phổ biến trong Toán – Lý – Hóa – Lập trình để đối chiếu lỗi sai và cách khắc phục ngay trong một hộp trực quan.
7. **Thiếu `SpeechBubble` (Bong bóng hội thoại / Ghi chú có đuôi mũi tên):**
   - `LeaderCallout` bên `effects/attention` chỉ là đường gióng SVG; thiếu hộp ghi chú HTML có đuôi tam giác 4 hướng (`top`, `bottom`, `left`, `right`) để gắn cạnh nhân vật, khối code hoặc công thức.
8. **Thiếu `DefinitionCard` (Thẻ Định nghĩa / Công thức Ghi nhớ nhanh):**
   - Thẻ ghim khái niệm/công thức cốt lõi có nhãn loại (`Định nghĩa`, `Công thức`, `Hệ quả`), hỗ trợ `RichMathText` (trộn chữ + LaTeX) và chế độ `compact` để ghim góc màn hình.

---

## 3. Khuyến nghị Lộ trình Phát triển (3 Đợt Ưu tiên)

| Đợt ưu tiên | Danh sách component đề xuất | Giá trị mang lại |
| :--- | :--- | :--- |
| **Đợt 1 — Nền tảng Thiết yếu** | 1. Nâng cấp **`CalloutBox`** (thêm `tone`, icon SVG, `variant`) & **`VideoCallout`** (đọc `useVideoTheme()`, thêm motion, đưa lên Showcase)<br>2. **`SectionHeader`** (tiêu đề đầu cảnh gọn + đường kẻ nhấn động)<br>3. **`FloatingNotice`** (toast trượt nổi tự vào/tự ẩn theo `holdFrames`) | Giải quyết ngay 80% nhu cầu tiêu đề trên nội dung, callout đa sắc thái chuẩn dark/light theme và nhắc nhở nổi. |
| **Đợt 2 — Sư phạm & Tương tác** | 4. **`MistakeVsFixCallout`** (so sánh Sai lầm ❌ vs Cách đúng ✅)<br>5. **`SpeechBubble`** (bong bóng ghi chú có đuôi mũi tên 4 hướng)<br>6. **`DefinitionCard`** (thẻ định nghĩa/công thức ghim tích hợp `RichMathText`) | Phục vụ trực tiếp các cảnh giải thích lỗi sai, hội thoại/chú thích và ghim công thức STEM. |
| **Đợt 3 — Hoàn thiện Mạch Video** | 7. **`TopicPillBar`** (dải breadcrumb / tag môn học – chương – bài)<br>8. **`EndCard`** (thẻ kết bài / chuyển tiếp bài tiếp theo) | Hoàn chỉnh vòng đời một video bài giảng từ Mở bài (`TitleCard`) → Thân bài (`SectionHeader` + Callout) → Kết bài (`EndCard`). |
