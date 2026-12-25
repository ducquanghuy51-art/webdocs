# Mô tả chuẩn hóa hệ Interface: Remotion, SlideKit, MDX-Book (`guide-008`)

- **Ngày:** 2026-12-25
- **Trạng thái:** ✅ Chủ dự án duyệt ngày 25/12/2026, gồm cả bốn đề xuất D1–D4 ở mục 13. Tài liệu này nói **đích đến là gì và kiểm bằng cách nào**, chưa phải kế hoạch
- **Phạm vi:** `remotion-studio` · `slidekit-studio` · `mdx-book-studio` · `studio-shell` · `scene-renderer` · `domain-visuals`
- **Tiền nhiệm (Trước đó):** [guide-004](guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) (cấu trúc thư mục) · [guide-007](guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) (đặt tên) · [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [design-003](../design/design-003_2026-12-21_hien-phap-thiet-ke-toi-thuong-48-domain-visuals-ba-studio.md) (48 hình) · [rev-118](../reviews/rev-118_2026-12-25_kiem-toan-toan-dien-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-087 — Chuẩn hóa hệ Interface ba studio](../plans/plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md)
- **Khi mâu thuẫn:** tài liệu này quyết định *mức đồng bộ và tiêu chuẩn kiểm tra*. Các tài liệu trên vẫn giữ phần chi tiết của chúng và được sửa cho khớp trong kế hoạch

## 1. Đích đến trong một câu

> **Một hệ thiết kế, ba phương tiện.** Người dùng mở studio nào cũng nhận ra ngay cùng một sản phẩm; nhưng video vẫn ra video, slide vẫn ra slide, sách vẫn ra sách.

Chuẩn hóa ở đây **không** có nghĩa là ba studio dùng chung dữ liệu bài giảng hay viết chung một mã. Nó có nghĩa là:

1. Chỗ nào người dùng kỳ vọng giống nhau thì **giống hoàn toàn**.
2. Chỗ nào phương tiện đòi khác nhau thì **khác có chủ ý, có ghi lại**.
3. Mỗi loại thành phần có **một khuôn và một bài kiểm tra**, để người làm sau thêm cái thứ 49, thứ 29 mà không phải đoán.

## 2. Ba mức đồng bộ

| Mức | Nghĩa | Áp dụng cho |
| --- | --- | --- |
| **A. Đồng nhất** | Một nguồn mã, một kết quả. Khác nhau là lỗi | Khung app trình diễn · 48 hình chuyên ngành · bảng màu gốc của theme |
| **B. Cùng chuẩn, khác thể hiện** | Cùng tên, cùng vai trò, cùng bài kiểm tra; mã và chi tiết hiển thị riêng | Tinh chỉnh theme · primitives lõi · 5 nhóm layout |
| **C. Đặc thù** | Chỉ có ở một studio, vẫn theo khuôn chung về đặt tên, tài liệu, kiểm tra | 28 template của từng studio · primitives riêng · lab · hiệu ứng video, in A4 |

Mọi thành phần phải khai báo mình thuộc mức nào. Nhãn "Đồng bộ" trên giao diện **được tính từ kết quả kiểm tra**, không viết tay. Hiện nay nhãn "Đồng bộ 100%" gắn cho 5 primitives ở Remotion, 13 ở SlideKit và 15 ở MDX-Book: ba danh sách của cùng một thứ mà không khớp nhau.

---

## 3. App trình diễn — mức A

### 3.1. Hiện trạng

Ba app đã dùng chung khung `studio-shell`, nên thanh bên, thanh trên và chân trang gần giống nhau. Những chỗ còn lệch, thấy khi mở cả ba cạnh nhau:

| Chỗ lệch | Remotion | SlideKit | MDX-Book |
| --- | --- | --- | --- |
| Tên template | "Mở đầu bài học (LessonIntro)", bị cắt cuối | "Lesson Intro" | "Closing Qa", viết hoa sai |
| Nhãn nhóm template | `opening`, `theory` | "Mở bài", "Lý thuyết", "Kết bài" | `opening`, `theory` |
| Thứ tự 28 template | Theo 5 nhóm | Thứ tự riêng | Theo 5 nhóm |
| Theme lúc mở app | Blueprint | Editorial | Editorial |
| Màn mở đầu | Examples | Template đầu tiên | Examples |
| Bộ lọc primitives | Typography, Motion, Overlays, Backdrops… | Core, Data, Diagrams, Media, Signature | Typography, Overlays, Media, Surface… |
| Số layout | 12 (lẫn sân khấu và khung chữ) | 5 | 5 |
| Biểu đồ, Diff, Terminal | Nằm ở Domains | App xếp vào Primitives, dù mã nằm ở `domains` | Nằm ở Domains |
| Nền vùng xem danh mục | Xám trung tính | Xám trung tính | Lẫn màu nền của theme |
| Lề ngoài | Sát mép | Sát mép | Lệch 8 px |
| Mô tả ví dụ | Lẫn tiếng Anh | Tiếng Việt | Tiếng Việt |

### 3.2. Chuẩn

**Giải phẫu cố định, năm vùng:** thanh bên · thanh trên · dải lọc · sân khấu · bảng thông tin bên phải; thêm chân trang trạng thái. Vị trí, kích thước, khoảng cách, phông chữ, biểu tượng, bo góc và trạng thái rê chuột giống hệt nhau.

**Thanh bên, đúng thứ tự:** chuyển studio → tìm nhanh → Tổng quan → Examples → 28 Templates theo 5 nhóm → Domains → Primitives → Layouts → Compute → Studio Lab → chế độ Dev.

**Chỉ bốn chỗ được khác:**

| Chỗ | Remotion | SlideKit | MDX-Book |
| --- | --- | --- | --- |
| Biểu tượng và tên studio | ✓ | ✓ | ✓ |
| Khổ xem | 16:9 · 9:16 · 4:5 · 1:1 | 16:9 · 4:3 | Web · Tablet · Mobile · A4 |
| Thanh điều khiển dưới sân khấu | Phát, dòng thời gian | Bước trước, bước sau, in | Cuộn, lật trang, in |
| Studio Lab | Chuyển cảnh, chuyển động | Chuyển trang, hiệu ứng | Lật trang, đọc và in A4 |

**Quy tắc nội dung**
- Tên, nhãn nhóm, thứ tự và mô tả lấy từ **một danh mục chung**; không app nào tự viết. Danh mục này đã có sẵn cho 28 template (`CANONICAL_TEMPLATE_PURPOSES`), nhưng chưa app nào dùng giống nhau.
- Tên chính bằng tiếng Việt, tên kỹ thuật là dòng phụ. Không trộn hai ngôn ngữ trong một câu.
- Mọi con số trên giao diện được đếm từ danh mục thật.
- Mọi mục có đủ ba phần xem: **Preview · MDX · JSX**, và bảng thông tin có ba thẻ: **Props · Cú pháp · Schema**.
- Theme của nội dung **không bao giờ** tràn ra khung app. Khung app chỉ có sáng và tối.
- Có đủ bốn trạng thái: đang tải, trống, lỗi, bình thường. Một ví dụ hỏng hiện lý do, không hiện màn hình trống.

### 3.3. Tiêu chuẩn kiểm tra

| Mã | Tiêu chuẩn | Ngưỡng |
| --- | --- | --- |
| APP-1 | Chụp cùng một trang ở ba app, che bốn chỗ được phép khác rồi so ảnh | Lệch ≤ 0,5% điểm ảnh |
| APP-2 | Nhãn, thứ tự và số đếm của Templates, Domains, Primitives lõi | Khớp danh mục chung 100% |
| APP-3 | Bàn phím: Tab, Ctrl+K, Esc, mũi tên | Cùng thao tác, cùng kết quả ở ba app |
| APP-4 | axe WCAG 2 AA, sáng và tối, bề rộng 1440 và 390 px | 0 lỗi |
| APP-5 | Mở mọi mục trong app, ở bản phát triển và bản build | 0 trang trống, 0 lỗi console |

---

## 4. Theme — mức A cho gốc, mức B cho tinh chỉnh

### 4.1. "Mã màu Blueprint chép ở 6 tệp" nghĩa là gì

Theme Blueprint có nền xanh đậm `#0a1628`. Đáng lẽ mã này được viết **một lần**, mọi nơi khác đọc từ đó. Hiện nó được **gõ tay lại ở 6 tệp** của thư viện:

| # | Tệp | Nền | Thẻ (surface) | Chữ chính | Chữ phụ |
| ---: | --- | --- | --- | --- | --- |
| 1 | `domain-visuals/src/theme.ts` | `#0a1628` | **`#10203a`** | **`#e0f2fe`** | **`#7dd3fc`** |
| 2 | `slidekit-studio/…/core/tokens/slideTokens.ts` | `#0a1628` | `#11223d` | `#f8fafc` | `#94a3b8` |
| 3 | `slidekit-studio/…/themes/blueprint/blueprint.ts` | `#0a1628` | `#11223d` | `#f8fafc` | – |
| 4 | `remotion-studio/…/themes/blueprint/blueprint.ts` | `#0a1628` | `#11223d` | **`#ffffff`** | **`#cbd5e1`** |
| 5 | `mdx-book-studio/…/core/tokens/book-design-tokens.ts` | `#0a1628` | `#11223d` | `#f8fafc` | `#94a3b8` |
| 6 | `mdx-book-studio/…/themes/blueprint/blueprint.ts` | `#0a1628` | `#11223d` | `#f8fafc` | `#94a3b8` |

Hình dung như sáu người cùng chép một công thức nấu ăn: sau vài lần sửa, mỗi bản khác một chút. Chỗ in đậm là chỗ đã lệch. Hậu quả nhìn thấy được:

- Hình chuyên ngành đặt trong slide Blueprint có màu chữ khác với chữ xung quanh.
- Muốn đổi một màu phải sửa 6 nơi; quên một nơi là lệch.
- Còn **hai bản nữa mang tên Blueprint nhưng là nền sáng**: `slidekit-studio/…/primitives/shared/tokens.ts` (`#F3F6FA`) và CSS trang đọc của sách (`#fdfdf8`). Bản thứ nhất là nguyên nhân công thức trong SlideKit Blueprint gần như không đọc được.

Các theme khác cũng vậy. Thẻ của Editorial có ba màu khác nhau (`#fcf9f2`, `#fffdf8`, `#ffffff`). Sách theme **Modern** mở ra trang **trắng**, chữ nhấn xanh `#1f5fbf`, trong khi Modern ở hai studio kia là nền gần đen, nhấn `#38bdf8`.

Bảng màu đúng thật ra đã được chốt trong design-003, nhưng mã chưa tuân theo.

### 4.2. Chuẩn: một gốc, ba tầng

| Tầng | Nội dung | Ai được đổi |
| --- | --- | --- |
| **1. Bản sắc** | Màu, cặp phông, kiểu góc, kiểu nét, tinh thần | Không studio nào. Chỉ sửa ở nguồn duy nhất |
| **2. Tinh chỉnh theo phương tiện** | Cỡ chữ, giãn dòng, độ dày nét, mật độ, bóng, chuyển động | Từng studio, trong giới hạn ở 4.4 |
| **3. Nội dung** | Chọn theme nào, nhấn chỗ nào | Người soạn |

Không component nào viết mã màu. Component hỏi theo **vai trò** ("chữ phụ", "màu nhấn"), không hỏi theo màu.

### 4.3. Bảng màu gốc

Bản màn hình, chép theo nguồn duy nhất `js-interface-packages/scene-renderer/src/theme/sources/`; khi lệch thì nguồn đúng. Số trong ngoặc là tương phản thấp nhất trên ba lớp nền (nền, thẻ, thẻ nổi); chuẩn cho chữ là 4,5.

| Vai trò | Editorial | Modern | Blueprint | Chalkboard |
| --- | --- | --- | --- | --- |
| Tinh thần | Sách học thuật in giấy ngà | Sân khấu công nghệ, tối, tinh gọn | Bản vẽ kỹ thuật | Bảng phấn lớp học |
| Nền | `#f7f2e6` | `#09090b` | `#0a1628` | `#14261c` |
| Thẻ | `#fffdf8` | `#141418` | `#11223d` | `#1b3326` |
| Thẻ nổi | `#f2ead8` | `#1e1e24` | `#172e52` | `#234231` |
| Chữ chính (tương phản) | `#2a231a` (13,0) | `#f4f4f5` (15,1) | `#f8fafc` (13,0) | `#f7f4e9` (10,1) |
| Chữ phụ | `#635648` (5,9) | `#a1a1aa` (6,5) | `#94a3b8` (5,3) | `#a6bfb0` (5,6) |
| Nhấn chính | `#8a2a1f` (7,2) | `#38bdf8` (7,7) | `#38bdf8` (6,3) | `#facc15` (7,2) |
| Nhấn phụ | `#22605b` (6,1) | `#9e84ff` (5,7) | `#c7cfff` (8,9) | `#68fa8b` (8,3) |
| Nổi bật | `#84660d` (4,5) | `#f59e0b` (7,7) | `#fcb700` (7,7) | `#ff77d1` (4,6) |
| Trạng thái trung tính | `#574c40` (7,0) | `#c4c4cc` (9,6) | `#b6c4d6` (7,7) | `#cfd9cf` (7,6) |
| Thông tin | `#1a578a` (6,3) | `#9dc2ff` (9,2) | `#b0b6f9` (7,0) | `#a3cffd` (6,8) |
| Thành công | `#033f00` (10,2) | `#2fde85` (9,4) | `#50e5aa` (8,5) | `#8fbf4b` (5,1) |
| Cảnh báo | `#351300` (14,1) | `#fcdd49` (12,3) | `#f5f29f` (11,7) | `#ffe9cc` (9,4) |
| Nguy hiểm | `#ba006b` (5,3) | `#f76c7f` (5,8) | `#f78485` (5,5) | `#f9a598` (5,7) |

Hai điểm cần lưu ý:
- Cảnh báo của Editorial đang gần nâu đen. Chủ dự án đã duyệt đổi sang hổ phách đậm, nhưng chưa đổi được: phép kiểm màu đòi cảnh báo cách nhấn chính và nổi bật ít nhất 15 (OKLab × 100), và trên nền sáng không màu hổ phách nào đạt cả điều đó lẫn tương phản 4,5.
- Modern và Blueprint có **cùng màu nhấn**, nên ô chọn theme trông giống hệt nhau. Ô chọn phải thể hiện cả nền lẫn màu nhấn.

**Mỗi theme có hai bản:** *bản màn hình* (bảng trên) và *bản giấy* (nền sáng, để in và đọc lâu). Bản giấy của Modern, Blueprint và Chalkboard phải giữ cùng tông nhấn, phông và kiểu nét, để vẫn nhận ra là theme đó. Cả hai bản nằm trong nguồn duy nhất.

### 4.4. Được tinh chỉnh gì ở mỗi studio

| Yếu tố | Remotion (xem trên màn hình, video nén) | SlideKit (nhìn từ xa) | MDX-Book (đọc gần, in) |
| --- | --- | --- | --- |
| Cỡ chữ nhỏ nhất: thân / chú thích / nhãn hình | 24 / 18 / 16 px | 18 / 14 / 12 px | 15 / 12 / 11 px |
| Độ dày nét | Tăng 15–20% | Chuẩn | 0,85–1,0 lần |
| Bóng, phát sáng, hạt | Được, tiết chế | Rất nhẹ | Không; bản in chỉ dùng đường kẻ |
| Chuyển động | Theo khung hình | Theo bước | Không, trừ tương tác |
| Chế độ đọc giấy, sepia, đêm | – | – | Có, là biến thể của cùng theme |
| **Đổi mã màu, phông, tên theme** | **Không** | **Không** | **Không** |

Mỗi tinh chỉnh là một dòng khai báo có lý do. Không khai báo thì không được khác.

### 4.5. Tiêu chuẩn kiểm tra

| Mã | Tiêu chuẩn | Ngưỡng |
| --- | --- | --- |
| THM-1 | Số nơi định nghĩa bảng màu gốc | Đúng 1 |
| THM-2 | Mã màu viết trong component | 0, trừ màu mang nghĩa khoa học có trong danh sách |
| THM-3 | Màu đo được trên trang của từng vai trò, ở ba studio | Trùng bảng gốc |
| THM-4 | Tương phản đo trên trang thật, cả bản màn hình và bản giấy | Chữ ≥ 4,5; nét ≥ 3,0 |
| THM-5 | Đổi theme thì mọi thành phần đổi theo | Không có ảnh trùng nhau giữa hai theme |

---

## 5. 48 hình chuyên ngành — mức A

**Giữ nguyên cách làm hiện tại:** một nguồn vẽ trong `domain-visuals`, ba studio chỉ bọc lại. Chỉ sửa lỗi (rev-118, F-03 và F-15) và chốt chuẩn để thêm hình mới.

### 5.1. Hồ sơ bắt buộc của một hình

| # | Phần | Yêu cầu |
| ---: | --- | --- |
| 1 | **Định danh** | `id`, tên tiếng Việt, môn, chủ đề, mục đích trong một câu |
| 2 | **Kiểu dữ liệu vào** | TypeScript chặt, không `unknown`; mỗi trường có mô tả, đơn vị, giá trị hợp lệ |
| 3 | **Kiểm dữ liệu** | Thiếu, sai kiểu, sai số lượng hoặc `NaN` thì hiện thông báo nêu đúng trường sai. Không vẽ khung trống |
| 4 | **Quy tắc khoa học** | Điều luôn phải đúng, viết thành phép kiểm. Ví dụ bảng xét dấu: số dấu bằng số khoảng; dấu đổi tại nghiệm bội lẻ |
| 5 | **Nguồn tính toán** | Gói `fast*` nào cấp số liệu; hình không tự tính lại |
| 6 | **Ba dữ liệu mẫu** | Thông thường, biên (ít hoặc nhiều nhất), cố ý sai |
| 7 | **Lộ trình hiện dần** | Trạng thái ở 0, 25, 75 và 100% để video và slide dùng |
| 8 | **Mô tả cho người khiếm thị** | Sinh từ dữ liệu, nêu được kết luận chính |
| 9 | **Ví dụ sử dụng** | MDX và JSX chạy được, ở cả ba studio |

### 5.2. Tiêu chuẩn kiểm tra

| Mã | Tiêu chuẩn | Ngưỡng |
| --- | --- | --- |
| DOM-1 | Đủ 9 phần hồ sơ | 100% |
| DOM-2 | Quy tắc khoa học so với giá trị tính độc lập | Đúng hết |
| DOM-3 | Dữ liệu sai | Luôn có thông báo, không bao giờ vẽ trống |
| DOM-4 | Vẽ ở 3 studio × 4 theme | Cùng hình học; không cắt chữ, không đè nhãn, đạt cỡ chữ ở 4.4 |
| DOM-5 | Ký hiệu theo ISO, IEC, IUPAC (design-003, phần I) | 0 công thức viết bằng ký tự thô |
| DOM-6 | Đường cong | Đủ điểm để mắt không thấy gãy; hoặc ghi rõ là số liệu rời |
| DOM-7 | Điểm thẩm mỹ theo thang của design-003 | ≥ 90/100, người chấm khác người làm |

**Thêm hình thứ 49:** viết hồ sơ → chủ dự án duyệt mẫu → vẽ → chạy DOM-1 đến DOM-7 → người thứ hai kiểm khoa học → vào danh mục. Thiếu một bước thì không vào danh mục.

---

## 6. 28 template — mức C, nhưng chuẩn tuyệt đối trong từng studio

**Giữ ba bộ riêng.** Video, slide và sách kể cùng một ý theo ba cách khác nhau, nên dữ liệu vào được phép khác nhau. Điều phải thống nhất tuyệt đối là **bên trong mỗi bộ**.

### 6.1. Vấn đề bên trong từng bộ

- **SlideKit:** cùng một dòng chữ nhỏ trên tiêu đề, 13 template gọi là `eyebrow`, 11 template gọi là `kicker` và template Định nghĩa gọi là `categoryLabel` (đếm trên 27 mẫu so được). Phần lớn không kế thừa kiểu dữ liệu chung nào.
- **Remotion:** có kiểu gốc chung, nhưng các danh sách chính mang tên khác nhau tùy mẫu và chưa có quy tắc chọn tên.
- **MDX-Book:** có kiểu gốc chung, nhưng nhiều mẫu chỉ nhận một chuỗi chữ (ví dụ mẫu Thí nghiệm vật lý chỉ có `measurement`), chưa đủ để dựng một mục sách thật.

### 6.2. Điểm chung của cả ba bộ

- 28 mục đích, 5 nhóm, cùng `id`, cùng tên tiếng Việt, cùng thứ tự: Mở đầu 4 · Lý thuyết 6 · Phân tích 6 · Luyện tập 6 · Chuyên ngành 6.
- Cùng cấu trúc thư mục, cùng cách đăng ký, cùng hồ sơ.
- Nhóm Chuyên ngành dùng 48 hình ở mục 5, không vẽ lại.

### 6.3. Hồ sơ bắt buộc của một template

| # | Phần | Yêu cầu |
| ---: | --- | --- |
| 1 | Mục đích | Một câu: người học hiểu điều gì sau khung này |
| 2 | Kiểu gốc | Kế thừa kiểu gốc của studio; phần chung chỉ có **một tên**: `eyebrow`, `title`, `subtitle`, `footer` |
| 3 | Dữ liệu riêng | Tên theo từ điển của studio; công thức luôn mang hậu tố `Latex` |
| 4 | Sức chứa | Số mục và độ dài chữ tối thiểu, đẹp nhất, tối đa |
| 5 | Khi quá tải | Rút gọn, chia khung hay báo lỗi. Không bao giờ để chữ tràn |
| 6 | Điểm nhìn | Một điểm nhấn duy nhất, ghi rõ là gì |
| 7 | Bố cục | Dùng layout nào trong 5 nhóm |
| 8 | Dữ liệu mẫu | Một bài thật, đúng khoa học, bằng tiếng Việt; thêm mẫu ngắn nhất và dài nhất |
| 9 | Tài liệu | MDX, JSX, bảng props |

### 6.4. Luật riêng của mỗi bộ

| | `Video*Scene` | `Slide*Template` | `Book*Section` |
| --- | --- | --- | --- |
| Khung | 1920×1080; đủ 16:9, 9:16, 4:5, 1:1 | 1280×720; 4:3 | Chiều rộng đọc 65 ký tự; A4 |
| Đơn vị nhịp | Khung hình (`…Frames`) | Bước | Không có |
| Phải có | Vào, giữ, ra; giữ hình cuối ≥ 45 khung hình | Đọc được ở bước đầu và bước cuối | Ngắt trang đẹp, có mã neo |
| Không được | Ngẫu nhiên, đồng hồ thật | Đổi bố cục theo bề rộng | Phụ thuộc màu nền khi in |
| Tắt chuyển động | Ra khung cuối | Ra trạng thái đủ bước | – |

### 6.5. Tiêu chuẩn kiểm tra

| Mã | Tiêu chuẩn | Ngưỡng |
| --- | --- | --- |
| TPL-1 | Đủ 9 phần hồ sơ; đúng kiểu gốc và từ điển tên | 28/28 mỗi bộ |
| TPL-2 | Ba dữ liệu mẫu (ngắn, chuẩn, dài) × 4 theme × mọi khổ | 0 tràn, 0 cắt, 0 đè chữ |
| TPL-3 | Cỡ chữ và tương phản | Theo 4.4 và THM-4 |
| TPL-4 | Luật riêng ở 6.4 | Đạt hết |
| TPL-5 | Điểm thẩm mỹ mục 9 | ≥ 90/100 |

---

## 7. Layouts — mức B

**Giữ mã riêng ở mỗi studio.** Cùng tên nhóm là đúng mục đích. Phần cần chuẩn là *ý nghĩa*:

| Nhóm | Vai trò | Vùng nội dung, cùng tên ở ba studio |
| --- | --- | --- |
| `shell` | Khung ngoài và lề an toàn | `header` · `children` · `footer` |
| `split` | Hai vùng cạnh nhau | `primary` · `secondary` · tỷ lệ |
| `grid` | Lưới nhiều ô | `items` · số cột |
| `comparison` | Đối chiếu | `left` · `right` · `verdict` |
| `focus` | Một tâm điểm, phần còn lại lùi lại | `focus` · `aside` |

- Layout chỉ chia chỗ: không chứa nội dung, màu hay kiến thức môn học.
- Remotion hiện xếp cả sân khấu YouTube, khung chữ dưới và nhãn bước vào Layouts (12 mục). Chúng thuộc phần đặc thù video, hiển thị ở nhóm riêng, để cả ba app cùng có đúng 5 nhóm.

| Mã | Tiêu chuẩn | Ngưỡng |
| --- | --- | --- |
| LAY-1 | Đủ 5 nhóm, đúng tên vùng | 3/3 studio |
| LAY-2 | Nội dung ngắn, dài, trống ở mỗi vùng | Không vỡ, không tràn |
| LAY-3 | Khoảng cách theo thang 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 | 100% |

---

## 8. Primitives — nâng mức đồng bộ, vẫn cho phép đặc thù

### 8.1. Ba tầng

**Tầng 1 — Lõi chung (mức B):** ba studio đều có, cùng tên gốc, cùng thuộc tính chính, cùng ý nghĩa. 18 khối đã duyệt:

| Nhóm | Khối | Hiện trạng |
| --- | --- | --- |
| Chữ và công thức | RichMathText · ScientificNumber · AnnotatedEquation · EquationDerivation | Đủ ở ba studio |
| Sơ đồ | TimelineRail · ProcessChevronFlow · CycleRadialDiagram · HierarchyTreeGraph · MatrixQuadrant2x2 · VennOverlapDiagram · ConnectorAnnotation | Đủ ở ba studio |
| Nhấn mạnh | Callout | Đủ, hai tên (`CalloutBox`, `Callout`) |
| | QuoteBlock | Thiếu ở Remotion |
| | SectionHeader | Thiếu ở SlideKit |
| | BeforeAfterCompare | Thiếu ở Remotion |
| Vật chứa | CodeBlock | Đủ, ba tên (`CodeSnippet`, `CodeBlock`, `CodeView`) |
| | MediaFrame | Đủ, ba tên |
| | SurfaceCard | Có, mỗi nơi một tên và một kiểu |

**Tầng 2 — Đặc thù phương tiện (mức C):** giữ và khuyến khích phát triển, vì đây là chỗ mỗi studio tỏa sáng.
- Remotion: nền chuyển động, máy quay, phụ đề karaoke, tiêu điểm, số chạy.
- SlideKit: hiện từng bước, vẽ nét, thấu kính tiêu điểm, bảng công thức tương tác.
- MDX-Book: chú thích cuối trang, âm thanh, mô phỏng, trình phát video.

**Tầng 3 — Không phải primitive:** biểu đồ, bảng dữ liệu, Diff, Terminal thuộc Domains. App SlideKit phải hiển thị đúng chỗ này.

### 8.2. Quy tắc

- Tên: tiền tố studio (`Video`, `Slide`, `Book`) + tên gốc, giống cách 48 hình đang làm.
- Thuộc tính chung chỉ có một tên: `title`, `caption`, `latex`, `tone`, `emphasis`, `className`, `style`.
- `tone` có cùng năm giá trị ở mọi nơi: `neutral`, `info`, `success`, `warning`, `danger`.
- Cần một khối mới: tìm trong lõi trước. Nếu hai studio cùng cần thì khối đó phải vào lõi.
- Bộ lọc trong ba app dùng cùng nhóm: Chữ và công thức · Sơ đồ · Nhấn mạnh · Vật chứa · Đặc thù.

| Mã | Tiêu chuẩn | Ngưỡng |
| --- | --- | --- |
| PRI-1 | Lõi có đủ ở ba studio, đúng tên và thuộc tính chung | 18/18 |
| PRI-2 | Cùng dữ liệu, cùng theme ở ba studio | Cùng nội dung, thứ tự, vai trò màu |
| PRI-3 | Đủ theme, cỡ chữ, tương phản | Theo 4.4 và THM-4 |
| PRI-4 | Khối đặc thù có ghi lý do vì sao không thuộc lõi | 100% |

---

## 9. Chuẩn thẩm mỹ

### 9.1. Năm nguyên tắc

1. **Nội dung là ngôi sao.** Khung app, đường viền, bóng và nhãn đều lùi lại. Bỏ được thứ gì mà ý vẫn rõ thì bỏ.
2. **Mỗi khung một ý, một điểm nhấn.** Nheo mắt nhìn vẫn biết phải nhìn vào đâu.
3. **Chính xác là vẻ đẹp.** Công thức cân, trục thẳng, nhãn không đè, số thẳng hàng. Với sản phẩm giáo dục, một hình sai làm mất nhiều lòng tin hơn mười hình đẹp tạo ra.
4. **Mỗi theme có cá tính thật.** Bốn theme khác nhau ở chữ, nhịp, nét và chất liệu, không chỉ đổi màu.
5. **Chuyển động để giải thích.** Mỗi chuyển động trả lời được câu "nó giúp hiểu điều gì?". Không trả lời được thì bỏ.

### 9.2. Dấu ấn nhận diện

Che logo vẫn phải nhận ra sản phẩm. Đề xuất ba dấu ấn, có mặt ở cả ba studio:

- **Công thức sống:** ký hiệu trong công thức cùng màu với đối tượng nó chỉ trong hình.
- **Một nét nhấn:** mỗi khung chỉ một nét đậm hơn, cùng kiểu nét ở mọi hình của theme.
- **Tiếng Việt là ngôn ngữ gốc:** phông đủ dấu, ngắt dòng đúng cụm từ, giãn dòng tính cho dấu.

### 9.3. Những thứ không dùng

Chuyển màu tím–xanh trang trí · thẻ lồng thẻ · viền phát sáng khắp nơi · biểu tượng cảm xúc thay cho hình · chữ xám nhạt cỡ nhỏ · mọi thứ căn giữa · nhãn khoe kỹ thuật ("Đồng bộ 100%", "WCAG AA") trong sản phẩm giao cho người dùng cuối.

### 9.4. Thang chấm template và app

| Tiêu chí | Điểm |
| --- | ---: |
| Đúng khoa học và ký hiệu | 25 |
| Thứ bậc: một điểm nhấn, đọc đúng thứ tự | 20 |
| Chữ: cỡ, giãn dòng, dấu tiếng Việt, công thức | 15 |
| Bố cục và khoảng trống | 15 |
| Cá tính theme | 15 |
| Chi tiết: nét, góc, căn hàng, trạng thái | 10 |

Đạt từ 90 điểm **và** không có lỗi nặng (sai khoa học, cắt chữ, không đọc được). Người chấm không phải người làm. Chủ dự án là người duyệt cuối.

---

## 10. Dễ tích hợp và có giá trị thương mại

Tài liệu không thể hứa doanh thu. Nó có thể chuẩn hóa những điều khiến khách hàng chịu trả tiền và ở lại. Các ngưỡng dưới đây là **đề xuất**, cần đo thật và thử với người dùng.

| Giá trị với khách | Chuẩn sản phẩm | Cách đo |
| --- | --- | --- |
| Có kết quả nhanh | Từ mở app đến có video, slide hoặc trang sách đầu tiên của mình ≤ 10 phút | Quan sát 5 giáo viên chưa biết sản phẩm |
| Tin được | 100% hình trong danh mục qua kiểm khoa học | DOM-2 |
| Trông đắt tiền | Người xem không đoán được là mẫu có sẵn | Thử xem mù với 5–10 người |
| Giao được sản phẩm | Xuất MP4, PDF, trang đọc bằng một lệnh, chạy ở máy sạch | Kiểm tự động mỗi lần đổi mã |
| Gắn vào nơi khác dễ | Mỗi gói một điểm vào rõ ràng, có kiểu dữ liệu và ví dụ chạy được | Dự án mẫu trống cài và chạy ≤ 5 phút |
| Mở rộng được | Thêm hình hoặc template mới không phải sửa mã cũ | Đếm tệp cũ bị sửa: 0, trừ danh mục |
| Nhẹ | JavaScript lần đầu mở app giảm ít nhất một nửa so với hiện nay (3,65 MB và 3,18 MB ở Remotion, SlideKit) | Đo ở bản build |

**Cần làm rõ trước khi bán:** khách hàng đầu tiên là ai (giáo viên, trung tâm, nhà xuất bản hay lập trình viên), bán công cụ hay bán nội dung, và giấy phép của Remotion cùng các phông chữ cho mục đích thương mại. Kho mã hiện để công khai trên GitHub; đây cũng là quyết định kinh doanh cần cân nhắc.

---

## 11. Nguyên tắc nghiệm thu chung

1. **Đo trên trang thật.** Có tệp hay đúng tên không phải là đạt.
2. **Mỗi cổng phải bắt được lỗi cài thử.** Cổng chưa từng báo đỏ thì chưa được tin.
3. **Đo 0 mục là lỗi**, không phải đạt.
4. **Máy kiểm phần đo được, người chấm phần thẩm mỹ.** Không thay cái này bằng cái kia.
5. **Không giữ đường cũ.** Tên, bảng màu và thuộc tính bị thay thì xóa hẳn, không để bản tương thích.
6. Nhãn trạng thái trên app và trong tài liệu chỉ ghi "đạt" khi có kết quả kiểm tra đi kèm.

## 12. Đối chiếu yêu cầu của chủ dự án

| Yêu cầu | Mục | Mức |
| --- | :---: | --- |
| App trình diễn đồng nhất hoàn toàn | 3 | A |
| Dùng chung component minh họa và theme, có tinh chỉnh riêng | 4, 5 | A gốc, B tinh chỉnh |
| 48 hình: chỉ sửa lỗi, có chuẩn để mở rộng | 5 | A |
| 28 template: giữ nguyên, chuẩn tuyệt đối trong từng studio | 6 | C |
| Theme chuẩn hóa lại, giải thích 6 tệp | 4 | A |
| Layout: cùng tên nhóm, mã riêng | 7 | B |
| Primitives đồng bộ cao hơn, vẫn có đặc thù | 8 | B lõi, C riêng |
| Đồng bộ, dễ tích hợp, thẩm mỹ cao, giá trị thương mại | 9, 10 | Tiêu chuẩn chung |

## 13. Bốn quyết định đã chốt

Chủ dự án đồng ý cả bốn đề xuất ngày 25/12/2026.

| # | Câu hỏi | Quyết định | Hệ quả |
| --- | --- | --- | --- |
| **D1** | Sách theme Modern, Blueprint, Chalkboard mở ra nền tối hay nền giấy? | Mở bằng nền tối đúng bản sắc; người đọc chuyển sang giấy bằng một nút; **in luôn dùng bản giấy** | Đổi lựa chọn Modern "Phẳng" nền trắng đã chốt cho sách ngày 03/12/2026. Trang giấy nền trắng vẫn còn, ở nút chuyển và bản in |
| **D2** | Tên hiển thị trong app | Tiếng Việt là chính, tên kỹ thuật là phụ | Thống nhất theo danh mục sẵn có |
| **D3** | Theme mặc định khi mở app | Editorial ở cả ba | Remotion đổi từ Blueprint |
| **D4** | Danh sách 18 primitives lõi ở mục 8.1 | Duyệt như bảng 8.1 | Remotion thêm 2 khối, SlideKit thêm 1 khối, một số khối đổi tên |
