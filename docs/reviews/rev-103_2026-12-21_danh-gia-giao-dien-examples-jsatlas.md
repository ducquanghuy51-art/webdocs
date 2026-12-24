# Đánh giá giao diện Examples của JSAtlas

- **Ngày:** 2026-12-21
- **Trạng thái:** Hoàn tất đánh giá giao diện và hành vi hiển thị chính
- **Tiền nhiệm (Trước đó):** [rev-023 — Đánh giá cấu trúc và hiển thị JSAtlas](rev-023_2026-12-16_danh-gia-cau-truc-va-hien-thi-jsatlas.md); [plan-037 — Bổ sung mục Examples đa góc nhìn cho JSAtlas](../plans/plan-037_2026-12-16_bo-sung-muc-examples-da-goc-nhin-cho-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** Chưa có

## Tóm tắt

**Phán quyết:** giao diện có đủ tính năng nhưng chưa có một luồng học tập rõ ràng. Nó đang dồn trang giới thiệu bài toán, API liên quan, bốn biến thể code, chế độ so sánh và sandbox chạy kết quả vào cùng một màn hình. Tại 1280px, nội dung đọc được nhưng dày và bị chia cột hẹp; tại 820px, chế độ so sánh vẫn ép hai code pane nằm cạnh nhau. Người dùng phải tự ráp ý nghĩa của các vùng thay vì được dẫn từ bài toán đến lời giải và kết quả.

Đây không phải vấn đề “thiếu bóng đổ” hay cần thêm màu. Vấn đề nằm ở thứ bậc thông tin, cấu trúc tác vụ và độ tin cậy của cách trình bày. Nhiều chi tiết trông như bản công cụ nội bộ vừa được ghép thêm tính năng, chưa đạt độ chín của một tài liệu tương tác công khai.

## Phạm vi và căn cứ

- Rà mã trong `js-compute-packages/JSAtlas/src/components/examples/LibraryExamplesView.tsx` và hai component code/sandbox được màn hình sử dụng.
- Quan sát trang `#/fastgeo/examples` ở viewport mặc định 1280×720 và viewport 820×900.
- Mở chế độ so sánh để xem cách hai đoạn code và số liệu được trình bày.
- Không đánh giá tính đúng đắn toán học của ví dụ, độ an toàn sandbox, hay khả năng tương thích trên mọi trình duyệt. Không chạy bộ kiểm thử.

## Phát hiện theo mức độ

### P1 — Trang không xác lập được một hành trình đọc ưu tiên

**Bằng chứng:** ngay trước vùng làm việc, trang xếp nút quay lại, nhãn package/số ví dụ, tên bài, tag, mô tả, khối đầu vào/đầu ra mong đợi và bảy nút API liên quan. Phía dưới là bốn lựa chọn code, nút so sánh, rồi sandbox kết quả. Tất cả cùng xuất hiện trong một luồng cuộn dọc; không có bước nào được chỉ rõ là điểm bắt đầu hay kết quả cần đọc trước.

**Tác động:** người mới phải phân biệt “mã đầy đủ”, “dùng thư viện”, “JS thuần”, “vẽ trình duyệt”, và “so sánh” trước khi hiểu cấu trúc bài giải. Đây là ma trận chế độ của người xây công cụ, không phải lời dẫn cho người học. Phần mô tả dài chiếm vùng đầu trang trong khi code/kết quả — nội dung tạo giá trị trực tiếp — bị đẩy xuống dưới nếp gấp.

**Hướng sửa:** định nghĩa một đường đi mặc định gồm đề bài ngắn, kết quả trực quan nổi bật, rồi lời giải theo bước. Đưa các phiên bản code thành lựa chọn phụ có nhãn theo mục đích. Giữ API liên quan như điều hướng tham khảo, không để nó cạnh tranh thị giác với đầu vào/đầu ra.

### P1 — Chế độ so sánh dùng số dòng làm tuyên bố lợi ích thiếu căn cứ

**Bằng chứng:** component đếm số dòng của `with-lib` và `without-lib`, rồi tự kết luận “Tiết kiệm N dòng code” nếu bản JS thuần dài hơn. Hai pane được giới thiệu là đối chiếu trực tiếp, nhưng số dòng không đo được độ dễ hiểu, độ bảo trì hoặc mức công sức. Cùng một nhiệm vụ cũng có thể được xuống dòng và chú thích khác nhau.

**Tác động:** một metric tùy tiện bị trình bày như bằng chứng sản phẩm giúp giảm code. Điều này làm suy yếu niềm tin vào ví dụ, nhất là khi người đọc có thể thấy độ dài phụ thuộc cách format. So sánh hai cách triển khai là tính năng tốt; diễn giải nó thành “tiết kiệm” chỉ nhờ số dòng là kết luận quá mức.

**Hướng sửa:** bỏ nhãn “Tiết kiệm N dòng”. Nếu cần giữ line count, chỉ trình bày như thông tin mô tả trung tính. So sánh theo cùng đầu vào/đầu ra và làm rõ phần nào là logic thuật toán, phần nào là dựng hình; có thể nêu API được thay thế và giới hạn của ví dụ thay vì tuyên bố chất lượng chung.

### P1 — Hai code pane cạnh nhau không đọc được ở bề rộng hẹp

**Bằng chứng:** lưới so sánh chuyển sang hai cột từ breakpoint `md`. Ở viewport 820px, sidebar đã thu gọn nhưng hai pane vẫn cạnh nhau; ảnh quan sát cho thấy mỗi đoạn code bị bó hẹp đáng kể, dòng dài chạy khỏi khung và tiêu đề pane “JS thuần không dùng thư viện (97 dòng)” bị ngắt/xén. Đây là vùng xem code, nên khả năng đọc dòng quan trọng hơn việc giữ hai cột bằng mọi giá.

**Tác động:** người dùng phải lia mắt ngang và cuộn trong từng pane; việc đối chiếu các bước tương ứng trở nên khó hơn, còn tiêu đề/code bị tràn làm giao diện trông lỗi. Breakpoint hiện tại dựa vào viewport tổng thể mà không tính phần chiều rộng thực còn lại sau thanh điều hướng và padding.

**Hướng sửa:** xếp pane theo chiều dọc cho đến khi mỗi pane đạt bề rộng đọc tối thiểu thực tế; cho phép chọn bên cần xem hoặc dùng tab đổi qua lại. Nếu cần giữ đối chiếu song song, đồng bộ vị trí cuộn và giới hạn nội dung mỗi bên ở các phần tương ứng.

### P2 — Ví dụ bị trình bày như dữ liệu và công cụ hơn là bài học

**Bằng chứng:** trang cho thấy một đoạn mô tả đề toán dài, đầu ra mong đợi trong một khối màu xanh, rồi danh sách API dưới dạng chip. Không có cấu trúc hiển thị cho giả thiết, các bước dựng hình, lý do gọi từng API hoặc cách kiểm chứng kết quả. Mã đầy đủ 80 dòng là khối nội dung chính ngay sau các nút chế độ.

**Tác động:** người đọc thấy “đây là code để chạy” nhưng khó hiểu “vì sao lời giải đi theo cách này”. Với ví dụ giải toán, sandbox xác nhận kết quả nhưng không thay thế được diễn giải; nếu mục tiêu chỉ là showcase API thì tên gọi/định vị Examples hiện tại hứa hẹn nhiều hơn phần trang cung cấp.

**Hướng sửa:** thêm một lớp giải thích tùy chọn theo các bước: dựng dữ liệu, tính toán, kiểm chứng, kết xuất. Mỗi bước liên kết với đoạn code/API tương ứng. Giữ nguyên khả năng mở toàn bộ code cho người chỉ muốn sao chép.

### P2 — Trạng thái chọn không được truyền đạt rõ cho công nghệ hỗ trợ

**Bằng chứng:** bốn lựa chọn code và nút so sánh được dựng thành các `button` đổi kiểu dáng theo state. Markup không gắn `aria-pressed`, cũng không dùng cấu trúc tab với `role="tab"`/`aria-selected`. Accessibility tree quan sát được liệt kê các nút nhưng không báo nút nào đang chọn; khi vào chế độ so sánh, lựa chọn chỉ được nhận biết qua màu tím và nội dung đổi.

**Tác động:** người dùng trình đọc màn hình không có tín hiệu trạng thái tương đương màu nền, nên khó biết chế độ nào đang mở và điều khiển nào là toggle. Đây là thiếu phản hồi trạng thái, không phải vấn đề thẩm mỹ.

**Hướng sửa:** nếu đây là tab nội dung, triển khai `tablist`/`tab`/`tabpanel` cùng `aria-selected` và điều hướng bàn phím phù hợp. Nếu giữ nút, thêm trạng thái `aria-pressed` cho lựa chọn dạng toggle và đảm bảo tên nút diễn tả mục đích.

### P2 — Tỷ lệ nội dung trống làm mục Examples trông như tính năng chưa hoàn thành

**Bằng chứng:** dữ liệu JSAtlas có một số package với `examples: []`; màn hình thay nội dung ví dụ bằng một thẻ lớn giải thích rằng ví dụ sẽ được nạp sau và chỉ đường dẫn nội bộ đến file cấu hình.

**Tác động:** nếu người dùng khám phá nhiều package, họ gặp trang “chưa có ví dụ” thay vì minh chứng sử dụng API. Thẻ trống nói về pipeline biên tập nội bộ, không giúp người dùng quyết định nên xem phần nào tiếp theo. Một mục được quảng bá trong sidebar nhưng thường xuyên không có nội dung làm giảm độ tin cậy tổng thể.

**Hướng sửa:** đo và công khai độ phủ Examples theo package. Với package chưa có ví dụ, đưa liên kết đến API/quick start phù hợp và mô tả trung tính về phạm vi hiện có; tránh hướng người dùng cuối vào đường dẫn file trong repository.

## Điều đang hoạt động tốt

- Kết quả chạy và code được đặt cạnh nhau ở bề rộng lớn, giúp kiểm tra đầu ra mà không phải đổi trang.
- Có thể mở API liên quan trực tiếp, sao chép code, sửa code, chạy lại, đổi kiểu kết quả và tải SVG/PNG.
- Mô tả đầu vào/đầu ra giúp đặt kỳ vọng trước khi chạy ví dụ.
- Giao diện tự chuyển sidebar thành nút mở danh mục ở bề rộng 820px, giữ lại không gian nội dung.

## Thứ tự xử lý đề xuất

1. Bỏ kết luận “tiết kiệm dòng” hoặc thay bằng mô tả trung tính có phạm vi rõ.
2. Sửa breakpoint chế độ so sánh để code có đủ bề rộng đọc.
3. Thiết kế lại thứ bậc trang thành bài toán → kết quả → giải thích/code, giảm số quyết định ở vùng đầu.
4. Bổ sung trạng thái lựa chọn cho accessibility tree và hoàn thiện bàn phím.
5. Thiết kế lại empty state dựa trên độ phủ nội dung và mục tiêu của người dùng.

## Kết luận

Examples hiện giống một bảng điều khiển demo API hơn là một trang ví dụ được biên tập. Nó có nền tảng chức năng tốt, nhưng cần tái cấu trúc cách kể và cách so sánh trước khi đánh bóng chi tiết. Ưu tiên lớn nhất là giảm tải quyết định ở đầu trang, làm code dễ đọc khi hẹp và loại bỏ tuyên bố line-count thiếu cơ sở.
