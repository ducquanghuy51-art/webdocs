// Hồ sơ 9 phần của "Dòng thời gian tiến hóa" ở sách. Không chứa JSX để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookTimelineEvolutionProfile: TemplateProfile<"book", "timeline-evolution"> = {
  id: "timeline-evolution",
  medium: "book",
  rules: { pageBreak: "keep-together" },
  purposeVi: "Người đọc xếp được các mốc theo thứ tự và thấy mốc sau nối tiếp mốc trước.",
  fields: {
    milestones: "Mỗi mốc là một chuỗi, hoặc { time, title, detail, badge, emphasis }; viết theo thứ tự thời gian.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 50 } },
    subtitle: { characters: { min: 0, ideal: 56, max: 100 } },
    milestones: { items: { min: 2, ideal: 4, max: 8 }, characters: { min: 4, ideal: 70, max: 110 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 8 mốc thì chia theo giai đoạn thành nhiều mục." },
  focalPoint: { field: "milestones", reasonVi: "Đường ray dọc dẫn mắt đi theo thứ tự thời gian." },
  layout: "shell",
  samples: {
    typical: {
      anchorId: "moc-khoa-hoc-tinh-toan",
      title: "Bốn cột mốc của khoa học tính toán",
      subtitle: "Từ câu hỏi máy tính được gì đến máy tính lượng tử",
      milestones: [
        { time: "1936", title: "Máy Turing", detail: "Turing mô tả mô hình tính toán và chứng minh bài toán dừng không giải được." },
        { time: "1948", title: "Lý thuyết thông tin", detail: "Shannon đo lượng tin bằng bit và chỉ ra giới hạn của kênh truyền." },
        { time: "1971", title: "Tính NP-đầy đủ", detail: "Cook chứng minh bài toán SAT là NP-đầy đủ; Levin công bố độc lập năm 1973." },
        { time: "1994", title: "Thuật toán Shor", detail: "Máy tính lượng tử lí tưởng phân tích được số nguyên trong thời gian đa thức." },
      ],
    },
    shortest: { anchorId: "hai-moc", title: "Hai mốc", milestones: ["1936 · Turing", "1948 · Shannon"] },
    longest: {
      anchorId: "moc-mo-hinh-nguyen-tu",
      eyebrow: "Lịch sử hoá học và vật lí",
      title: "Tám bước đi tới mô hình nguyên tử hiện đại",
      subtitle: "Mỗi mô hình ra đời để giải thích một kết quả thực nghiệm mà mô hình trước không giải thích được",
      milestones: [
        { time: "1803", title: "Dalton", detail: "Đề xuất vật chất gồm các nguyên tử; mỗi nguyên tố có một loại nguyên tử riêng." },
        { time: "1897", title: "Thomson phát hiện electron", detail: "Tia âm cực gồm các hạt mang điện âm nhẹ hơn nguyên tử hydrogen rất nhiều lần." },
        { time: "1911", title: "Rutherford tìm ra hạt nhân", detail: "Thí nghiệm bắn hạt alpha qua lá vàng cho thấy điện tích dương tập trung ở một vùng rất nhỏ." },
        { time: "1913", title: "Bohr", detail: "Electron chỉ ở những mức năng lượng xác định; mô hình giải thích được quang phổ hydrogen." },
        { time: "1924", title: "De Broglie", detail: "Nêu giả thuyết hạt vật chất cũng có tính sóng, với bước sóng $\\lambda = h / p$." },
        { time: "1926", title: "Schrödinger", detail: "Lập phương trình sóng; trạng thái của electron được mô tả bằng hàm sóng và orbital." },
        { time: "1927", title: "Davisson và Germer", detail: "Quan sát được nhiễu xạ của chùm electron trên tinh thể, xác nhận tính sóng." },
        { time: "1932", title: "Chadwick phát hiện neutron", detail: "Hạt nhân gồm proton và neutron; nhờ đó hiểu được vì sao có các đồng vị." },
      ],
      caption: "Các năm là năm công bố kết quả chính.",
      highlights: ["Thực nghiệm dẫn đường cho mô hình", "Mô hình cũ vẫn dùng được trong phạm vi của nó"],
      footer: "Thứ tự từ trên xuống là thứ tự thời gian.",
    },
  },
  docs: {
    jsx: `import { BookTimelineEvolutionSection } from "mdx-books/lib";

<BookTimelineEvolutionSection
  anchorId="moc-khoa-hoc-tinh-toan"
  title="Cột mốc của khoa học tính toán"
  milestones={[{ time: "1936", title: "Máy Turing" }, { time: "1948", title: "Lý thuyết thông tin" }]}
/>`,
  },
};
