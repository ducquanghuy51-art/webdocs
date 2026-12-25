# Đánh giá giao diện các component JSAtlas còn lại

- **Ngày:** 2026-12-21
- **Trạng thái:** Hoàn tất đánh giá; ghi nhận 2 vấn đề P1 và 3 vấn đề P2
- **Tiền nhiệm (Trước đó):** [rev-104 — Hậu kiểm plan-078, giao diện Examples JSAtlas](rev-104_2026-12-21_hau-kiem-plan-078-giao-dien-examples-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** Chưa có; kế hoạch khắc phục (nếu được lập) sẽ là tài liệu kế nhiệm

## Tóm tắt

JSAtlas có cấu trúc nội dung tốt và khá nhiều dữ liệu hữu ích, nhưng trải nghiệm các màn hình ngoài Examples đang nặng tính kiểm kê hơn là công cụ tra cứu. Những điểm làm giảm chất lượng rõ nhất là tìm kiếm không bao phủ chữ ký/tham số dù nhãn hứa tìm hàm/class/driver, và các điều khiển quan trọng không công bố trạng thái chọn/mở cho trình đọc màn hình. Overview và bảng hệ sinh thái cũng dùng bố cục thiếu hiệu quả: nội dung hẹp giữa vùng làm việc lớn, thẻ kéo giãn theo hàng để lại khoảng trống, còn các trang chi tiết xếp nhiều lớp metadata và nội dung nhỏ.

Đánh giá trong phạm vi các component còn lại: `Sidebar`, `LibrarySwitcher`, `TopBar`, `LibraryOverview`, `ApiDetail` và `EcosystemDashboard`. Không đánh giá lại bố cục Examples/runner, dữ liệu API của các package, hay tính đúng đắn toán học của nội dung. Thứ tự nhóm API vẫn cần tuân thủ `guide-006`; không xem việc giữ thứ tự sư phạm đó là lỗi thiết kế.

## Phương pháp và giới hạn

- Mở ứng dụng JSAtlas đang chạy tại `localhost:3000`, quan sát trang chi tiết `computeTripleProduct`, Overview FastGeo và Dashboard hệ sinh thái ở cửa sổ Chrome khoảng `1920×1080`.
- Thử tìm kiếm `VectorInput`. Danh mục có hiện type `VectorInput`, nhưng không hiện `computeTripleProduct`, dù chữ ký của hàm dùng kiểu đó.
- Đối chiếu hành vi và cấu trúc với `src/components/sidebar/Sidebar.tsx`, `LibrarySwitcher.tsx`, `layout/TopBar.tsx`, `overview/LibraryOverview.tsx`, `detail/ApiDetail.tsx`, `ecosystem/EcosystemDashboard.tsx` và `src/index.css`.
- Chưa đo độ tương phản bằng công cụ, chưa kiểm tra bằng screen reader thực, và chưa đo trực tiếp các viewport nhỏ cho toàn bộ các màn hình này. Kết luận accessibility dựa trên trạng thái DOM/AX và thuộc tính trong component; kết luận responsive nhỏ là giới hạn cần xác minh thêm.

## Phát hiện ưu tiên cao

### P1 — Tìm kiếm hứa phạm vi rộng hơn dữ liệu nó thực sự tìm

Nhãn `Tìm hàm, class, driver...` tạo kỳ vọng tìm được một API qua tên kiểu, tham số hoặc chữ ký. Bộ lọc trong `Sidebar` chỉ khớp `item.name`, `item.title`, `item.summary` (cùng tên/nhãn nhóm); không xét `syntax.signature`, tham số, output contract hay API liên quan. Khi tìm `VectorInput`, kết quả có type `VectorInput` nhưng không có `computeTripleProduct`, mặc dù chữ ký hàm dùng chính kiểu này. Người dùng tìm cách dùng một kiểu dữ liệu sẽ không thấy các hàm nhận kiểu đó và buộc phải đoán đường đi trong cây nhóm.

**Hướng xử lý:** Mở rộng chỉ mục tìm kiếm sang chữ ký, tên/kiểu tham số, output contract và related API; hiển thị vì sao một kết quả khớp. Nếu chưa thể hỗ trợ các miền này, thu hẹp nhãn và giúp người dùng phân biệt tìm tên API với tìm kiểu/chữ ký.

### P1 — Sidebar và thanh trên cùng che giấu trạng thái tương tác khỏi AT

Các nút filter `Tất cả / Vẽ hình / Bảng / Tính toán`, nhóm `Public / Dev` và các nút bung nhóm chỉ thay đổi kiểu hiển thị/biểu tượng. Chúng không có `aria-pressed`, `aria-current` hoặc `aria-expanded` tương ứng. Cây AX vì vậy đọc các mục chủ yếu như những button không có trạng thái; người dùng screen reader khó biết filter hoặc nhóm nào đang hoạt động. `LibrarySwitcher` khai báo `listbox` và `option` nhưng đóng hộp chọn chỉ xử lý Escape/click ngoài, không có điều hướng phím mũi tên/typeahead đặc trưng cho listbox.

**Hướng xử lý:** Dùng semantics phù hợp theo từng điều khiển: `aria-pressed` cho filter và Public/Dev, `aria-expanded` cho disclosure; hoặc dùng pattern tabs/menu/listbox hoàn chỉnh có hỗ trợ bàn phím. Sau đó kiểm tra lại luồng bằng AX tree và screen reader.

## Phát hiện ưu tiên vừa

### P2 — Overview dùng cột hẹp cố định dù vùng làm việc còn rộng

`LibraryOverview` giới hạn nội dung ở `max-w-4xl` (~896px) và căn giữa. Ở cửa sổ quan sát, vùng làm việc sau sidebar rộng khoảng 1600px nhưng nội dung chỉ khoảng 816px; hai bên còn nhiều khoảng trống. Các thẻ chuyên đề và gaps vì thế sớm bị dồn thành các dòng ngắn, còn phần trình diễn API/runner nằm sau danh sách nhóm dài. Overview có nhiều KPI và trạng thái năng lực nhưng hành động tra cứu chính (nhóm/API) không được đưa lên trước phần kiểm kê.

**Hướng xử lý:** Cho Overview dùng chiều rộng linh hoạt hơn theo vùng nội dung còn lại, đặt giới hạn đọc riêng cho đoạn văn thay vì bó toàn bộ layout, và đưa lối vào danh mục/API được chọn lên gần phần đầu. Giữ KPI ở vai trò phụ để tránh biến trang tổng quan thành bảng số liệu.

### P2 — Dashboard kéo thẻ ngắn thành khối rỗng và lặp cùng một mật độ cho mọi package

`EcosystemDashboard` dùng lưới hai cột với thẻ `flex flex-col justify-between`; thẻ trong cùng một hàng bị kéo theo chiều cao của nội dung dài nhất. Quan sát phần Toán học cho thấy thẻ FastCalc cao tương đương thẻ FastGeo nhưng có vùng trống lớn ở đáy. Mỗi thẻ còn lặp mô tả, bốn con số, supported/gap/roadmap; đây là quá nhiều lớp dữ liệu cạnh tranh với tên package và hành động `Mở`.

**Hướng xử lý:** Để hàng thẻ tự theo nội dung hoặc dùng căn trên, chuẩn hóa chiều dài mô tả, giữ một lớp chỉ số cốt lõi và chuyển phần năng lực/gap/roadmap vào trạng thái mở rộng hay trang thư viện. Đừng ép mọi package mang cùng một khối lượng nội dung nếu metadata thực tế khác nhau.

### P2 — Trang chi tiết API đọc như biểu mẫu kiểm kê dài, nhất là khi phải tra nhanh

`ApiDetail` chia tài liệu thành sáu mục đánh số, nhiều heading uppercase cỡ nhỏ, badge, bảng hợp đồng, khối gợi ý tích hợp, code và runner. Ở desktop, bố cục hai cột giữ code cạnh phần hợp đồng, nhưng cùng lúc làm người đọc phải theo dõi nhiều loại thông tin và nhiều mức ưu tiên. Ở code detail đã xem, các bảng và card có thể cạnh tranh với điều người dùng thường cần trước tiên: chữ ký, tham số, giá trị trả về và một ví dụ ngắn.

**Hướng xử lý:** Tổ chức phần đầu theo luồng tra cứu API: chữ ký → tham số/giá trị trả về → ví dụ tối thiểu; gom module, related API và gợi ý tích hợp thành metadata thứ cấp. Dùng heading có phân cấp thị giác rõ hơn, giảm số card/border liên tiếp và chỉ ghim khu vực code khi nó không chiếm ưu thế hơn nội dung tra cứu.

## Điểm đang làm tốt

- Trật tự API trong sidebar nhất quán với nhóm kiến thức; giữ trật tự này theo `guide-006`.
- Tên hàm monospace, breadcrumb, package/version và badge loại output giúp nhận dạng context nhanh.
- Thư viện, overview và dashboard cùng dùng các màu trạng thái tương tự; dark mode và các vùng scroll độc lập đã có.
- Trang chi tiết có chữ ký, hợp đồng đầu ra, ví dụ chạy được và liên kết API liên quan; vấn đề chủ yếu là cách ưu tiên và mật độ trình bày.

## Thứ tự khắc phục đề xuất

1. Sửa chỉ mục tìm kiếm để truy vấn theo tên kiểu/chữ ký có thể tìm được API liên quan; đây là lối vào cốt lõi của catalog.
2. Bổ sung semantics và keyboard behavior cho filter, disclosure, Public/Dev và library picker.
3. Thiết kế lại Overview theo vùng nội dung thực tế và ưu tiên lối tra cứu.
4. Giảm khoảng trống và mật độ lặp trên dashboard 12 package.
5. Tinh gọn trang API detail, sau đó rà lại breakpoint theo chiều rộng content thực tế (đã trừ sidebar và gutter), không chỉ theo viewport.

## Kết luận

JSAtlas không thiếu dữ liệu; nó đang bắt người dùng nhìn quá nhiều cấu trúc cùng lúc và tìm API bằng một công cụ chưa lập chỉ mục đủ sâu. Ưu tiên cần làm là biến sidebar thành lối tra cứu đáng tin cậy, làm trạng thái giao diện rõ với công nghệ hỗ trợ, rồi giảm khối lượng thị giác trên Overview, Dashboard và API detail. Chỉ nên bắt đầu một đợt polish sau khi hai P1 này được xử lý; nếu không, UI có thể đẹp hơn nhưng vẫn khiến người dùng tìm chậm và không biết trạng thái điều khiển.
