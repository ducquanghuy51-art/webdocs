import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const pillarGridProfile: TemplateProfile<'video', 'pillar-grid'> = {
  id: 'pillar-grid',
  medium: 'video',
  purposeVi: "Người học kể được các thành phần ngang hàng tạo nên một ý và vai trò của từng thành phần.",
  rules: {enterFrames: 110, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    "pillars": "Các trụ cột ngang hàng {title, detail, metric, emphasis}; hiện lần lượt từ trái sang phải."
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
        "max": 50
      }
    },
    "pillars": {
      "items": {
        "min": 2,
        "ideal": 3,
        "max": 4
      },
      "characters": {
        "min": 3,
        "ideal": 60,
        "max": 72
      }
    }
  },
  overflow: {
    strategy: 'error',
    noteVi: "Trong sức chứa, cảnh tự thu cho vừa khung. Vượt sức chứa thì báo lỗi; hãy tách sang cảnh sau.",
  },
  focalPoint: {field: 'pillars', reasonVi: "Các trụ cột đứng ngang hàng là nội dung chính; tiêu đề chỉ gọi tên chúng."},
  layout: 'grid',
  samples: {
    typical: {
      "eyebrow": "Tin học · Tính đúng đắn",
      "title": "Ba bước chứng minh bất biến",
      "pillars": [
        {
          "title": "Khởi tạo",
          "detail": "Bất biến đúng ngay trước vòng lặp đầu tiên.",
          "metric": "$P(0)$"
        },
        {
          "title": "Duy trì",
          "detail": "Nếu đúng trước một lượt lặp thì vẫn đúng sau lượt đó.",
          "metric": "$P(k) \\Rightarrow P(k+1)$"
        },
        {
          "title": "Kết thúc",
          "detail": "Khi vòng lặp dừng, bất biến cho ra đúng kết quả cần tìm.",
          "metric": "$P \\wedge \\neg B$"
        }
      ]
    },
    shortest: {
      "title": "Hai phe",
      "pillars": [
        "Đúng",
        "Sai"
      ]
    },
    longest: {
      "eyebrow": "Vật lí 10 · Bốn đại lượng",
      "title": "Bốn đại lượng mô tả chuyển động thẳng",
      "subtitle": "Mỗi đại lượng trả lời một câu hỏi khác nhau",
      "pillars": [
        {
          "title": "Độ dịch chuyển",
          "detail": "Vật đã đổi vị trí bao xa và theo hướng nào so với lúc đầu.",
          "metric": "$\\vec d$ (m)"
        },
        {
          "title": "Vận tốc",
          "detail": "Độ dịch chuyển trong một đơn vị thời gian, có hướng.",
          "metric": "$\\vec v$ (m/s)"
        },
        {
          "title": "Gia tốc",
          "detail": "Vận tốc thay đổi nhanh hay chậm trong một đơn vị thời gian.",
          "metric": "$\\vec a$ (m/s²)"
        },
        {
          "title": "Thời gian",
          "detail": "Khoảng kéo dài của quá trình đang xét, luôn là một số không âm.",
          "metric": "$t$ (s)"
        }
      ]
    },
  },
  docs: {
    mdx: "<VideoPillarGridScene\n  eyebrow=\"Tin học · Tính đúng đắn\"\n  title=\"Ba bước chứng minh bất biến\"\n  pillars={[{\"title\": \"Khởi tạo\", \"detail\": \"Bất biến đúng ngay trước vòng lặp đầu tiên.\", \"metric\": \"$P(0)$\"}, {\"title\": \"Duy trì\", \"detail\": \"Nếu đúng trước một lượt lặp thì vẫn đúng sau lượt đó.\", \"metric\": \"$P(k) \\\\Rightarrow P(k+1)$\"}, {\"title\": \"Kết thúc\", \"detail\": \"Khi vòng lặp dừng, bất biến cho ra đúng kết quả cần tìm.\", \"metric\": \"$P \\\\wedge \\\\neg B$\"}]}\n/>",
    jsx: "import {VideoPillarGridScene} from '@lib/video';\n\nexport const Example = () => (\n  <VideoPillarGridScene\n    eyebrow=\"Tin học · Tính đúng đắn\"\n    title=\"Ba bước chứng minh bất biến\"\n    pillars={[{\"title\": \"Khởi tạo\", \"detail\": \"Bất biến đúng ngay trước vòng lặp đầu tiên.\", \"metric\": \"$P(0)$\"}, {\"title\": \"Duy trì\", \"detail\": \"Nếu đúng trước một lượt lặp thì vẫn đúng sau lượt đó.\", \"metric\": \"$P(k) \\\\Rightarrow P(k+1)$\"}, {\"title\": \"Kết thúc\", \"detail\": \"Khi vòng lặp dừng, bất biến cho ra đúng kết quả cần tìm.\", \"metric\": \"$P \\\\wedge \\\\neg B$\"}]}\n  />\n);",
  },
};
