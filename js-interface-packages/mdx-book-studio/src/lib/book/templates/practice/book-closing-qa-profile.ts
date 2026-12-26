// Hồ sơ 9 phần của "Kết thúc và hỏi đáp" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookClosingQaProfile: TemplateProfile<"book", "closing-qa"> = {
  id: "closing-qa",
  medium: "book",
  purposeVi: "Người đọc mang theo được vài câu hỏi để tự đào sâu sau bài học.",
  rules: { pageBreak: "between-items" },
  fields: {
    questions: "Câu hỏi thảo luận; mỗi câu có thể kèm mã `badge` và gợi ý `hint`.",
    lead: "Lời dẫn trước các câu hỏi.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    questions: { items: { min: 1, ideal: 3, max: 6 }, characters: { min: 10, ideal: 90, max: 200 } },
    lead: { characters: { min: 0, ideal: 100, max: 200 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 6 câu thì hiện thông báo; giữ lại câu mở nhất." },
  focalPoint: { field: "questions", reasonVi: "Câu hỏi là phần người đọc dừng lại suy nghĩ; lời dẫn chỉ mở đường." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "hoi-dap-toi-uu-loi",
      title: "Câu hỏi để nghĩ tiếp",
      lead: "Với hàm lồi, mọi cực tiểu địa phương đều là cực tiểu toàn cục. Điều gì xảy ra khi bỏ tính lồi?",
      questions: [
        { question: "Hàm tựa lồi có giữ được tính chất cực tiểu địa phương là cực tiểu toàn cục không?", hint: "Xét một hàm có đoạn nằm ngang." },
        "Nên chọn ngưỡng dừng theo sai số của số liệu hay theo độ chính xác của máy tính?",
        "Bài toán nào trong lĩnh vực của bạn có thể đưa về tối ưu lồi?",
      ],
    },
    shortest: { anchorId: "hoi-dap-so-nguyen-to", title: "Hỏi đáp", questions: ["Số $1$ có là số nguyên tố?"] },
    longest: {
      anchorId: "hoi-dap-thong-ke",
      eyebrow: "Thảo luận cuối chương",
      title: "Câu hỏi mở về việc đọc và dùng số liệu thống kê",
      subtitle: "Không có đáp án duy nhất: hãy lập luận bằng ví dụ và nêu rõ giả định bạn đang dùng",
      lead: "Một con số trung bình có thể đúng mà vẫn gây hiểu lầm. Trước khi trả lời, hãy tự hỏi số liệu được thu thập thế nào, từ ai, và đại lượng nào đã bị bỏ qua khi người ta tóm tắt chúng.",
      questions: [
        {
          badge: "A",
          question: "Khi nào trung vị mô tả thu nhập điển hình của một địa phương tốt hơn số trung bình cộng, và trong tình huống nào thì việc chỉ công bố trung vị lại che mất thông tin quan trọng?",
          hint: "Thử thêm một người thu nhập rất cao vào mẫu.",
        },
        { badge: "B", question: "Hai tập số liệu có cùng số trung bình và độ lệch chuẩn có nhất thiết giống nhau về hình dạng không?", hint: "Tìm đọc bộ bốn Anscombe." },
        { badge: "C", question: "Vì sao tương quan mạnh giữa hai đại lượng chưa đủ để kết luận cái này gây ra cái kia?" },
        { badge: "D", question: "Mẫu khảo sát tự nguyện trên mạng có thể lệch theo những hướng nào?" },
        { badge: "E", question: "Nếu chỉ được vẽ một biểu đồ cho bộ số liệu của mình, bạn chọn loại nào và vì sao?" },
        { badge: "F", question: "Cỡ mẫu lớn có sửa được một cách lấy mẫu sai hay không?" },
      ],
      caption: "Ghi câu trả lời trước khi thảo luận nhóm để thấy lập luận của mình thay đổi ra sao.",
      highlights: ["Nêu giả định trước khi kết luận"],
      footer: "Đọc thêm: F. J. Anscombe (1973), Graphs in Statistical Analysis.",
    },
  },
  docs: {
    jsx: `import { BookClosingQaSection } from "mdx-books/lib";

<BookClosingQaSection
  anchorId="hoi-dap-so-nguyen-to"
  title="Hỏi đáp"
  questions={["Số $1$ có là số nguyên tố?"]}
/>`,
  },
};
