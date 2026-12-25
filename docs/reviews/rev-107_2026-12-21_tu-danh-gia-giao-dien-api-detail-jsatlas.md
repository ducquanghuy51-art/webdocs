# Tự đánh giá giao diện API Detail của JSAtlas

- **Ngày:** 2026-12-21
- **Trạng thái:** 🔴 Chưa đạt craft gate cho API detail; có một lỗi P1 về khả năng đọc chữ ký và các lỗi P2 về thứ bậc nội dung, điều hướng và dữ liệu
- **Tiền nhiệm (Trước đó):** [rev-106 — Hậu kiểm plan-079](rev-106_2026-12-21_hau-kiem-plan-079-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [rev-108 — Hậu kiểm sửa GĐ6–GĐ7 `plan-079`](rev-108_2026-12-21_hau-kiem-sua-gd6-gd7-plan-079-jsatlas.md)

## Nhận định thẳng

Tôi đã đánh dấu phần API detail trong GĐ6 là hoàn tất dựa quá nhiều vào cấu trúc code và một lần xem route đại diện. Đó là phán đoán kém: bố cục có đủ các khối cần thiết nhưng thông tin quan trọng nhất — chữ ký — lại bị cắt theo chiều ngang ở bốn trong năm kích thước đã kiểm tra. Một trang tham chiếu API buộc người đọc kéo ngang để đọc chữ ký chưa đạt yêu cầu cơ bản, dù không làm tràn toàn trang.

Giao diện có nền tảng hợp lý: nội dung chuyển từ một cột sang hai cột theo độ rộng vùng chứa, trang không tràn ngang toàn cục, dark mode giữ được phân cấp, và cấu trúc tiêu đề/điều khiển xuất hiện trong accessibility tree. Tuy vậy, các điểm cộng này không bù được việc phần cốt lõi khó quét, metadata rỗng tạo khoảng trống, cùng các chi tiết điều hướng và nhãn chưa được rà đến nơi.

## Phạm vi và cách kiểm tra

- Xem trang API detail `fastgeo-computetripleproduct` ở **1920×1080, 1440×900, 1280×800, 1024×768, 390×844**, ở light và dark mode.
- Đo chiều rộng nội dung của khối chữ ký và kiểm tra tràn ngang tài liệu ở từng kích thước.
- Đối chiếu màn hình và accessibility tree với `ApiDetail.tsx`, cũng như mục tiêu API detail trong `plan-079`.
- Đây là đánh giá giao diện thủ công. Không đo tỷ lệ tương phản, không chạy walkthrough bàn phím hoàn chỉnh và không thử screen reader; không kết luận các phần đó đạt.

## Phát hiện

### P1 — Chữ ký API bị giấu sau cuộn ngang ở hầu hết kích thước

Khối `<pre>` chỉ dùng `overflow-x-auto`; chữ ký dài được giữ trên một dòng. Độ rộng phần tràn đo được:

| Viewport | Bố cục | Phần chữ ký tràn khỏi khung |
| --- | --- | ---: |
| 1920×1080 | Hai cột | 32 px |
| 1440×900 | Hai cột | 199 px |
| 1280×800 | Một cột | 0 px |
| 1024×768 | Một cột | 86 px |
| 390×844 | Một cột | 273 px |

Ở 1440px, phần cuối chữ ký không hiện nếu người đọc không kéo thanh cuộn; trên mobile phần lớn dòng bị ẩn. Đây là lỗi ưu tiên cao vì tên tham số và kiểu của chúng là điểm định hướng chính khi tra API. Việc `document.scrollWidth` không vượt viewport chỉ chứng minh trang không tràn toàn cục, không chứng minh nội dung quan trọng đọc được.

**Hướng sửa:** cho chữ ký xuống dòng tại khoảng trắng/cấu trúc cú pháp, giữ nguyên khả năng copy, và chỉ dùng cuộn ngang cho token không thể ngắt. Đánh giá các chữ ký dài nhất cùng lúc để tránh sửa riêng một API.

### P2 — Gợi ý tích hợp chiếm vị trí nội dung chính trước ví dụ

`contract.consumerHint` hiện nằm trong card đầu ra ngay trước section ví dụ. Ở route kiểm tra, nó là một đoạn văn nổi bật chen giữa hợp đồng dữ liệu và mã chạy. Điều này đi ngược mục tiêu trong `plan-079`: gợi ý tích hợp là nội dung phụ, còn ví dụ là bước tiếp theo để xác minh cách dùng.

**Hướng sửa:** rút gọn thành liên kết/ghi chú thứ cấp hoặc đặt sau ví dụ; giữ loại dữ liệu và các trường output ở vùng chính.

### P2 — Nhãn ví dụ còn số thứ tự `5.` sau khi các section trước bỏ đánh số

Các heading “Chữ ký”, “Tham số”, và “Kiểu trả về & dữ liệu đầu ra” không đánh số, nhưng ví dụ vẫn hiện “5. Ví dụ minh họa & Kịch bản”. Con số trông như dấu vết của cấu trúc cũ, không chỉ ra được bốn phần nào đứng trước, và làm giao diện thiếu nhất quán.

**Hướng sửa:** bỏ số thứ tự hoặc khôi phục một hệ đánh số đầy đủ có ý nghĩa xuyên suốt trang; phương án ngắn gọn là bỏ `5.`.

### P2 — Breadcrumb lặp ngữ cảnh và xuất hiện dấu phân cách kép ở top bar

Top bar đã trình bày package, nhóm lớn và nhóm API; ngay sau đó header trang API lặp lại package/nhóm/subpath. Quan sát top bar còn thấy chuỗi dấu `/ /` tại ranh giới nhóm. Trên màn hình nhỏ, breadcrumb trong header xuống nhiều dòng và đẩy phần mô tả xuống thấp.

**Hướng sửa:** chọn một nơi làm điều hướng phân cấp chính, bỏ phần lặp, chuẩn hóa separator khi thiếu cấp trung gian và rút gọn breadcrumb ở mobile bằng wrapping có chủ đích hoặc một nhãn gọn có accessible name đầy đủ.

### P2 — Thiếu metadata tham số tạo khoảng trống lớn và cảm giác trang chưa hoàn thiện

API kiểm tra có các tham số trong chữ ký nhưng `syntax.parameters` rỗng. UI nói rõ chưa có mô tả tham số có cấu trúc — đây là lời báo trung thực — nhưng thông báo chiếm một section độc lập. Ở layout hai cột, dưới thông báo là vùng trống dài trong khi cột output đã chuyển sang gợi ý và ví dụ. Người đọc phải tự phân tích chữ ký, đúng lúc chữ ký lại đang tràn ngang.

**Hướng sửa:** không tự tạo metadata không có trong catalog. Khi danh sách tham số thiếu, hiển thị trạng thái thiếu ngắn gọn sát chữ ký và tránh giữ một khối “Tham số” rỗng; ưu tiên bổ sung dữ liệu canonical trong catalog nếu nguồn đã có mô tả.

### P2 — Bảng output trên mobile buộc cuộn ngang bên trong card

Bảng output có `min-width: 420px`; vùng chứa ở viewport 390px chỉ khoảng 328px. Cách này bảo vệ bố cục toàn trang nhưng cột cuối không xuất hiện cho đến khi người đọc cuộn riêng bên trong bảng. Cuộn lồng nhau là giải pháp kỹ thuật, chưa phải trình bày tốt trên màn nhỏ.

**Hướng sửa:** dùng các hàng dạng field/value trên viewport hẹp hoặc cho bảng reflow; giữ bảng ngang ở vùng đủ rộng. Kiểm tra focus/scroll affordance nếu vẫn cần vùng cuộn.

## Ma trận và giới hạn bằng chứng

- Không có tràn ngang toàn tài liệu ở năm viewport đã kiểm tra.
- Container query cho hai cột chỉ kích hoạt tại 1440px và 1920px trong mẫu này; 1280px, 1024px và 390px xếp một cột.
- Light/dark mode được quan sát ở các kích thước trên; chưa đo contrast tự động hoặc bằng tay.
- Accessibility tree có heading cấp 1/2, bảng output, nút copy và runner. Đây không thay thế kiểm tra bàn phím và screen reader.
- Kết quả này là cho route `computeTripleProduct`; không đại diện hết các loại output hoặc các API có nhiều tham số. Cần thử thêm API có signature rất dài, output có nhiều trường và API thiếu `outputContract` trước khi đóng GĐ7.

## Ưu tiên khắc phục

1. **P1:** làm chữ ký đọc được tại mọi viewport, rồi thử lại các signature dài trong catalog.
2. **P2:** sửa thứ bậc consumer hint/ví dụ, bỏ số `5.` lỗi thời, và gọn hóa breadcrumb.
3. **P2:** giảm khoảng trống khi thiếu parameter metadata; thiết kế lại bảng output cho mobile.
4. Chạy lại viewport × theme matrix và keyboard flow; ghi lại kết quả cùng route/API mẫu trước khi tuyên bố GĐ7 đạt.

**Đánh giá:** GĐ6 có cấu trúc thông tin đúng hướng nhưng chưa đạt độ hoàn thiện đã tuyên bố. Sai sót lớn nhất là đã nghiệm thu bằng sự hiện diện của các section thay vì kiểm tra khả năng đọc nội dung cốt lõi ở nhiều bề rộng. Chưa có cơ sở để gọi đây là giao diện API hoàn thiện.
