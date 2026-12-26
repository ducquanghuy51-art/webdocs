import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const dataStoryChartProfile: TemplateProfile<'video', 'data-story-chart'> = {
  id: 'data-story-chart',
  medium: 'video',
  purposeVi: "Người học tự đọc được xu hướng trên biểu đồ rồi đối chiếu với con số cần nhớ.",
  rules: {enterFrames: 108, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    "chart": "Biểu đồ cột {categories, series, unit, baseline}. Cột mọc lên trước khi số liệu chính xuất hiện.",
    "metrics": "Con số cần nhớ {label, value, unit, detail, emphasis}."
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
        "max": 41
      }
    },
    "chart": {
      "characters": {
        "min": 1,
        "ideal": 30,
        "max": 38
      }
    },
    "metrics": {
      "items": {
        "min": 1,
        "ideal": 2,
        "max": 3
      },
      "characters": {
        "min": 2,
        "ideal": 30,
        "max": 42
      }
    }
  },
  overflow: {
    strategy: 'error',
    noteVi: "Trong sức chứa, cảnh tự thu cho vừa khung. Vượt sức chứa thì báo lỗi; hãy tách sang cảnh sau.",
  },
  focalPoint: {field: 'chart', reasonVi: "Biểu đồ là bằng chứng; mọi con số bên cạnh đều đọc ra từ nó."},
  layout: 'split',
  samples: {
    typical: {
      "eyebrow": "Vật lí 10 · Chuyển động chậm dần",
      "title": "Nhanh gấp đôi, phanh dài gấp bốn",
      "chart": {
        "title": "Quãng đường phanh theo vận tốc",
        "unit": "m",
        "categories": [
          "30 km/h",
          "60 km/h",
          "90 km/h",
          "120 km/h"
        ],
        "series": [
          {
            "values": [
              5,
              19.8,
              44.6,
              79.4
            ]
          }
        ]
      },
      "metrics": [
        {
          "label": "Quãng đường phanh",
          "value": "×4",
          "detail": "khi vận tốc tăng từ 30 lên 60 km/h",
          "emphasis": true
        },
        {
          "label": "Gia tốc hãm giả thiết",
          "value": "7",
          "unit": "m/s²",
          "detail": "$s = v^2 / (2a)$"
        }
      ]
    },
    shortest: {
      "title": "Gấp đôi",
      "chart": {
        "categories": [
          "A",
          "B"
        ],
        "series": [
          {
            "values": [
              10,
              20
            ]
          }
        ]
      }
    },
    longest: {
      "eyebrow": "An toàn giao thông · Tầm nhìn hạn chế",
      "title": "Trong sương mù, đi bao nhanh thì kịp dừng?",
      "subtitle": "Phản ứng 1 giây, gia tốc hãm 7 m/s²",
      "chart": {
        "title": "Hai phần của quãng đường dừng xe",
        "unit": "m",
        "categories": [
          "30 km/h",
          "50 km/h",
          "70 km/h",
          "90 km/h",
          "120 km/h"
        ],
        "series": [
          {
            "label": "Trong lúc phản ứng",
            "values": [
              8.3,
              13.9,
              19.4,
              25,
              33.3
            ]
          },
          {
            "label": "Trong lúc phanh",
            "values": [
              5,
              13.8,
              27,
              44.6,
              79.4
            ]
          }
        ],
        "baseline": {
          "value": 55,
          "label": "Tầm nhìn trong sương"
        }
      },
      "metrics": [
        {
          "label": "Dừng xe từ 70 km/h",
          "value": "46,4",
          "unit": "m",
          "detail": "19,4 m + 27,0 m, còn trong tầm nhìn",
          "emphasis": true
        },
        {
          "label": "Dừng xe từ 90 km/h",
          "value": "69,6",
          "unit": "m",
          "detail": "25,0 m + 44,6 m, vượt tầm nhìn"
        },
        {
          "label": "Dừng xe từ 120 km/h",
          "value": "112,7",
          "unit": "m",
          "detail": "hơn hai lần tầm nhìn"
        }
      ]
    },
  },
  docs: {
    mdx: "<VideoDataStoryChartScene\n  eyebrow=\"Vật lí 10 · Chuyển động chậm dần\"\n  title=\"Nhanh gấp đôi, phanh dài gấp bốn\"\n  chart={{\"title\": \"Quãng đường phanh theo vận tốc\", \"unit\": \"m\", \"categories\": [\"30 km/h\", \"60 km/h\", \"90 km/h\", \"120 km/h\"], \"series\": [{\"values\": [5, 19.8, 44.6, 79.4]}]}}\n  metrics={[{\"label\": \"Quãng đường phanh\", \"value\": \"×4\", \"detail\": \"khi vận tốc tăng từ 30 lên 60 km/h\", \"emphasis\": true}, {\"label\": \"Gia tốc hãm giả thiết\", \"value\": \"7\", \"unit\": \"m/s²\", \"detail\": \"$s = v^2 / (2a)$\"}]}\n/>",
    jsx: "import {VideoDataStoryChartScene} from '@lib/video';\n\nexport const Example = () => (\n  <VideoDataStoryChartScene\n    eyebrow=\"Vật lí 10 · Chuyển động chậm dần\"\n    title=\"Nhanh gấp đôi, phanh dài gấp bốn\"\n    chart={{\"title\": \"Quãng đường phanh theo vận tốc\", \"unit\": \"m\", \"categories\": [\"30 km/h\", \"60 km/h\", \"90 km/h\", \"120 km/h\"], \"series\": [{\"values\": [5, 19.8, 44.6, 79.4]}]}}\n    metrics={[{\"label\": \"Quãng đường phanh\", \"value\": \"×4\", \"detail\": \"khi vận tốc tăng từ 30 lên 60 km/h\", \"emphasis\": true}, {\"label\": \"Gia tốc hãm giả thiết\", \"value\": \"7\", \"unit\": \"m/s²\", \"detail\": \"$s = v^2 / (2a)$\"}]}\n  />\n);",
  },
};
