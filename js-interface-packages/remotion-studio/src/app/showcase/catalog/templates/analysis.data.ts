import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./analysis.demos');

export const TEMPLATES_ANALYSIS_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'split-comparison',
    componentName: 'VideoSplitComparisonScene',
    order: 3330,
    loadDemo: () => demos().then((m) => m.VideoSplitComparisonSceneDemo),
    contract: {
      summary: "Người học nêu được hai phương án khác nhau ở tiêu chí nào và chọn được phương án theo tiêu chí.",
      durationInFrames: 203,
      usageCode: `import {VideoSplitComparisonScene} from '@lib/video';

export const Example = () => (
  <VideoSplitComparisonScene
    eyebrow="Tin học 11 · Đồ thị"
    title="Duyệt đồ thị: BFS và DFS"
    left={{"title": "Theo chiều rộng (BFS)", "detail": "Mở rộng từng lớp đỉnh bằng hàng đợi FIFO.", "emphasis": true}}
    right={{"title": "Theo chiều sâu (DFS)", "detail": "Đi hết một nhánh bằng ngăn xếp LIFO."}}
    rows={[{"criterion": "Cấu trúc dữ liệu", "left": "Hàng đợi (FIFO)", "right": "Ngăn xếp hoặc đệ quy"}, {"criterion": "Đường đi ít cạnh nhất", "left": "Bảo đảm", "right": "Không bảo đảm"}, {"criterion": "Bộ nhớ trên cây", "left": "$O(b^d)$", "right": "$O(b \\\\cdot d)$"}]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: "Tiêu đề chính của cảnh."},
        {name: 'left', type: 'dữ liệu', defaultValue: 'bắt buộc', description: "Phương án bên trái: chuỗi, hoặc {title, detail, emphasis}."},
        {name: 'right', type: 'dữ liệu', defaultValue: 'bắt buộc', description: "Phương án bên phải, cùng dạng với left."},
        {name: 'rows', type: 'dữ liệu', defaultValue: 'bắt buộc', description: "Mỗi hàng là một tiêu chí {criterion, left, right}; hiện lần lượt."},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'pillar-grid',
    componentName: 'VideoPillarGridScene',
    order: 3340,
    loadDemo: () => demos().then((m) => m.VideoPillarGridSceneDemo),
    contract: {
      summary: "Người học kể được các thành phần ngang hàng tạo nên một ý và vai trò của từng thành phần.",
      durationInFrames: 185,
      usageCode: `import {VideoPillarGridScene} from '@lib/video';

export const Example = () => (
  <VideoPillarGridScene
    eyebrow="Tin học · Tính đúng đắn"
    title="Ba bước chứng minh bất biến"
    pillars={[{"title": "Khởi tạo", "detail": "Bất biến đúng ngay trước vòng lặp đầu tiên.", "metric": "$P(0)$"}, {"title": "Duy trì", "detail": "Nếu đúng trước một lượt lặp thì vẫn đúng sau lượt đó.", "metric": "$P(k) \\\\Rightarrow P(k+1)$"}, {"title": "Kết thúc", "detail": "Khi vòng lặp dừng, bất biến cho ra đúng kết quả cần tìm.", "metric": "$P \\\\wedge \\\\neg B$"}]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: "Tiêu đề chính của cảnh."},
        {name: 'pillars', type: 'dữ liệu', defaultValue: 'bắt buộc', description: "Các trụ cột ngang hàng {title, detail, metric, emphasis}; hiện lần lượt từ trái sang phải."},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'visual-spotlight',
    componentName: 'VideoVisualSpotlightScene',
    order: 3350,
    loadDemo: () => demos().then((m) => m.VideoVisualSpotlightSceneDemo),
    contract: {
      summary: "Người học chỉ ra được trên hình từng thành phần mà chú thích gọi tên.",
      durationInFrames: 203,
      usageCode: `import {VideoVisualSpotlightScene} from '@lib/video';

export const Example = () => (
  <VideoVisualSpotlightScene
    eyebrow="Toán 12 · Vectơ"
    title="Hình chiếu vuông góc"
    figureCaption="Trong các điểm trên đường thẳng, chân đường vuông góc gần đầu vectơ $u$ nhất."
    annotations={[{"badge": "A", "title": "Phần song song", "detail": "Hình chiếu của $u$ nằm trên đường thẳng chứa $v$."}, {"badge": "B", "title": "Phần vuông góc", "detail": "$e = u - \\\\mathrm{proj}_v u$ thỏa $e \\\\cdot v = 0$."}, {"badge": "C", "title": "Công thức", "detail": "$\\\\mathrm{proj}_v u = \\\\dfrac{u \\\\cdot v}{v \\\\cdot v}\\\\, v$"}]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: "Tiêu đề chính của cảnh."},
        {name: 'annotations', type: 'dữ liệu', defaultValue: 'bắt buộc', description: "Chú thích {badge, title, detail}; mỗi chú thích hiện lần lượt cạnh hình. Hình đặt làm nội dung của thẻ (children)."},
        {name: 'figureCaption', type: 'string', defaultValue: 'tùy chọn', description: "Một câu nói hình đang cho thấy điều gì."},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'timeline-evolution',
    componentName: 'VideoTimelineEvolutionScene',
    order: 3360,
    loadDemo: () => demos().then((m) => m.VideoTimelineEvolutionSceneDemo),
    contract: {
      summary: "Người học xếp được các mốc theo thứ tự và nói được mỗi mốc thêm điều gì.",
      durationInFrames: 203,
      usageCode: `import {VideoTimelineEvolutionScene} from '@lib/video';

export const Example = () => (
  <VideoTimelineEvolutionScene
    eyebrow="Lịch sử khoa học máy tính"
    title="Bốn mốc của lý thuyết tính toán"
    milestones={[{"time": "1936", "title": "Turing", "detail": "Máy Turing và bài toán dừng"}, {"time": "1948", "title": "Shannon", "detail": "Lý thuyết thông tin, entropy"}, {"time": "1971", "title": "Cook", "detail": "Bài toán NP-đầy đủ đầu tiên", "emphasis": true}, {"time": "1994", "title": "Shor", "detail": "Thuật toán lượng tử phân tích thừa số"}]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: "Tiêu đề chính của cảnh."},
        {name: 'milestones', type: 'dữ liệu', defaultValue: 'bắt buộc', description: "Các mốc {time, title, detail, emphasis} theo đúng thứ tự thời gian."},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'data-story-chart',
    componentName: 'VideoDataStoryChartScene',
    order: 3370,
    loadDemo: () => demos().then((m) => m.VideoDataStoryChartSceneDemo),
    contract: {
      summary: "Người học tự đọc được xu hướng trên biểu đồ rồi đối chiếu với con số cần nhớ.",
      durationInFrames: 183,
      usageCode: `import {VideoDataStoryChartScene} from '@lib/video';

export const Example = () => (
  <VideoDataStoryChartScene
    eyebrow="Vật lí 10 · Chuyển động chậm dần"
    title="Nhanh gấp đôi, phanh dài gấp bốn"
    chart={{"title": "Quãng đường phanh theo vận tốc", "unit": "m", "categories": ["30 km/h", "60 km/h", "90 km/h", "120 km/h"], "series": [{"values": [5, 19.8, 44.6, 79.4]}]}}
    metrics={[{"label": "Quãng đường phanh", "value": "×4", "detail": "khi vận tốc tăng từ 30 lên 60 km/h", "emphasis": true}, {"label": "Gia tốc hãm giả thiết", "value": "7", "unit": "m/s²", "detail": "$s = v^2 / (2a)$"}]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: "Tiêu đề chính của cảnh."},
        {name: 'chart', type: 'dữ liệu', defaultValue: 'bắt buộc', description: "Biểu đồ cột {categories, series, unit, baseline}. Cột mọc lên trước khi số liệu chính xuất hiện."},
        {name: 'metrics', type: 'dữ liệu', defaultValue: 'tùy chọn', description: "Con số cần nhớ {label, value, unit, detail, emphasis}."},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'process-framework',
    componentName: 'VideoProcessFrameworkScene',
    order: 3380,
    loadDemo: () => demos().then((m) => m.VideoProcessFrameworkSceneDemo),
    contract: {
      summary: "Người học kể được các giai đoạn của quy trình theo đúng thứ tự.",
      durationInFrames: 203,
      usageCode: `import {VideoProcessFrameworkScene} from '@lib/video';

export const Example = () => (
  <VideoProcessFrameworkScene
    eyebrow="Phương pháp khoa học"
    title="Bốn giai đoạn của một khảo sát"
    stages={[{"title": "Đặt giả thuyết", "detail": "Nêu điều dự đoán có thể kiểm tra được."}, {"title": "Lập mô hình", "detail": "Viết dự đoán thành quan hệ giữa các đại lượng."}, {"title": "Thí nghiệm", "detail": "Đổi một yếu tố, giữ nguyên các yếu tố còn lại."}, {"title": "Đối chiếu", "detail": "So số đo với dự đoán, tính sai số.", "emphasis": true}]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: "Tiêu đề chính của cảnh."},
        {name: 'stages', type: 'dữ liệu', defaultValue: 'bắt buộc', description: "Các giai đoạn: chuỗi, hoặc {title, detail, badge, emphasis}; hiện lần lượt theo thứ tự làm."},
      ],
    },
  }),
];
