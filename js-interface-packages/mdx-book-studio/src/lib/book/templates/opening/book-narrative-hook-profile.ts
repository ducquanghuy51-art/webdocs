// Hồ sơ 9 phần của "Tình huống dẫn nhập" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookNarrativeHookProfile: TemplateProfile<"book", "narrative-hook"> = {
  id: "narrative-hook",
  medium: "book",
  purposeVi: "Người đọc mang theo một câu hỏi cụ thể, trái trực giác, trước khi vào lý thuyết.",
  rules: { pageBreak: "keep-together" },
  fields: {
    question: "Câu hỏi dẫn dắt, đọc hiểu được khi chưa biết lý thuyết của bài.",
    statistic: "Một con số gây ngạc nhiên: value kèm unit, label là tên, detail là điều kiện hay nguồn.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    question: { characters: { min: 12, ideal: 90, max: 220 } },
    statistic: { characters: { min: 1, ideal: 48, max: 110 } },
  },
  overflow: { strategy: "error", noteVi: "Câu hỏi quá dài thì không còn là câu hỏi dẫn dắt: hiện thông báo, phần bối cảnh đưa vào thân bài." },
  focalPoint: { field: "question", reasonVi: "Câu hỏi là thứ người đọc mang theo suốt bài; con số chỉ làm nó đáng hỏi." },
  layout: "shell",
  samples: {
    typical: {
      anchorId: "dan-nhap-braess",
      title: "Nghịch lý Braess",
      question: "Vì sao mở thêm một con đường tắt lại có thể khiến tất cả cùng đi lâu hơn?",
      statistic: {
        value: "80",
        unit: "phút",
        label: "Thời gian đi khi có đường tắt",
        detail: "Trước đó là 65 phút, với cùng 4 000 xe.",
      },
    },
    shortest: { anchorId: "dan-nhap-mau-troi", title: "Màu trời", question: "Vì sao trời màu xanh?" },
    longest: {
      anchorId: "dan-nhap-sinh-nhat",
      eyebrow: "Tình huống dẫn nhập · Xác suất",
      title: "Bài toán ngày sinh: trùng hợp dễ hơn ta vẫn tưởng",
      subtitle: "Một lớp học bình thường đã đủ để việc hai người sinh cùng ngày trở nên khả dĩ",
      question:
        "Một năm có tới $365$ ngày, vậy vì sao chỉ cần $23$ người trong một phòng thì khả năng có hai người sinh cùng ngày cùng tháng đã vượt quá một nửa, trong khi trực giác của ta đoán phải cần gần hai trăm người?",
      statistic: {
        value: "50,7",
        unit: "%",
        label: "Xác suất có ít nhất hai người trùng ngày sinh",
        detail: "Tính cho $23$ người, bỏ qua ngày 29 tháng 2 và coi $365$ ngày sinh trong năm là đồng khả năng như nhau.",
      },
      highlights: ["$23$ người tạo ra $253$ cặp"],
      caption: "Ta so từng cặp người với nhau, không so mọi người với một ngày định sẵn.",
      footer: "Xác suất bằng $1$ trừ xác suất để $23$ ngày sinh đôi một khác nhau.",
    },
  },
  docs: {
    jsx: `import { BookNarrativeHookSection } from "mdx-books/lib";

<BookNarrativeHookSection
  anchorId="dan-nhap-braess"
  title="Nghịch lý Braess"
  question="Vì sao mở thêm một con đường tắt lại có thể khiến tất cả cùng đi lâu hơn?"
  statistic={{ value: "80", unit: "phút", label: "Thời gian đi khi có đường tắt" }}
/>`,
  },
};
