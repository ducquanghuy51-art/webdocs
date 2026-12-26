import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'system-architecture'>;

export const systemArchitectureSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Hệ thống · Web',
    title: 'Một yêu cầu đi qua những đâu?',
    layers: ['Người dùng', 'Cổng vào', 'Ứng dụng', 'Dữ liệu'],
    nodes: [
      { id: 'web', layer: 0, title: 'Trình duyệt' },
      { id: 'lb', layer: 1, title: 'Cân bằng tải', emphasis: true },
      { id: 'api1', layer: 2, title: 'API 1' },
      { id: 'api2', layer: 2, title: 'API 2' },
      { id: 'db', layer: 3, title: 'CSDL chính' },
    ],
    edges: [
      { from: 'web', to: 'lb', label: 'HTTPS' },
      { from: 'lb', to: 'api1' },
      { from: 'lb', to: 'api2' },
      { from: 'api1', to: 'db', label: 'SQL' },
      { from: 'api2', to: 'db' },
    ],
    specs: [
      { label: 'Thời gian phản hồi p95', value: '120', unit: 'ms' },
      { label: 'Số bản sao API', value: '2' },
    ],
    terminalEntries: [
      { kind: 'command', text: 'curl -I https://vidu.edu.vn/api/health' },
      { kind: 'success', text: 'HTTP/2 200' },
    ],
  },
  shortest: { title: 'Mô hình khách – chủ', layers: ['Máy khách', 'Máy chủ'] },
  longest: {
    eyebrow: 'Hệ thống · Mạng máy tính',
    sectionCode: 'Bài 9',
    title: 'Năm tầng của mô hình Internet',
    subtitle: 'Mỗi tầng chỉ dùng dịch vụ của tầng ngay bên dưới',
    layers: [
      { title: 'Ứng dụng', metric: 'Thông điệp' },
      { title: 'Giao vận', metric: 'Đoạn' },
      { title: 'Mạng', metric: 'Gói' },
      { title: 'Liên kết', metric: 'Khung' },
      { title: 'Vật lí', metric: 'Bit' },
    ],
    nodes: [
      { id: 'web', layer: 0, title: 'Trình duyệt' },
      { id: 'dns', layer: 0, title: 'DNS' },
      { id: 'tcp', layer: 1, title: 'TCP' },
      { id: 'udp', layer: 1, title: 'UDP' },
      { id: 'ip', layer: 2, title: 'IP', emphasis: true },
      { id: 'wifi', layer: 3, title: 'Wi-Fi' },
      { id: 'radio', layer: 4, title: 'Sóng vô tuyến' },
    ],
    edges: [
      { from: 'web', to: 'tcp', label: 'HTTP' },
      { from: 'dns', to: 'udp' },
      { from: 'tcp', to: 'ip' },
      { from: 'udp', to: 'ip' },
      { from: 'ip', to: 'wifi' },
      { from: 'wifi', to: 'radio' },
    ],
    specs: [
      { label: 'Cổng mặc định của HTTPS', value: '443' },
      { label: 'Cổng DNS', value: '53' },
      { label: 'MTU Ethernet', value: '1500', unit: 'byte' },
    ],
    terminalEntries: [
      { kind: 'command', text: 'curl -sI https://vidu.edu.vn/api/trang-thai' },
      { kind: 'success', text: 'HTTP/2 200' },
    ],
    source: 'Kurose & Ross, Computer Networking: A Top-Down Approach',
    sectionTag: 'Tin học · Mạng',
  },
};
