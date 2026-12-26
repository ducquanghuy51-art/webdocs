// Hồ sơ 9 phần của "Tiêu điểm trực quan" ở sách. Hình là nội dung (`children`) do người viết đặt vào; mẫu dùng hình hình học.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";
import { createElement } from "react";

import { BookGeometryCanvas } from "../../../domains/math/BookGeometryCanvas.tsx";

export const bookVisualSpotlightProfile: TemplateProfile<"book", "visual-spotlight"> = {
  id: "visual-spotlight",
  medium: "book",
  rules: { pageBreak: "keep-together" },
  purposeVi: "Người đọc nhìn một hình và nói được điều hình đó cho thấy.",
  fields: {
    figureCaption: "Chú thích dưới hình: điều người đọc cần nhận ra. Hình đặt làm nội dung của mục (children).",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 50 } },
    subtitle: { characters: { min: 0, ideal: 56, max: 92 } },
    figureCaption: { characters: { min: 10, ideal: 140, max: 260 } },
  },
  overflow: { strategy: "error", noteVi: "Chú thích dài hơn thì chuyển phần diễn giải ra thân bài. Hình co theo cột." },
  focalPoint: { field: "figureCaption", reasonVi: "Hình và chú thích của nó là một khối duy nhất ở giữa mục." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "hinh-chieu-vuong-goc",
      title: "Hình chiếu vuông góc của một vectơ",
      subtitle: "Điểm gần $U$ nhất trên một đường thẳng",
      figureCaption:
        "$\\overrightarrow{OH}$ là hình chiếu của $\\overrightarrow{OU}$ lên đường thẳng $OV$. Đoạn sai số $HU$ vuông góc với $OV$ nên ngắn hơn mọi đoạn nối $U$ với một điểm khác của đường thẳng.",
      children: createElement(BookGeometryCanvas, {
        width: 320,
        height: 230,
        points: [
          { id: "O", x: 0, y: 0 },
          { id: "H", x: 4, y: 0 },
          { id: "V", x: 6, y: 0 },
          { id: "U", x: 4, y: 3 },
        ],
        segments: [
          { from: "O", to: "V" },
          { from: "O", to: "U" },
          { from: "H", to: "U", dashed: true },
        ],
        angles: [{ from: "O", at: "H", to: "U" }],
      }),
    },
    shortest: {
      anchorId: "tam-giac-vuong",
      title: "Góc vuông",
      figureCaption: "Vuông tại $A$.",
      children: createElement(BookGeometryCanvas, {
        width: 280,
        height: 200,
        points: [
          { id: "A", x: 0, y: 0 },
          { id: "B", x: 4, y: 0 },
          { id: "C", x: 0, y: 3 },
        ],
        polygons: [{ points: ["A", "B", "C"] }],
        angles: [{ from: "B", at: "A", to: "C" }],
      }),
    },
    longest: {
      anchorId: "goc-noi-tiep-chan-nua-duong-tron",
      eyebrow: "Hình học phẳng · Đường tròn",
      title: "Góc nội tiếp chắn nửa đường tròn là góc vuông",
      subtitle: "Định lý Thales về tam giác nội tiếp có một cạnh là đường kính của đường tròn",
      figureCaption:
        "Điểm $C$ nằm trên đường tròn đường kính $AB$, khác $A$ và $B$. Ba đoạn $OA$, $OB$, $OC$ cùng bằng bán kính, nên hai tam giác $OAC$ và $OBC$ cân tại $O$. Cộng các góc của tam giác $ABC$ lại, góc tại $C$ đúng bằng một nửa của $180^\\circ$, tức là góc vuông, dù $C$ ở vị trí nào trên đường tròn.",
      caption: "Chiều đảo cũng đúng: tam giác vuông tại $C$ có $C$ nằm trên đường tròn đường kính $AB$.",
      highlights: ["$\\widehat{ACB} = 90^\\circ$", "$OC = \\dfrac{AB}{2}$"],
      footer: "Trong hình: $O$ là trung điểm của $AB$.",
      children: createElement(BookGeometryCanvas, {
        width: 320,
        height: 300,
        points: [
          { id: "A", x: -5, y: 0 },
          { id: "O", x: 0, y: 0 },
          { id: "B", x: 5, y: 0 },
          { id: "C", x: 3, y: 4 },
        ],
        circles: [{ cx: 0, cy: 0, r: 5 }],
        segments: [
          { from: "A", to: "B" },
          { from: "A", to: "C" },
          { from: "C", to: "B" },
          { from: "O", to: "C", dashed: true },
        ],
        angles: [{ from: "A", at: "C", to: "B" }],
      }),
    },
  },
  docs: {
    jsx: `import { BookGeometryCanvas, BookVisualSpotlightSection } from "mdx-books/lib";

<BookVisualSpotlightSection
  anchorId="tam-giac-vuong"
  title="Góc vuông"
  figureCaption="Tam giác $ABC$ vuông tại $A$."
>
  <BookGeometryCanvas
    width={280}
    height={200}
    points={[{ id: "A", x: 0, y: 0 }, { id: "B", x: 4, y: 0 }, { id: "C", x: 0, y: 3 }]}
    polygons={[{ points: ["A", "B", "C"] }]}
    angles={[{ from: "B", at: "A", to: "C" }]}
  />
</BookVisualSpotlightSection>`,
  },
};
