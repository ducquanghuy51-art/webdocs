import {createElement} from 'react';
import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';
import {ProjectionFigure} from './ProjectionFigure';

export const visualSpotlightProfile: TemplateProfile<'video', 'visual-spotlight'> = {
  id: 'visual-spotlight',
  medium: 'video',
  purposeVi: "Người học chỉ ra được trên hình từng thành phần mà chú thích gọi tên.",
  rules: {enterFrames: 128, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    "annotations": "Chú thích {badge, title, detail}; mỗi chú thích hiện lần lượt cạnh hình. Hình đặt làm nội dung của thẻ (children).",
    "figureCaption": "Một câu nói hình đang cho thấy điều gì."
  },
  capacity: {
    "title": {
      "characters": {
        "min": 4,
        "ideal": 28,
        "max": 44
      }
    },
    "subtitle": {
      "characters": {
        "min": 8,
        "ideal": 36,
        "max": 48
      }
    },
    "annotations": {
      "items": {
        "min": 1,
        "ideal": 3,
        "max": 4
      },
      "characters": {
        "min": 1,
        "ideal": 40,
        "max": 46
      }
    },
    "figureCaption": {
      "characters": {
        "min": 6,
        "ideal": 50,
        "max": 80
      }
    }
  },
  overflow: {
    strategy: 'error',
    noteVi: "Trong sức chứa, cảnh tự thu cho vừa khung. Vượt sức chứa thì báo lỗi; hãy tách sang cảnh sau.",
  },
  focalPoint: {field: 'annotations', reasonVi: "Hình chỉ có nghĩa khi từng phần của nó được gọi tên lần lượt."},
  layout: 'focus',
  samples: {
    typical: {
      "eyebrow": "Toán 12 · Vectơ",
      "title": "Hình chiếu vuông góc",
      "figureCaption": "Trong các điểm trên đường thẳng, chân đường vuông góc gần đầu vectơ $u$ nhất.",
      "annotations": [
        {
          "badge": "A",
          "title": "Phần song song",
          "detail": "Hình chiếu của $u$ nằm trên đường thẳng chứa $v$."
        },
        {
          "badge": "B",
          "title": "Phần vuông góc",
          "detail": "$e = u - \\mathrm{proj}_v u$ thỏa $e \\cdot v = 0$."
        },
        {
          "badge": "C",
          "title": "Công thức",
          "detail": "$\\mathrm{proj}_v u = \\dfrac{u \\cdot v}{v \\cdot v}\\, v$"
        }
      ],
      children: createElement(ProjectionFigure),
    },
    shortest: {
      "title": "Chiếu",
      "annotations": [
        {
          "badge": "1",
          "title": "$e \\perp v$"
        }
      ],
      "figureCaption": "Góc vuông",
      children: createElement(ProjectionFigure),
    },
    longest: {
      "eyebrow": "Đại số tuyến tính · Xấp xỉ tốt nhất",
      "title": "Sai số nhỏ nhất khi phần dư vuông góc",
      "subtitle": "Cùng một ý dùng cho bình phương tối thiểu",
      "figureCaption": "Với mọi điểm khác trên đường thẳng, đoạn nối tới đầu vectơ $u$ đều dài hơn đoạn $e$.",
      "annotations": [
        {
          "badge": "1",
          "title": "Vectơ cần xấp xỉ",
          "detail": "$u = (4; 3)$ không nằm trên đường thẳng sinh bởi $v = (1; 0)$."
        },
        {
          "badge": "2",
          "title": "Xấp xỉ tốt nhất",
          "detail": "$\\mathrm{proj}_v u = (4; 0)$, điểm gần $u$ nhất trên đường thẳng."
        },
        {
          "badge": "3",
          "title": "Sai số còn lại",
          "detail": "$e = (0; 3)$, độ dài $\\lVert e \\rVert = 3$, vuông góc với $v$."
        },
        {
          "badge": "4",
          "title": "Định lý Pythagore",
          "detail": "$\\lVert u \\rVert^2 = 4^2 + 3^2 = 25$, nên $\\lVert u \\rVert = 5$."
        }
      ],
      children: createElement(ProjectionFigure),
    },
  },
  docs: {
    mdx: "<VideoVisualSpotlightScene\n  eyebrow=\"Toán 12 · Vectơ\"\n  title=\"Hình chiếu vuông góc\"\n  figureCaption=\"Trong các điểm trên đường thẳng, chân đường vuông góc gần đầu vectơ $u$ nhất.\"\n  annotations={[{\"badge\": \"A\", \"title\": \"Phần song song\", \"detail\": \"Hình chiếu của $u$ nằm trên đường thẳng chứa $v$.\"}, {\"badge\": \"B\", \"title\": \"Phần vuông góc\", \"detail\": \"$e = u - \\\\mathrm{proj}_v u$ thỏa $e \\\\cdot v = 0$.\"}, {\"badge\": \"C\", \"title\": \"Công thức\", \"detail\": \"$\\\\mathrm{proj}_v u = \\\\dfrac{u \\\\cdot v}{v \\\\cdot v}\\\\, v$\"}]}\n/>",
    jsx: "import {VideoVisualSpotlightScene} from '@lib/video';\n\nexport const Example = () => (\n  <VideoVisualSpotlightScene\n    eyebrow=\"Toán 12 · Vectơ\"\n    title=\"Hình chiếu vuông góc\"\n    figureCaption=\"Trong các điểm trên đường thẳng, chân đường vuông góc gần đầu vectơ $u$ nhất.\"\n    annotations={[{\"badge\": \"A\", \"title\": \"Phần song song\", \"detail\": \"Hình chiếu của $u$ nằm trên đường thẳng chứa $v$.\"}, {\"badge\": \"B\", \"title\": \"Phần vuông góc\", \"detail\": \"$e = u - \\\\mathrm{proj}_v u$ thỏa $e \\\\cdot v = 0$.\"}, {\"badge\": \"C\", \"title\": \"Công thức\", \"detail\": \"$\\\\mathrm{proj}_v u = \\\\dfrac{u \\\\cdot v}{v \\\\cdot v}\\\\, v$\"}]}\n  />\n);",
  },
};
