import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const timelineEvolutionProfile: TemplateProfile<'video', 'timeline-evolution'> = {
  id: 'timeline-evolution',
  medium: 'video',
  purposeVi: "Người học xếp được các mốc theo thứ tự và nói được mỗi mốc thêm điều gì.",
  rules: {enterFrames: 128, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    "milestones": "Các mốc {time, title, detail, emphasis} theo đúng thứ tự thời gian."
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
        "max": 60
      }
    },
    "milestones": {
      "items": {
        "min": 2,
        "ideal": 4,
        "max": 5
      },
      "characters": {
        "min": 3,
        "ideal": 30,
        "max": 48
      }
    }
  },
  overflow: {
    strategy: 'error',
    noteVi: "Trong sức chứa, cảnh tự thu cho vừa khung. Vượt sức chứa thì báo lỗi; hãy tách sang cảnh sau.",
  },
  focalPoint: {field: 'milestones', reasonVi: "Thứ tự các mốc là điều cần nhớ."},
  layout: 'shell',
  samples: {
    typical: {
      "eyebrow": "Lịch sử khoa học máy tính",
      "title": "Bốn mốc của lý thuyết tính toán",
      "milestones": [
        {
          "time": "1936",
          "title": "Turing",
          "detail": "Máy Turing và bài toán dừng"
        },
        {
          "time": "1948",
          "title": "Shannon",
          "detail": "Lý thuyết thông tin, entropy"
        },
        {
          "time": "1971",
          "title": "Cook",
          "detail": "Bài toán NP-đầy đủ đầu tiên",
          "emphasis": true
        },
        {
          "time": "1994",
          "title": "Shor",
          "detail": "Thuật toán lượng tử phân tích thừa số"
        }
      ]
    },
    shortest: {
      "title": "Hai mốc",
      "milestones": [
        {
          "time": "1914",
          "title": "Nổ ra"
        },
        {
          "time": "1918",
          "title": "Kết thúc"
        }
      ]
    },
    longest: {
      "eyebrow": "Vật lí 12 · Mô hình nguyên tử",
      "title": "Mô hình nguyên tử đã đổi qua năm mốc",
      "subtitle": "Mỗi mô hình sửa chỗ mô hình trước chưa giải thích được",
      "milestones": [
        {
          "time": "1803",
          "title": "Dalton",
          "detail": "Nguyên tử là hạt nhỏ không chia được"
        },
        {
          "time": "1904",
          "title": "Thomson",
          "detail": "Electron nằm trong khối điện tích dương"
        },
        {
          "time": "1911",
          "title": "Rutherford",
          "detail": "Hạt nhân nhỏ, đặc, mang điện dương"
        },
        {
          "time": "1913",
          "title": "Bohr",
          "detail": "Electron chỉ ở các mức năng lượng xác định"
        },
        {
          "time": "1926",
          "title": "Schrödinger",
          "detail": "Electron được mô tả bằng hàm sóng"
        }
      ]
    },
  },
  docs: {
    mdx: "<VideoTimelineEvolutionScene\n  eyebrow=\"Lịch sử khoa học máy tính\"\n  title=\"Bốn mốc của lý thuyết tính toán\"\n  milestones={[{\"time\": \"1936\", \"title\": \"Turing\", \"detail\": \"Máy Turing và bài toán dừng\"}, {\"time\": \"1948\", \"title\": \"Shannon\", \"detail\": \"Lý thuyết thông tin, entropy\"}, {\"time\": \"1971\", \"title\": \"Cook\", \"detail\": \"Bài toán NP-đầy đủ đầu tiên\", \"emphasis\": true}, {\"time\": \"1994\", \"title\": \"Shor\", \"detail\": \"Thuật toán lượng tử phân tích thừa số\"}]}\n/>",
    jsx: "import {VideoTimelineEvolutionScene} from '@lib/video';\n\nexport const Example = () => (\n  <VideoTimelineEvolutionScene\n    eyebrow=\"Lịch sử khoa học máy tính\"\n    title=\"Bốn mốc của lý thuyết tính toán\"\n    milestones={[{\"time\": \"1936\", \"title\": \"Turing\", \"detail\": \"Máy Turing và bài toán dừng\"}, {\"time\": \"1948\", \"title\": \"Shannon\", \"detail\": \"Lý thuyết thông tin, entropy\"}, {\"time\": \"1971\", \"title\": \"Cook\", \"detail\": \"Bài toán NP-đầy đủ đầu tiên\", \"emphasis\": true}, {\"time\": \"1994\", \"title\": \"Shor\", \"detail\": \"Thuật toán lượng tử phân tích thừa số\"}]}\n  />\n);",
  },
};
