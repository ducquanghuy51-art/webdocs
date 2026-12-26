import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const splitComparisonProfile: TemplateProfile<'video', 'split-comparison'> = {
  id: 'split-comparison',
  medium: 'video',
  purposeVi: "Người học nêu được hai phương án khác nhau ở tiêu chí nào và chọn được phương án theo tiêu chí.",
  rules: {enterFrames: 128, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    "left": "Phương án bên trái: chuỗi, hoặc {title, detail, emphasis}.",
    "right": "Phương án bên phải, cùng dạng với left.",
    "rows": "Mỗi hàng là một tiêu chí {criterion, left, right}; hiện lần lượt."
  },
  capacity: {
    "title": {
      "characters": {
        "min": 4,
        "ideal": 28,
        "max": 48
      }
    },
    "subtitle": {
      "characters": {
        "min": 8,
        "ideal": 36,
        "max": 48
      }
    },
    "left": {
      "characters": {
        "min": 3,
        "ideal": 60,
        "max": 64
      }
    },
    "right": {
      "characters": {
        "min": 3,
        "ideal": 60,
        "max": 64
      }
    },
    "rows": {
      "items": {
        "min": 1,
        "ideal": 3,
        "max": 4
      },
      "characters": {
        "min": 2,
        "ideal": 24,
        "max": 28
      }
    }
  },
  overflow: {
    strategy: 'error',
    noteVi: "Trong sức chứa, cảnh tự thu cho vừa khung. Vượt sức chứa thì báo lỗi; hãy tách sang cảnh sau.",
  },
  focalPoint: {field: 'rows', reasonVi: "Bảng tiêu chí là phần người học dùng để chọn phương án."},
  layout: 'comparison',
  samples: {
    typical: {
      "eyebrow": "Tin học 11 · Đồ thị",
      "title": "Duyệt đồ thị: BFS và DFS",
      "left": {
        "title": "Theo chiều rộng (BFS)",
        "detail": "Mở rộng từng lớp đỉnh bằng hàng đợi FIFO.",
        "emphasis": true
      },
      "right": {
        "title": "Theo chiều sâu (DFS)",
        "detail": "Đi hết một nhánh bằng ngăn xếp LIFO."
      },
      "rows": [
        {
          "criterion": "Cấu trúc dữ liệu",
          "left": "Hàng đợi (FIFO)",
          "right": "Ngăn xếp hoặc đệ quy"
        },
        {
          "criterion": "Đường đi ít cạnh nhất",
          "left": "Bảo đảm",
          "right": "Không bảo đảm"
        },
        {
          "criterion": "Bộ nhớ trên cây",
          "left": "$O(b^d)$",
          "right": "$O(b \\cdot d)$"
        }
      ]
    },
    shortest: {
      "title": "Chẵn, lẻ",
      "left": "Chẵn $2k$",
      "right": "Lẻ $2k+1$",
      "rows": [
        {
          "criterion": "Chia 2",
          "left": "dư 0",
          "right": "dư 1"
        }
      ]
    },
    longest: {
      "eyebrow": "Sinh học 10 · Phân chia tế bào",
      "title": "Nguyên phân và giảm phân khác nhau thế nào",
      "subtitle": "Cùng bắt đầu từ một tế bào mẹ lưỡng bội 2n",
      "left": {
        "title": "Nguyên phân",
        "detail": "Xảy ra ở tế bào sinh dưỡng và tế bào sinh dục sơ khai."
      },
      "right": {
        "title": "Giảm phân",
        "detail": "Xảy ra ở tế bào sinh dục vào thời kỳ chín, tạo giao tử."
      },
      "rows": [
        {
          "criterion": "Số lần phân bào",
          "left": "Một lần",
          "right": "Hai lần liên tiếp"
        },
        {
          "criterion": "Số tế bào con",
          "left": "Hai tế bào",
          "right": "Bốn tế bào"
        },
        {
          "criterion": "Bộ nhiễm sắc thể ở con",
          "left": "2n, giống tế bào mẹ",
          "right": "n, giảm đi một nửa"
        },
        {
          "criterion": "Trao đổi chéo",
          "left": "Thường không xảy ra",
          "right": "Ở kỳ đầu của giảm phân I"
        }
      ]
    },
  },
  docs: {
    mdx: "<VideoSplitComparisonScene\n  eyebrow=\"Tin học 11 · Đồ thị\"\n  title=\"Duyệt đồ thị: BFS và DFS\"\n  left={{\"title\": \"Theo chiều rộng (BFS)\", \"detail\": \"Mở rộng từng lớp đỉnh bằng hàng đợi FIFO.\", \"emphasis\": true}}\n  right={{\"title\": \"Theo chiều sâu (DFS)\", \"detail\": \"Đi hết một nhánh bằng ngăn xếp LIFO.\"}}\n  rows={[{\"criterion\": \"Cấu trúc dữ liệu\", \"left\": \"Hàng đợi (FIFO)\", \"right\": \"Ngăn xếp hoặc đệ quy\"}, {\"criterion\": \"Đường đi ít cạnh nhất\", \"left\": \"Bảo đảm\", \"right\": \"Không bảo đảm\"}, {\"criterion\": \"Bộ nhớ trên cây\", \"left\": \"$O(b^d)$\", \"right\": \"$O(b \\\\cdot d)$\"}]}\n/>",
    jsx: "import {VideoSplitComparisonScene} from '@lib/video';\n\nexport const Example = () => (\n  <VideoSplitComparisonScene\n    eyebrow=\"Tin học 11 · Đồ thị\"\n    title=\"Duyệt đồ thị: BFS và DFS\"\n    left={{\"title\": \"Theo chiều rộng (BFS)\", \"detail\": \"Mở rộng từng lớp đỉnh bằng hàng đợi FIFO.\", \"emphasis\": true}}\n    right={{\"title\": \"Theo chiều sâu (DFS)\", \"detail\": \"Đi hết một nhánh bằng ngăn xếp LIFO.\"}}\n    rows={[{\"criterion\": \"Cấu trúc dữ liệu\", \"left\": \"Hàng đợi (FIFO)\", \"right\": \"Ngăn xếp hoặc đệ quy\"}, {\"criterion\": \"Đường đi ít cạnh nhất\", \"left\": \"Bảo đảm\", \"right\": \"Không bảo đảm\"}, {\"criterion\": \"Bộ nhớ trên cây\", \"left\": \"$O(b^d)$\", \"right\": \"$O(b \\\\cdot d)$\"}]}\n  />\n);",
  },
};
