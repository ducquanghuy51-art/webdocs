import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const systemArchitectureProfile: TemplateProfile<'video', 'system-architecture'> = {
  id: 'system-architecture',
  medium: 'video',
  purposeVi: 'Cho thấy một hệ thống gồm những tầng nào và dữ liệu đi qua chúng theo thứ tự ra sao.',
  rules: {enterFrames: 126, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    layers:
      'Từng tầng từ trên xuống: chuỗi, hoặc `title`, `detail`, `metric`, `badge`. Đặt `emphasis` cho một tầng cần nhấn.',
  },
  capacity: {
    title: {characters: {min: 3, ideal: 28, max: 40}},
    subtitle: {characters: {min: 8, ideal: 36, max: 42}},
    layers: {items: {min: 2, ideal: 4, max: 5}, characters: {min: 4, ideal: 30, max: 32}},
  },
  overflow: {strategy: 'error', noteVi: 'Quá năm tầng thì gộp các tầng cùng vai trò.'},
  focalPoint: {field: 'layers', reasonVi: 'Thứ tự các tầng chính là kiến trúc.'},
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Tin học, mạng máy tính',
      title: 'Bốn tầng của mô hình TCP/IP',
      layers: [
        {title: 'Ứng dụng', detail: 'trình duyệt, thư điện tử', metric: 'HTTP'},
        {title: 'Giao vận', detail: 'chia gói, gửi lại khi mất', metric: 'TCP', emphasis: true},
        {title: 'Internet', detail: 'tìm đường giữa các mạng', metric: 'IP'},
        {title: 'Truy cập mạng', detail: 'truyền tín hiệu trong mạng', metric: 'Wi-Fi'},
      ],
    },
    shortest: {title: 'Web', layers: ['Máy khách', 'Máy chủ']},
    longest: {
      eyebrow: 'Công nghệ phần mềm, kiến trúc phân tầng',
      title: 'Một lượt đặt sách trên trang thư viện',
      subtitle: 'Mỗi tầng chỉ nói chuyện với tầng kề nó',
      layers: [
        {title: 'Giao diện web', detail: 'nhận thao tác của bạn đọc', metric: 'HTML'},
        {title: 'Cổng API', detail: 'kiểm đăng nhập, giới hạn tải', metric: 'HTTPS'},
        {title: 'Dịch vụ mượn sách', detail: 'kiểm luật mượn và hạn trả', metric: 'REST', emphasis: true},
        {title: 'Bộ nhớ đệm', detail: 'giữ kết quả được hỏi nhiều', metric: 'RAM'},
        {title: 'Cơ sở dữ liệu', detail: 'lưu sách và phiếu mượn', metric: 'SQL'},
      ],
    },
  },
  docs: {
    mdx: `<VideoSystemArchitectureScene title="Web" layers={['Máy khách', 'Máy chủ']} />`,
    jsx: `import {VideoSystemArchitectureScene} from '@lib/video';

export const Example = () => (
  <VideoSystemArchitectureScene
    title="Ứng dụng ba tầng"
    layers={[
      {title: 'Giao diện', metric: 'Web'},
      {title: 'Nghiệp vụ', metric: 'API', emphasis: true},
      {title: 'Dữ liệu', metric: 'SQL'},
    ]}
  />
);`,
  },
};
