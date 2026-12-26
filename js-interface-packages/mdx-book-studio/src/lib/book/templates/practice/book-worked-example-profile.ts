// Hồ sơ 9 phần của "Ví dụ có lời giải" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookWorkedExampleProfile: TemplateProfile<"book", "worked-example"> = {
  id: "worked-example",
  medium: "book",
  purposeVi: "Người đọc tự giải được một bài cùng dạng sau khi theo dõi lời giải từng bước.",
  rules: { pageBreak: "between-items" },
  fields: {
    problem: "Đề bài đầy đủ dữ kiện và câu hỏi.",
    steps: "Lời giải theo từng bước; bước cuối nêu kết quả.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    problem: { characters: { min: 20, ideal: 140, max: 320 } },
    steps: { items: { min: 1, ideal: 4, max: 8 }, characters: { min: 0, ideal: 90, max: 240 } },
  },
  overflow: { strategy: "error", noteVi: "Quá sức chứa thì hiện thông báo; bài nhiều câu thì mỗi câu một mục." },
  focalPoint: { field: "problem", reasonVi: "Đề bài là dải duy nhất có nền nhấn; lời giải đọc theo sau." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "vi-du-bayes",
      title: "Xét nghiệm dương tính nói lên điều gì",
      subtitle: "Áp dụng định lí Bayes",
      problem:
        "Một bệnh có tỉ lệ mắc $1\\%$. Xét nghiệm cho kết quả dương tính với $99\\%$ người mắc bệnh và với $2\\%$ người không mắc. Một người xét nghiệm dương tính. Xác suất người đó mắc bệnh là bao nhiêu?",
      steps: [
        { title: "Đặt biến cố", detail: "$D$: người đó mắc bệnh; $T$: kết quả dương tính." },
        { title: "Xác suất dương tính", latex: "\\begin{aligned} P(T) &= 0{,}01 \\cdot 0{,}99 + 0{,}99 \\cdot 0{,}02 \\\\ &= 0{,}0297 \\end{aligned}" },
        { title: "Định lí Bayes", latex: "P(D \\mid T) = \\dfrac{0{,}0099}{0{,}0297} = \\dfrac{1}{3}" },
        { detail: "Vậy xác suất mắc bệnh chỉ khoảng $33{,}3\\%$, dù xét nghiệm rất nhạy.", emphasis: true },
      ],
      highlights: ["Tỉ lệ mắc thấp kéo xác suất hậu nghiệm xuống"],
    },
    shortest: {
      anchorId: "dien-tich-hinh-vuong",
      title: "Diện tích",
      problem: "Tính diện tích hình vuông cạnh $5$ cm.",
      steps: ["$S = 5^2 = 25$ (cm²)."],
    },
    longest: {
      anchorId: "nem-ngang-tu-do-cao",
      eyebrow: "Động học chất điểm",
      title: "Chuyển động ném ngang từ đỉnh một toà nhà cao tầng",
      subtitle: "Tách chuyển động thành hai thành phần độc lập theo phương ngang và phương thẳng đứng",
      problem:
        "Từ độ cao $45$ m so với mặt đất bằng phẳng, một quả bóng nhỏ được ném theo phương ngang với vận tốc đầu $20$ m/s. Lấy gia tốc rơi tự do $g = 10$ m/s² và bỏ qua sức cản của không khí. Hãy tìm thời gian bay, tầm xa theo phương ngang, độ lớn vận tốc của bóng ngay trước khi chạm đất và góc hợp bởi vận tốc đó với mặt đất.",
      steps: [
        {
          title: "Chọn hệ trục",
          detail:
            "Gốc toạ độ tại điểm ném, trục $Ox$ nằm ngang theo chiều ném, trục $Oy$ thẳng đứng hướng xuống, mốc thời gian là lúc ném. Theo phương ngang bóng chuyển động thẳng đều, theo phương thẳng đứng bóng rơi tự do.",
        },
        { title: "Phương trình chuyển động", latex: "x = 20t, \\qquad y = 5t^2" },
        { title: "Thời gian bay", detail: "Bóng chạm đất khi $y = 45$.", latex: "t = \\sqrt{\\dfrac{2 \\cdot 45}{10}} = 3\\ \\text{s}" },
        { title: "Tầm xa", latex: "L = 20 \\cdot 3 = 60\\ \\text{m}" },
        { title: "Thành phần vận tốc khi chạm đất", latex: "v_x = 20\\ \\text{m/s}, \\quad v_y = 10 \\cdot 3 = 30\\ \\text{m/s}" },
        { title: "Độ lớn vận tốc", latex: "v = \\sqrt{20^2 + 30^2} = \\sqrt{1300} \\approx 36{,}1\\ \\text{m/s}" },
        { title: "Góc với mặt đất", latex: "\\tan\\alpha = \\dfrac{30}{20} = 1{,}5 \\Rightarrow \\alpha \\approx 56{,}3^\\circ" },
        { detail: "Bóng bay $3$ s, đi xa $60$ m và chạm đất với vận tốc khoảng $36{,}1$ m/s, nghiêng $56{,}3^\\circ$.", emphasis: true },
      ],
      caption: "Thời gian bay chỉ phụ thuộc độ cao, không phụ thuộc vận tốc ném.",
      highlights: ["Hai phương độc lập với nhau"],
      footer: "Các số đã làm tròn đến một chữ số thập phân.",
    },
  },
  docs: {
    jsx: `import { BookWorkedExampleSection } from "mdx-books/lib";

<BookWorkedExampleSection
  anchorId="dien-tich-hinh-vuong"
  title="Diện tích"
  problem="Tính diện tích hình vuông cạnh $5$ cm."
  steps={["$S = 5^2 = 25$ (cm²)."]}
/>`,
  },
};
