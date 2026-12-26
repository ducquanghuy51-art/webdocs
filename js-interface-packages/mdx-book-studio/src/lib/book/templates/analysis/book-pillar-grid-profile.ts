// Hồ sơ 9 phần của "Lưới trụ cột" ở sách. Không chứa JSX để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookPillarGridProfile: TemplateProfile<"book", "pillar-grid"> = {
  id: "pillar-grid",
  medium: "book",
  rules: { pageBreak: "keep-together" },
  purposeVi: "Người đọc kể được các bộ phận ngang hàng cùng làm nên một ý.",
  fields: {
    pillars: "Mỗi trụ cột là một chuỗi, hoặc { title, detail, badge, metric }; metric là số liệu in đậm ở chân ô.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 50 } },
    subtitle: { characters: { min: 0, ideal: 56, max: 92 } },
    pillars: { items: { min: 2, ideal: 3, max: 6 }, characters: { min: 2, ideal: 70, max: 110 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 6 trụ cột thì gộp nhóm hoặc tách thành hai mục. Cột hẹp thì lưới còn hai rồi một cột." },
  focalPoint: { field: "pillars", reasonVi: "Các trụ cột ngang hàng; mỗi trụ cột chỉ có một nét nhấn ở đầu." },
  layout: "grid",
  samples: {
    typical: {
      anchorId: "ba-dieu-kien-vong-lap",
      title: "Chứng minh một vòng lặp đúng",
      subtitle: "Ba điều cần kiểm với bất biến $P$ và điều kiện lặp $B$",
      pillars: [
        { title: "Khởi tạo", detail: "$P$ đúng ngay trước lần lặp đầu tiên." },
        { title: "Bảo toàn", detail: "Nếu $P$ và $B$ đúng trước thân vòng lặp thì $P$ vẫn đúng sau đó." },
        { title: "Kết luận", detail: "Khi $B$ sai, từ $P$ và phủ định của $B$ suy ra kết quả cần tìm." },
      ],
      footer: "Ba điều này cho tính đúng đắn bộ phận; muốn đúng đắn toàn phần còn phải chứng minh vòng lặp dừng.",
    },
    shortest: { anchorId: "hai-loai-so", title: "Số nguyên", pillars: ["Số chẵn", "Số lẻ"] },
    longest: {
      anchorId: "sau-nhom-chat-dinh-duong",
      eyebrow: "Dinh dưỡng · Phân loại",
      title: "Sáu nhóm chất dinh dưỡng trong khẩu phần hằng ngày",
      subtitle: "Ba nhóm cung cấp năng lượng, ba nhóm còn lại cần cho cấu tạo và điều hoà cơ thể",
      pillars: [
        { title: "Chất bột đường", detail: "Nguồn năng lượng chính cho não và cơ; có nhiều trong gạo, ngô, khoai và các loại bánh.", metric: "4 kcal/g" },
        { title: "Chất đạm", detail: "Cung cấp amino acid để xây dựng cơ, enzyme và kháng thể; có nhiều trong thịt, cá, trứng, đậu.", metric: "4 kcal/g" },
        { title: "Chất béo", detail: "Dự trữ năng lượng, cấu tạo màng tế bào và giúp hấp thu các vitamin A, D, E, K.", metric: "9 kcal/g" },
        { title: "Vitamin", detail: "Cần một lượng nhỏ để điều hoà chuyển hoá; thiếu vitamin C lâu ngày gây bệnh scorbut.", metric: "0 kcal/g" },
        { title: "Chất khoáng", detail: "Calcium tham gia cấu tạo xương và răng; sắt là thành phần của hemoglobin trong hồng cầu.", metric: "0 kcal/g" },
        { title: "Nước", detail: "Là môi trường của các phản ứng trong tế bào, vận chuyển các chất và giúp điều hoà thân nhiệt.", metric: "0 kcal/g" },
      ],
      caption: "Giá trị năng lượng là hệ số Atwater làm tròn, dùng để ghi nhãn thực phẩm.",
      highlights: ["Ăn đa dạng thực phẩm", "Uống đủ nước"],
      footer: "Nhu cầu cụ thể phụ thuộc tuổi, giới tính và mức vận động.",
    },
  },
  docs: {
    jsx: `import { BookPillarGridSection } from "mdx-books/lib";

<BookPillarGridSection
  anchorId="ba-dieu-kien-vong-lap"
  title="Chứng minh một vòng lặp đúng"
  pillars={[{ title: "Khởi tạo", detail: "$P$ đúng trước lần lặp đầu." }, "Bảo toàn", "Kết luận"]}
/>`,
  },
};
