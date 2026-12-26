// Hồ sơ 9 phần của "Biểu đồ và số liệu" ở sách. Biểu đồ là nội dung (`children`) do người viết đặt vào.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";
import { createElement } from "react";

import { BookBarChart } from "../../../domains/charts/BookBarChart.tsx";

export const bookDataStoryChartProfile: TemplateProfile<"book", "data-story-chart"> = {
  id: "data-story-chart",
  medium: "book",
  rules: { pageBreak: "keep-together" },
  purposeVi: "Người đọc rút ra được một nhận định từ số liệu và kiểm được nó trên biểu đồ.",
  fields: {
    insight: "Nhận định rút ra từ số liệu, nêu kèm con số đọc được trên biểu đồ. Biểu đồ đặt làm nội dung của mục (children).",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 50 } },
    subtitle: { characters: { min: 0, ideal: 56, max: 100 } },
    insight: { characters: { min: 20, ideal: 140, max: 240 } },
  },
  overflow: { strategy: "error", noteVi: "Mỗi mục chỉ một nhận định; phần bàn thêm viết ở thân bài. Biểu đồ co theo cột." },
  focalPoint: { field: "insight", reasonVi: "Nhận định là phần duy nhất có nền nhấn; biểu đồ là bằng chứng đặt ngay trên nó." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "quang-duong-phanh",
      title: "Chạy nhanh gấp đôi, phanh dài gấp bốn",
      subtitle: "Quãng đường phanh theo vận tốc ban đầu",
      insight:
        "Khi vận tốc tăng từ 30 lên 60 km/h, quãng đường phanh tăng từ khoảng 5 m lên 19,8 m, tức gấp khoảng **bốn** lần, vì $s = v^2 / (2a)$ tỉ lệ với bình phương vận tốc.",
      caption: "Giả thiết gia tốc hãm không đổi $a = 7\\ \\mathrm{m/s^2}$; chưa kể quãng đường đi trong thời gian phản ứng.",
      children: createElement(BookBarChart, {
        width: 300,
        height: 250,
        xLabel: "Vận tốc (km/h)",
        yLabel: "Quãng đường (m)",
        bars: [
          { label: "30", value: 5 },
          { label: "60", value: 19.8 },
          { label: "90", value: 44.6 },
          { label: "120", value: 79.4 },
        ],
      }),
    },
    shortest: {
      anchorId: "so-ban-thich",
      title: "Sở thích",
      insight: "Bóng đá gấp đôi cờ vua.",
      children: createElement(BookBarChart, {
        width: 280,
        height: 200,
        bars: [
          { label: "Bóng đá", value: 20 },
          { label: "Cờ vua", value: 10 },
        ],
      }),
    },
    longest: {
      anchorId: "tong-hai-xuc-xac",
      eyebrow: "Xác suất · Không gian mẫu",
      title: "Tổng số chấm khi gieo hai con xúc xắc cân đối",
      subtitle: "Đếm số kết quả đồng khả năng ứng với từng giá trị của tổng, từ nhỏ nhất là 2 đến lớn nhất là 12",
      insight:
        "Tổng 7 xuất hiện nhiều nhất: có 6 trong 36 kết quả đồng khả năng, xác suất $\\frac{1}{6} \\approx 16{,}7\\%$. Tổng 2 và tổng 12 chỉ có một kết quả, xác suất khoảng $2{,}8\\%$. Phân bố đối xứng quanh 7, vì đổi mỗi mặt $k$ thành $7 - k$ sẽ biến tổng $S$ thành $14 - S$.",
      caption: "Hai con xúc xắc được phân biệt, nên kết quả $(1; 6)$ và $(6; 1)$ là hai kết quả khác nhau.",
      highlights: ["36 kết quả đồng khả năng", "Các tổng không đồng khả năng"],
      footer: "Số liệu là số đếm lí thuyết, không phải kết quả gieo thử.",
      children: createElement(BookBarChart, {
        width: 300,
        height: 250,
        xLabel: "Tổng số chấm",
        yLabel: "Số kết quả",
        bars: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map((value, index) => ({ label: String(index + 2), value })),
      }),
    },
  },
  docs: {
    jsx: `import { BookBarChart, BookDataStoryChartSection } from "mdx-books/lib";

<BookDataStoryChartSection
  anchorId="so-ban-thich"
  title="Môn được yêu thích"
  insight="Số bạn thích bóng đá gấp đôi số bạn thích cờ vua."
>
  <BookBarChart width={300} height={220} bars={[{ label: "Bóng đá", value: 20 }, { label: "Cờ vua", value: 10 }]} />
</BookDataStoryChartSection>`,
  },
};
