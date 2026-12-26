// Hồ sơ 9 phần của "Kiến trúc hệ thống" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookSystemArchitectureProfile: TemplateProfile<"book", "system-architecture"> = {
  id: "system-architecture",
  medium: "book",
  purposeVi: "Người đọc kể được hệ thống gồm những tầng nào, theo thứ tự nào và mỗi tầng làm gì.",
  rules: { pageBreak: "between-items" },
  fields: { layers: "Các tầng từ trên xuống; mỗi tầng có tên, việc làm (`detail`) và một số đo hay đầu ra (`metric`) nếu cần." },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    layers: { items: { min: 2, ideal: 4, max: 7 }, characters: { min: 3, ideal: 60, max: 120 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 7 tầng thì hiện thông báo; gộp tầng hoặc tách thành hai sơ đồ." },
  focalPoint: { field: "layers", reasonVi: "Chồng tầng là hình chính; tầng được nhấn (nếu có) là chỗ duy nhất có nền nhấn." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "cac-tang-trinh-bien-dich",
      title: "Các tầng của một trình biên dịch",
      subtitle: "Từ mã nguồn đến mã máy",
      layers: [
        { title: "Phân tích từ vựng và cú pháp", detail: "Tách mã thành từ tố rồi dựng cây cú pháp.", metric: "Đầu ra: cây cú pháp trừu tượng" },
        { title: "Phân tích ngữ nghĩa", detail: "Kiểm tra kiểu, phạm vi tên và sinh mã trung gian.", metric: "Đầu ra: mã trung gian" },
        { title: "Tối ưu", detail: "Bỏ mã chết, đưa phép tính không đổi ra ngoài vòng lặp.", metric: "Đầu ra: mã trung gian gọn hơn", emphasis: true },
        { title: "Sinh mã máy", detail: "Chọn lệnh, cấp phát thanh ghi và sắp thứ tự lệnh.", metric: "Đầu ra: mã máy" },
      ],
    },
    shortest: { anchorId: "hai-tang-ung-dung", title: "Hai tầng", layers: ["Giao diện", "Dữ liệu"] },
    longest: {
      anchorId: "mo-hinh-osi",
      eyebrow: "Mạng máy tính",
      title: "Mô hình tham chiếu OSI gồm bảy tầng truyền thông",
      subtitle: "Đọc từ tầng gần người dùng nhất xuống tầng làm việc trực tiếp với tín hiệu vật lí",
      layers: [
        { badge: "7", title: "Ứng dụng", detail: "Cung cấp giao thức mà chương trình của người dùng gọi trực tiếp, ví dụ HTTP, SMTP, DNS." },
        { badge: "6", title: "Trình diễn", detail: "Chuyển đổi cách biểu diễn dữ liệu giữa hai đầu: bảng mã ký tự, nén và mã hoá." },
        { badge: "5", title: "Phiên", detail: "Mở, duy trì và đóng phiên làm việc; đặt điểm đồng bộ để nối lại khi bị gián đoạn." },
        {
          badge: "4",
          title: "Giao vận",
          detail: "Truyền dữ liệu giữa hai tiến trình ở hai máy; TCP bảo đảm đủ và đúng thứ tự, UDP thì không bảo đảm.",
          metric: "Đơn vị dữ liệu: đoạn (TCP) hoặc gói tin (UDP)",
          emphasis: true,
        },
        { badge: "3", title: "Mạng", detail: "Đánh địa chỉ lô-gic và định tuyến gói tin qua nhiều mạng.", metric: "Đơn vị dữ liệu: gói" },
        { badge: "2", title: "Liên kết dữ liệu", detail: "Đóng khung, phát hiện lỗi và điều khiển truy nhập trên một đường truyền.", metric: "Đơn vị dữ liệu: khung" },
        { badge: "1", title: "Vật lí", detail: "Truyền dòng bit dưới dạng tín hiệu điện, ánh sáng hoặc sóng vô tuyến.", metric: "Đơn vị dữ liệu: bit" },
      ],
      caption: "Internet thực tế dùng mô hình TCP/IP, gộp ba tầng trên cùng thành một tầng ứng dụng.",
      highlights: ["Mỗi tầng chỉ dùng dịch vụ của tầng ngay dưới"],
      footer: "Theo tiêu chuẩn ISO/IEC 7498-1.",
    },
  },
  docs: {
    jsx: `import { BookSystemArchitectureSection } from "mdx-books/lib";

<BookSystemArchitectureSection
  anchorId="hai-tang-ung-dung"
  title="Hai tầng"
  layers={["Giao diện", "Dữ liệu"]}
/>`,
  },
};
