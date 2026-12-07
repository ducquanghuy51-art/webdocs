# Kiến trúc Đa Khung Hình & Nguyên lý Thiết kế Layout Tùy chỉnh

Tài liệu này hệ thống hóa cơ chế thích ứng giữa các kích thước khung hình (`16:9`, `9:16`, `4:5`, `1:1`), phân tích nguyên nhân khiến một số layout hiện tại chưa cân đối, và rút ra **bộ nguyên lý thiết kế + quy trình thực hành** để đưa vào [AGENTS.md](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/AGENTS.md).

---

## I. Bản chất cơ chế: Không phải "phóng to/thu nhỏ", mà là "tái sắp xếp theo sân khấu"

Khi đổi từ màn hình ngang (`16:9`) sang dọc (`9:16`), hơi cao (`4:5`) hay vuông (`1:1`), hệ thống **không thu phóng như ảnh chụp** (vì làm vậy chữ sẽ bé xíu hoặc thừa khoảng trống vô nghĩa), mà vận hành qua **3 tầng tách biệt**:

1. **Sân khấu (`StageLayout`, `VerticalShortStage`, `SocialFeedStage`...) — *Đo phòng & Chừa vùng an toàn*:**
   - Tự đo chiều rộng, chiều cao thực tế và cung cấp thông số bối cảnh (`width`, `height`, `orientation`, `safeInsets`) cho toàn bộ cây component bên trong.
   - Chừa sẵn **vùng an toàn (`safeInsets`)** — ví dụ trên TikTok/Reels/Shorts (`9:16`), tự trừ `12%` phía trên, `15%` mép phải (cột nút tương tác) và `28%` phía dưới (caption) để nội dung không bị che khuất.
