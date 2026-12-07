# 3 Phương án Thiết kế Giao diện App Showcase (UI Concepts)

Tài liệu này đề xuất **3 hướng thiết kế giao diện hoàn toàn khác nhau** cho ứng dụng Showcase (`src/App.tsx`), nhằm thay thế bố cục hiện tại (đang bị chật ở sidebar, nhiều hàng chip lọc rối mắt và phải cuộn dài để xem thông số).

Bạn hãy xem hình minh họa và ưu/nhược điểm từng phương án bên dưới để chọn hướng muốn triển khai.

---

## Phương án 1: Studio Workbench *(Phong cách IDE / Trình dựng Video Chuyên nghiệp)*

![Option 1 — Studio Workbench](./images/option1-studio-workbench.png)

### Ý tưởng & Bố cục
- **Cảm hứng:** Remotion Studio / Figma Dev Mode / Linear.
- **Tông màu:** Nền tối dịu (`Dark Slate`), viền mảnh `1px`, tập trung tối đa vào khung video phát sáng ở trung tâm.
- **3 cột vừa khít màn hình (`100vh`, không cần cuộn trang):**
  1. **Thanh Header mảnh trên cùng (`48px`):** Chuyển `Examples` / `Components`, ô tìm kiếm `Ctrl+K` ở giữa, nút `Grid View` và `Copy Usage` bên phải.
  2. **Cột trái (`260px`):** Danh mục gọn, bộ lọc tỷ lệ gộp gọn thành 1 hàng pill/dropdown thay vì nhiều hàng chip dày đặc.
  3. **Sân khấu giữa:** Khung Player + thanh công cụ nổi gọn phía trên (`16:9` / `9:16` / `4:5` / `1:1`, `HUD Overlay`, `Theme`, `Replay`).
  4. **Cột phải (`320px` — Inspector cố định):** Tích hợp sẵn 3 tab **`Props` | `Usage & Code` | `Scenes`** ngay cạnh video, **không cần mở popup modal** hay cuộn xuống dưới trang.

### Phù hợp khi bạn muốn:
- Làm việc tập trung như một **công cụ dựng video & kiểm thử code** thực thụ.
- Xem video và tra cứu Props / Code / Scenes **cùng lúc** trên một màn hình mà không phải cuộn chuột.

---

## Phương án 2: Clean Editorial Gallery *(Phong cách Triển lãm Thẻ Sáng & Thoáng)*

![Option 2 — Clean Editorial Gallery](./images/option2-editorial-gallery.png)

### Ý tưởng & Bố cục
- **Cảm hứng:** Vercel Design System / Framer Marketplace / Apple Developer.
- **Tông màu:** Nền sáng sạch (`Off-White`), thẻ trắng bo góc thoáng, nhiều khoảng thở.
- **Loại bỏ hoàn toàn sidebar trái cố định:**
  1. **Header trên cùng (`60px`):** Logo + chuyển `Examples (104)` / `Components (155)` + ô tìm kiếm nhanh.
  2. **Dải lọc ngang gọn ngay dưới Header:** Chỉ hiện đúng dải lọc theo ngữ cảnh (Cấp độ `THCS / THPT / HSG / Olympiad` + Tỷ lệ `16:9 / 9:16 / 4:5` + `100% fast*`).
  3. **Toàn bộ màn hình là Lưới thẻ Visual lớn (3 cột):** Mỗi thẻ có ảnh/khung xem trước trực quan ở trên, tên bài, mô tả 1 dòng và badge tỷ lệ.
  4. **Khi bấm vào 1 thẻ:** Mở màn hình **Chi tiết tập trung (Focus View)** với Player lớn ở giữa và bảng thông số gọn bên dưới.

### Phù hợp khi bạn muốn:
- **Trình diễn đẹp mắt** cho học viên, đối tác hoặc tự duyệt nhanh hơn `250` mục bằng hình ảnh trực quan.
- Cảm giác thoáng đãng, hiện đại, không bị ngợp bởi cây thư mục dài bên trái.

---

## Phương án 3: Multi-Frame Split Canvas *(Phong cách Kiểm thử Đa Màn Hình Song Song)*

![Option 3 — Multi-Frame Split Canvas](./images/option3-multi-frame-split-canvas.png)

### Ý tưởng & Bố cục
- **Cảm hứng:** Responsively App / Storybook / Canva Creator.
- **Tông màu:** Vỏ sáng trung tính kết hợp vùng sân khấu tối ở giữa để làm nổi bật khung video.
- **Thiết kế xoay quanh tư duy Đa Khung Hình (Multi-Frame):**
  1. **Thanh icon siêu mảnh ngoài cùng bên trái (`52px`):** Chứa 4 icon chính (`Examples`, `Components`, `Grid`, `Filters`) — bấm vào mới trượt ngăn kéo danh sách ra, giúp nhường tối đa chiều ngang cho sân khấu.
  2. **Chế độ `Single Frame` vs `Multi-Frame Compare`:** Cho phép xem **song song 2–3 khung hình cùng lúc** (ví dụ bên trái là bản `16:9` YouTube, bên phải là bản `9:16` TikTok có sẵn lớp `HUD Overlay`) của cùng một bài giảng.
  3. **Thanh Timeline / Slides ở đáy:** Nhảy nhanh từng cảnh (`Scene 1: Hook`, `Scene 2: Proof`, `Scene 3: Formula`) đồng bộ cho cả các khung đang mở.

### Phù hợp khi bạn muốn:
- Áp dụng triệt để nguyên lý **"Một Lõi Nội Dung — Nhiều Layout cho từng Frame"** vừa thảo luận ở [frame-adaptation-and-layout-discussion.md](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/docs/design/frame-adaptation-and-layout-discussion.md).
- So sánh trực tiếp độ đẹp/cân đối giữa bản ngang và bản dọc trên cùng một màn hình.

---

## Bảng so sánh nhanh để lựa chọn

| Tiêu chí | Phương án 1: Studio Workbench | Phương án 2: Clean Editorial Gallery | Phương án 3: Multi-Frame Split Canvas |
| :--- | :--- | :--- | :--- |
| **Ấn tượng thị giác** | Chuyên nghiệp, sắc nét, đậm chất Studio | Sáng sủa, thoáng đãng, dễ nhìn như trang triển lãm | Hiện đại, tập trung kiểm thử đa màn hình |
| **Cách duyệt 259 mục** | Cây thư mục gọn bên trái + Grid toggle | **Lưới thẻ trực quan toàn màn hình** | Thanh icon mảnh + ngăn kéo đóng/mở linh hoạt |
| **Xem Props & Code** | **Luôn hiển thị ở cột phải (dạng Tab)** | Mở khi vào trang chi tiết | Ngăn kéo/bảng trượt gọn bên dưới hoặc cạnh |
| **Kiểm thử `16:9` vs `9:16`** | Chuyển từng tỷ lệ trên Player | Chuyển từng tỷ lệ trong Focus View | **Xem song song 2–3 tỷ lệ cùng lúc** |

> **Gợi ý:** Bạn có thể chọn trọn vẹn 1 phương án (1, 2 hoặc 3), hoặc **kết hợp** (ví dụ: *lấy giao diện sáng thoáng của Phương án 2 làm trang chủ Gallery, kết hợp cột Inspector bên phải của Phương án 1 hoặc chế độ xem song song của Phương án 3 khi vào chi tiết*). Hãy cho tôi biết lựa chọn của bạn để tôi thiết kế lại App Interface!
