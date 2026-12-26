// Hồ sơ 9 phần của "Quy trình và khung phương pháp" ở sách. Không chứa JSX để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookProcessFrameworkProfile: TemplateProfile<"book", "process-framework"> = {
  id: "process-framework",
  medium: "book",
  rules: { pageBreak: "keep-together" },
  purposeVi: "Người đọc làm lại được các giai đoạn của một phương pháp theo đúng thứ tự.",
  fields: {
    stages: "Mỗi giai đoạn là một chuỗi, hoặc { title, detail, badge, emphasis }; viết theo thứ tự thực hiện.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 50 } },
    subtitle: { characters: { min: 0, ideal: 56, max: 100 } },
    stages: { items: { min: 2, ideal: 4, max: 6 }, characters: { min: 3, ideal: 70, max: 120 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 6 giai đoạn thì gộp bước hoặc tách quy trình con." },
  focalPoint: { field: "stages", reasonVi: "Các giai đoạn nối nhau bằng mũi tên, đọc từ trên xuống." },
  layout: "shell",
  samples: {
    typical: {
      anchorId: "bon-buoc-polya",
      title: "Bốn bước giải một bài toán",
      subtitle: "Khung của G. Pólya trong sách “Giải bài toán như thế nào?”",
      stages: [
        { title: "Hiểu bài toán", detail: "Xác định cái chưa biết, dữ kiện và điều kiện." },
        { title: "Lập kế hoạch", detail: "Tìm liên hệ giữa dữ kiện và cái chưa biết, nhớ lại bài tương tự." },
        { title: "Thực hiện kế hoạch", detail: "Làm từng bước và kiểm rằng mỗi bước đúng." },
        { title: "Nhìn lại", detail: "Kiểm kết quả và tìm cách giải khác." },
      ],
    },
    shortest: { anchorId: "hai-giai-doan", title: "Quy nạp", stages: ["Cơ sở", "Bước quy nạp"] },
    longest: {
      anchorId: "quy-trinh-thi-nghiem",
      eyebrow: "Phương pháp thực nghiệm",
      title: "Sáu giai đoạn của một thí nghiệm có đối chứng",
      subtitle: "Ví dụ: khảo sát ảnh hưởng của ánh sáng đến chiều cao cây đậu non trồng trong cùng một loại đất",
      stages: [
        { title: "Đặt câu hỏi", detail: "Cường độ ánh sáng có làm thay đổi chiều cao cây đậu sau mười ngày hay không? Nêu rõ đại lượng cần đo." },
        { title: "Nêu giả thuyết", detail: "Cây thiếu sáng vươn dài hơn cây đủ sáng. Giả thuyết phải có thể bị số liệu thu được bác bỏ." },
        { title: "Thiết kế đối chứng", detail: "Chỉ thay đổi ánh sáng; giữ nguyên giống hạt, lượng nước, loại đất, nhiệt độ và kích thước chậu." },
        { title: "Tiến hành và ghi số liệu", detail: "Trồng nhiều cây ở mỗi nhóm, đo cùng một giờ mỗi ngày và ghi cả những cây không nảy mầm." },
        { title: "Phân tích số liệu", detail: "So sánh trung bình và độ phân tán của hai nhóm, vẽ biểu đồ trước khi rút ra bất kì kết luận nào." },
        { title: "Kết luận và lặp lại", detail: "Đối chiếu với giả thuyết, nêu nguồn sai số và để nhóm khác lặp lại thí nghiệm theo cùng quy trình." },
      ],
      caption: "Nhóm đối chứng và nhóm thử nghiệm chỉ khác nhau ở một yếu tố.",
      highlights: ["Một lần chỉ đổi một yếu tố", "Số mẫu đủ lớn"],
      footer: "Số liệu trái với giả thuyết cũng là kết quả và phải được ghi lại.",
    },
  },
  docs: {
    jsx: `import { BookProcessFrameworkSection } from "mdx-books/lib";

<BookProcessFrameworkSection
  anchorId="bon-buoc-polya"
  title="Bốn bước giải một bài toán"
  stages={["Hiểu bài toán", "Lập kế hoạch", "Thực hiện kế hoạch", "Nhìn lại"]}
/>`,
  },
};