2. **Khung bố cục (`SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `layoutMath`...) — *Xếp lại bàn ghế*:**
   - Đóng vai trò **bố cục mặc định thông minh**: `SplitFrame` chuyển từ 2 cột trái–phải sang 2 tầng trên–dưới; `BentoGridFrame` giảm số cột; `ComparisonFrame` xếp chồng thẻ; `layoutMath` tính lại cỡ chữ và khoảng đệm.
3. **Component nội dung (Hình học, Đồ thị, Công thức, Code...) — *Những viên gạch độc lập*:**
   - Đảm nhiệm việc **vẽ đẹp và sắc nét vừa khít ô được giao**, không tự quyết định mình nằm ở góc nào của màn hình.

> **Lý do nội dung đôi khi không tự vừa:** Khung ngoài biết đổi hướng, nhưng nếu component ruột hoặc bài giảng bên trong **gán cứng số pixel theo `16:9`** (ví dụ `width: 800`, `fontSize: 48`) hoặc nhồi quá nhiều chữ cùng lúc, phần ruột sẽ bị tràn hoặc chật khi chuyển sang khung hẹp.

---

## II. Chẩn đoán: 4 nguyên nhân khiến layout đa khung hiện tại chưa đẹp

1. **Tư duy "làm cho `16:9` trước rồi ép sang khung khác":**
   Bài giảng gốc chứa nhiều chữ và hình lớn của màn hình ngang; khi đưa sang `9:16` (chiều ngang `1080px`, trừ thêm `15%` phải và `28%` đáy), toàn bộ khối chữ và hình bị dồn vào khoảng giữa chật hẹp.
2. **Gộp chung `4:5` (Feed) với `9:16` (Shorts/TikTok) vào một nhóm "dọc":**
   Hệ thống hiện chỉ chia thô thành *ngang (`landscape`) / dọc (`portrait`) / vuông (`square`)*. Vì `4:5` (`1080×1350`) cao hơn rộng nên bị áp kiểu xếp chồng 2–3 tầng của `9:16` (`1080×1920`), khiến mỗi tầng bị lùn và bí dù dáng `4:5` thực chất gần với hình vuông.
3. **Lệch pha tỷ lệ giữa khung ngoài và phần ruột:**
   Khung ngoài co giãn theo `layoutMath`, nhưng nhiều phần tử con (nhãn LaTeX, badge, chữ chú thích, nét vẽ SVG) vẫn dùng kích thước cố định $\rightarrow$ trên `9:16` chữ bị quá to so với ô, còn trên `1:1` / `4:5` lại thiếu cân đối khoảng trống.
4. **Chưa tối ưu mật độ thông tin cho vùng an toàn `9:16`:**
   Trên `9:16`, vùng chừa cho UI mạng xã hội chiếm tới `40%` chiều cao (`12%` trên + `28%` dưới) và `15%` mép phải. Việc giữ nguyên lượng chữ dày đặc của `16:9` khiến bố cục mất "khoảng thở".

---

## III. Tư duy cốt lõi: "Một Lõi Nội Dung — Nhiều Bản Vẽ Bố Cục" (Hybrid Multi-Frame)

| Cách tiếp cận | Cơ chế | Ưu điểm | Nhược điểm |
| :--- | :--- | :--- | :--- |
| **100% Tự động** | Làm 1 bản, máy tự bẻ sang mọi khung | Nhanh nhất | Mất quyền chủ động sáng tạo; bài phức tạp dễ xấu |
| **100% Thủ công** | Viết lại riêng từng file cho mỗi khung | Đẹp và tự do nhất | Tốn gấp 3–4 lần công sức; khó đồng bộ khi sửa dữ liệu |
| **Hybrid (Khuyên dùng)** | **1 Lõi mô phỏng + Layout tùy chỉnh theo khung** | **Logic viết 1 lần; mỗi khung giữ trọn thẩm mỹ & nhịp kể chuyện** | Cần tách bạch rõ Lõi nội dung và Vỏ bố cục ngay từ đầu |

- **Tự động chỉ là phương án mặc định (fallback)** giúp tạo nhanh bản nháp ban đầu.
- **Người thiết kế luôn giữ quyền chủ động cao nhất:** Cùng một bộ component nội dung ("diễn viên"), bạn có thể sắp xếp theo từng bố cục khác nhau ("sân khấu") cho `16:9`, `9:16`, `4:5`, `1:1` — đảo vị trí, đổi tỷ lệ chia ô, ẩn bớt khối phụ hoặc chia nhỏ nhịp xuất hiện tùy theo ý đồ nghệ thuật.

---

## IV. Các Nguyên Lý Thiết Kế Rút Ra (Design Principles)

1. **Nguyên lý 1 — Tách biệt Lõi nội dung & Vỏ bố cục (*Content Core vs. Frame Shell*):**
   Mọi thành phần mô phỏng (hình học, đồ thị, bảng biến thiên, code, công thức) phải đóng gói thành khối độc lập theo kích thước ô chứa, không hardcode tọa độ hay pixel cố định theo màn `16:9`.
2. **Nguyên lý 2 — Tự động là mặc định, Tùy chỉnh theo khung là ưu tiên (*Auto-Default, Override-First*):**
   Các khung như `SplitFrame`, `BentoGridFrame`, `ComparisonFrame` cung cấp sẵn cách xếp mặc định theo hướng màn hình, nhưng mọi composition/bài giảng đều có quyền ghi đè layout, đảo thứ tự hoặc chọn cấu trúc hoàn toàn riêng cho từng tỷ lệ (`16:9`, `9:16`, `4:5`, `1:1`).
3. **Nguyên lý 3 — Phân biệt 3 dáng hình học thay vì chỉ "ngang / dọc":**
   - **Rộng (`16:9`):** Ưu tiên bố cục 2 cột song song (Hình + Giải thích đối chiếu).
   - **Vuông / Hơi cao (`1:1`, `4:5`):** Ưu tiên 1 khối trung tâm lớn + tối đa 1 dải tiêu đề/kết luận gọn; không ép kiểu chia tầng dài của `9:16`.
   - **Dọc cao (`9:16`):** Bố cục 3 tầng gọn trong vùng an toàn `social-vertical` (Hook trên $\rightarrow$ Visual giữa $\rightarrow$ Kết luận dưới).
4. **Nguyên lý 4 — Điều tiết mật độ theo kích thước (*Content Density & Pacing*):**
   Không nhồi cùng một lượng chữ của `16:9` vào `9:16` hay `4:5`. Trên khung hẹp, tách các bước giải/chứng minh thành từng nhịp xuất hiện nối tiếp nhau để giữ khoảng thở thị giác.
5. **Nguyên lý 5 — Đồng bộ tỷ lệ từ khung cha & Kiểm chứng bằng HUD:**
   Cỡ chữ, khoảng đệm và độ dày nét vẽ của phần ruột phải tỷ lệ theo sân khấu hiện tại; mọi thiết kế `9:16` bắt buộc kiểm tra chéo qua `HUD Overlay` trên Showcase trước khi hoàn tất.

---

## V. Quy trình 4 bước tạo một nội dung mô phỏng đa khung hình

1. **Bước 1 — Chọn Khung gốc (`Master Frame`) & Tách 4 khối cốt lõi:**
   Xác định nền tảng chính của bài (`16:9` cho bài giảng sâu hoặc `9:16` cho video ngắn), rồi chia nội dung thành: *(1) Tiêu đề/Hook, (2) Hình mô phỏng chính, (3) Giải thích/Công thức chốt, (4) Khối phụ (tiến độ, nhãn bước).*
2. **Bước 2 — Đóng gói Lõi mô phỏng độc lập:**
   Xây dựng phần tính toán, dữ liệu và hoạt ảnh ở Bước 1 một lần duy nhất dưới dạng các component độc lập, nhận kích thước từ ô chứa bên ngoài.
3. **Bước 3 — Dàn & Tinh chỉnh Layout cho từng khung:**
   Dùng bản gợi ý mặc định làm nền, sau đó tinh chỉnh riêng cho `16:9` (2 cột thoáng), `9:16` (3 tầng trong safe-area, tách nhịp từng bước), và `4:5` / `1:1` (1 khối chính nổi bật + 1 dòng chốt gọn).
4. **Bước 4 — Kiểm tra chéo trên Showcase:**
   Chuyển qua lại `16:9` $\rightarrow$ `9:16` (+ bật `HUD Overlay`) $\rightarrow$ `4:5` $\rightarrow$ `1:1` để kiểm tra độ rõ chữ, độ cân đối hình vẽ và không bị che khuất trước khi xuất video.
