import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const processFrameworkProfile: TemplateProfile<'video', 'process-framework'> = {
  id: 'process-framework',
  medium: 'video',
  purposeVi: "Người học kể được các giai đoạn của quy trình theo đúng thứ tự.",
  rules: {enterFrames: 128, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    "stages": "Các giai đoạn: chuỗi, hoặc {title, detail, badge, emphasis}; hiện lần lượt theo thứ tự làm."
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
        "max": 52
      }
    },
    "stages": {
      "items": {
        "min": 2,
        "ideal": 4,
        "max": 5
      },
      "characters": {
        "min": 3,
        "ideal": 44,
        "max": 62
      }
    }
  },
  overflow: {
    strategy: 'error',
    noteVi: "Trong sức chứa, cảnh tự thu cho vừa khung. Vượt sức chứa thì báo lỗi; hãy tách sang cảnh sau.",
  },
  focalPoint: {field: 'stages', reasonVi: "Thứ tự các giai đoạn là nội dung chính."},
  layout: 'shell',
  samples: {
    typical: {
      "eyebrow": "Phương pháp khoa học",
      "title": "Bốn giai đoạn của một khảo sát",
      "stages": [
        {
          "title": "Đặt giả thuyết",
          "detail": "Nêu điều dự đoán có thể kiểm tra được."
        },
        {
          "title": "Lập mô hình",
          "detail": "Viết dự đoán thành quan hệ giữa các đại lượng."
        },
        {
          "title": "Thí nghiệm",
          "detail": "Đổi một yếu tố, giữ nguyên các yếu tố còn lại."
        },
        {
          "title": "Đối chiếu",
          "detail": "So số đo với dự đoán, tính sai số.",
          "emphasis": true
        }
      ]
    },
    shortest: {
      "title": "Vào, ra",
      "stages": [
        "Đọc",
        "Ghi"
      ]
    },
    longest: {
      "eyebrow": "Toán · Giải bài toán thực tế",
      "title": "Năm bước mô hình hóa một bài toán thực tế",
      "subtitle": "Kết quả toán học phải được kiểm lại ngoài đời",
      "stages": [
        {
          "title": "Hiểu tình huống",
          "detail": "Xác định điều cần tìm và những dữ kiện đã biết."
        },
        {
          "title": "Đặt ẩn số",
          "detail": "Chọn đại lượng, đơn vị và điều kiện cho từng ẩn."
        },
        {
          "title": "Lập mô hình",
          "detail": "Viết phương trình, bất phương trình hoặc hàm số."
        },
        {
          "title": "Giải toán",
          "detail": "Tìm nghiệm thỏa mãn các điều kiện đã đặt."
        },
        {
          "title": "Kiểm lại",
          "detail": "Đối chiếu nghiệm với tình huống ban đầu rồi trả lời."
        }
      ]
    },
  },
  docs: {
    mdx: "<VideoProcessFrameworkScene\n  eyebrow=\"Phương pháp khoa học\"\n  title=\"Bốn giai đoạn của một khảo sát\"\n  stages={[{\"title\": \"Đặt giả thuyết\", \"detail\": \"Nêu điều dự đoán có thể kiểm tra được.\"}, {\"title\": \"Lập mô hình\", \"detail\": \"Viết dự đoán thành quan hệ giữa các đại lượng.\"}, {\"title\": \"Thí nghiệm\", \"detail\": \"Đổi một yếu tố, giữ nguyên các yếu tố còn lại.\"}, {\"title\": \"Đối chiếu\", \"detail\": \"So số đo với dự đoán, tính sai số.\", \"emphasis\": true}]}\n/>",
    jsx: "import {VideoProcessFrameworkScene} from '@lib/video';\n\nexport const Example = () => (\n  <VideoProcessFrameworkScene\n    eyebrow=\"Phương pháp khoa học\"\n    title=\"Bốn giai đoạn của một khảo sát\"\n    stages={[{\"title\": \"Đặt giả thuyết\", \"detail\": \"Nêu điều dự đoán có thể kiểm tra được.\"}, {\"title\": \"Lập mô hình\", \"detail\": \"Viết dự đoán thành quan hệ giữa các đại lượng.\"}, {\"title\": \"Thí nghiệm\", \"detail\": \"Đổi một yếu tố, giữ nguyên các yếu tố còn lại.\"}, {\"title\": \"Đối chiếu\", \"detail\": \"So số đo với dự đoán, tính sai số.\", \"emphasis\": true}]}\n  />\n);",
  },
};
