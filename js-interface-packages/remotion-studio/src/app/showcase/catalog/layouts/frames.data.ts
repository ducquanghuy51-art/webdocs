import type {RawShowcaseItem} from '../../types';

const demos = () => import('./frames.demos');

export const LAYOUTS_FRAMES_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'general-split-frame',
    order: 570,
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'SplitFrame',
    filePath: 'src/lib/layouts/split/SplitFrame.tsx',
    summary: 'Hai vùng cạnh nhau, có phần đầu và phần chân. Khổ dọc tự xếp chồng.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.SplitFrameDemo),
    usageCode: `import {SplitFrame} from '@lib/general';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action">
    <SplitFrame
      header="Diện tích dưới đường cong"
      ratio={[1.3, 1]}
      divider="hairline"
      primary={<Latex latex="\\int_0^2 x^2\\,dx = \\frac{8}{3}" fontSize={96} />}
      secondary={<p>Tích phân đo phần diện tích giữa đồ thị và trục hoành.</p>}
    />
  </VideoStageLayout>
);`,
    props: [
      {
        name: 'primary / secondary',
        type: 'ReactNode',
        defaultValue: 'bắt buộc',
        description: 'Vùng chính và vùng phụ.',
      },
      {
        name: 'ratio',
        type: '[number, number]',
        defaultValue: '[1.3, 1]',
        description: 'Phần chia bề rộng của hai vùng.',
      },
      {
        name: 'gap',
        type: '4 | 8 | 12 | 16 | 24 | 32 | 48 | 64',
        defaultValue: '48 (khổ dọc: 32)',
        description: 'Khoảng cách giữa hai vùng, theo thang chung.',
      },
      {
        name: 'header / footer',
        type: 'ReactNode',
        defaultValue: 'không có',
        description: 'Phần đầu và phần chân chung cho hai vùng.',
      },
      {
        name: 'portraitRatio',
        type: '[number, number]',
        defaultValue: 'theo nội dung',
        description: 'Phần chia chiều cao khi xếp chồng.',
      },
      {
        name: 'direction',
        type: "'row' | 'column'",
        defaultValue: 'theo khổ hình',
        description: 'Ép hướng xếp.',
      },
      {
        name: 'swapOnPortrait',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Khi xếp chồng, đưa vùng phụ lên trước.',
      },
      {
        name: 'divider',
        type: "'none' | 'hairline' | 'gradient'",
        defaultValue: "'none'",
        description: 'Vạch ngăn giữa hai vùng.',
      },
      {
        name: 'paneSurface',
        type: "'none' | 'subtle' | 'card' | 'glass' | 'outline'",
        defaultValue: "'none'",
        description: 'Bề mặt tách mỗi vùng khỏi nền.',
      },
      {
        name: 'verticalAlign',
        type: "'center' | 'start' | 'stretch'",
        defaultValue: "'center'",
        description: 'Căn dọc hai vùng khi đặt cạnh nhau.',
      },
      {
        name: 'primaryAlign / secondaryAlign',
        type: "'center' | 'start' | 'end'",
        defaultValue: "'center' / 'start'",
        description: 'Căn ngang trong từng vùng.',
      },
      {
        name: 'animate / staggerFrames',
        type: 'boolean / number',
        defaultValue: 'false / 6',
        description: 'Cho hai vùng vào lệch nhau.',
      },
      {
        name: 'density',
        type: "'spacious' | 'standard' | 'dense'",
        defaultValue: "'standard'",
        description: 'Nhân thêm lên khoảng cách của theme.',
      },
      {
        name: 'padding',
        type: 'number',
        defaultValue: 'theo thang của theme',
        description: 'Lề ngoài tính bằng px, cộng vào vùng an toàn.',
      },
      {
        name: 'respectSafeArea',
        type: 'boolean',
        defaultValue: 'theo VideoStageLayout',
        description: 'Tránh vùng bị giao diện mạng xã hội che.',
      },
      {
        name: 'delayFrames / durationFrames',
        type: 'number',
        defaultValue: '0 / 18',
        description: 'Thời điểm và độ dài chuyển động vào.',
      },
    ],
  },
  {
    id: 'general-slide-frame',
    order: 580,
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'VideoFrame',
    filePath: 'src/lib/layouts/shell/VideoFrame.tsx',
    summary: 'Khung ngoài của một cảnh: phần đầu, nội dung, phần chân, số cảnh và thanh tiến độ.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.VideoFrameDemo),
    usageCode: `import {VideoFrame} from '@lib/general';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action">
    <VideoFrame
      header="Định lý cơ bản của giải tích"
      footer="Toán 12"
      slideNumber={2}
      totalSlides={6}
      contentAlign="center"
    >
      <Latex latex="\\int_a^b f(x)\\,dx = F(b) - F(a)" fontSize={96} />
    </VideoFrame>
  </VideoStageLayout>
);`,
    props: [
      {
        name: 'header / footer',
        type: 'ReactNode',
        defaultValue: 'không có',
        description: 'Phần đầu và phần chân. Chữ thuần ở phần đầu nhận kiểu tiêu đề của theme.',
      },
      {
        name: 'children',
        type: 'ReactNode',
        defaultValue: 'bắt buộc',
        description: 'Nội dung của cảnh.',
      },
      {
        name: 'gap',
        type: '4 | 8 | 12 | 16 | 24 | 32 | 48 | 64',
        defaultValue: '32',
        description: 'Khoảng cách giữa ba phần, theo thang chung.',
      },
      {
        name: 'step',
        type: 'string | number',
        defaultValue: 'không có',
        description: 'Số bước, đặt trước phần đầu.',
      },
      {
        name: 'slideNumber / totalSlides',
        type: 'number',
        defaultValue: 'không có',
        description: 'Số thứ tự cảnh ở phần chân.',
      },
      {
        name: 'showProgressBar',
        type: 'boolean',
        defaultValue: 'hiện khi có số cảnh',
        description: 'Thanh tiến độ ở đáy.',
      },
      {
        name: 'backdropPreset / backdropQuietCenter',
        type: 'BackdropStagePreset / BackdropQuietLevel',
        defaultValue: "không có / 'subtle'",
        description: 'Nền chuyển động và mức làm dịu ở giữa.',
      },
      {
        name: 'contentAlign',
        type: "'center' | 'start' | 'stretch'",
        defaultValue: "'stretch'",
        description: 'Căn nội dung trong phần còn lại của khung.',
      },
      {
        name: 'animate',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Cho phần đầu hiện dần.',
      },
      {
        name: 'density',
        type: "'spacious' | 'standard' | 'dense'",
        defaultValue: "'standard'",
        description: 'Nhân thêm lên khoảng cách của theme.',
      },
      {
        name: 'padding',
        type: 'number',
        defaultValue: 'theo thang của theme',
        description: 'Lề ngoài tính bằng px, cộng vào vùng an toàn.',
      },
      {
        name: 'respectSafeArea',
        type: 'boolean',
        defaultValue: 'theo VideoStageLayout',
        description: 'Tránh vùng bị giao diện mạng xã hội che.',
      },
      {
        name: 'delayFrames / durationFrames',
        type: 'number',
        defaultValue: '0 / 18',
        description: 'Thời điểm và độ dài chuyển động vào.',
      },
    ],
  },
  {
    id: 'general-bento-grid-frame',
    order: 590,
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'BentoGridFrame',
    filePath: 'src/lib/layouts/grid/BentoGridFrame.tsx',
    summary: 'Lưới nhiều ô, các hàng cao bằng nhau. Khổ vuông còn tối đa hai cột, khổ dọc còn một cột.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.BentoGridFrameDemo),
    usageCode: `import {BentoGridFrame} from '@lib/general';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action">
    <BentoGridFrame
      header="Hai nguyên hàm cần nhớ"
      columns={2}
      items={[
        {id: 'exp', title: 'Hàm mũ', content: <Latex latex="\\int e^x\\,dx = e^x + C" fontSize={56} />},
        {id: 'sin', title: 'Hàm sin', content: <Latex latex="\\int \\sin x\\,dx = -\\cos x + C" fontSize={56} />},
      ]}
    />
  </VideoStageLayout>
);`,
    props: [
      {
        name: 'items',
        type: 'GridLayoutItem[]',
        defaultValue: 'bắt buộc',
        description: 'Các ô: id, eyebrow, title, badge, content, footer, colSpan, rowSpan.',
      },
      {
        name: 'columns / portraitColumns',
        type: 'number / 1 | 2',
        defaultValue: '3 / 1',
        description: 'Số cột ở khổ ngang và khổ dọc.',
      },
      {
        name: 'gap',
        type: '4 | 8 | 12 | 16 | 24 | 32 | 48 | 64',
        defaultValue: '24',
        description: 'Khoảng cách giữa các ô, theo thang chung.',
      },
      {
        name: 'header',
        type: 'ReactNode',
        defaultValue: 'không có',
        description: 'Phần đầu phía trên lưới.',
      },
      {
        name: 'itemSurface',
        type: "'none' | 'subtle' | 'card' | 'glass' | 'outline' hoặc bảng theo id",
        defaultValue: "'card'",
        description: 'Bề mặt chung cho mọi ô, hoặc riêng từng ô.',
      },
      {
        name: 'staggerFrames / maxStaggerWindowFrames',
        type: 'number',
        defaultValue: '4 / 24',
        description: 'Độ lệch giữa các ô và giới hạn tổng độ lệch.',
      },
      {
        name: 'animate',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Cho các ô hiện lần lượt.',
      },
      {
        name: 'density',
        type: "'spacious' | 'standard' | 'dense'",
        defaultValue: "'standard'",
        description: 'Nhân thêm lên khoảng cách của theme.',
      },
      {
        name: 'padding',
        type: 'number',
        defaultValue: 'theo thang của theme',
        description: 'Lề ngoài tính bằng px, cộng vào vùng an toàn.',
      },
      {
        name: 'respectSafeArea',
        type: 'boolean',
        defaultValue: 'theo VideoStageLayout',
        description: 'Tránh vùng bị giao diện mạng xã hội che.',
      },
      {
        name: 'delayFrames / durationFrames',
        type: 'number',
        defaultValue: '0 / 18',
        description: 'Thời điểm và độ dài chuyển động vào.',
      },
    ],
  },
  {
    id: 'general-comparison-frame',
    order: 600,
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'ComparisonFrame',
    filePath: 'src/lib/layouts/comparison/ComparisonFrame.tsx',
    summary: 'Đặt hai hay nhiều phương án cạnh nhau rồi kết luận. Khổ dọc xếp chồng.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.ComparisonFrameDemo),
    usageCode: `import {ComparisonFrame} from '@lib/general';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action">
    <ComparisonFrame
      left={{
        badge: 'Gần đúng',
        tone: 'warning',
        title: 'Chia thành hình chữ nhật',
        content: <Latex latex="\\sum f(x_i)\\,\\Delta x" fontSize={64} />,
      }}
      right={{
        badge: 'Chính xác',
        tone: 'success',
        title: 'Dùng nguyên hàm',
        content: <Latex latex="F(b) - F(a)" fontSize={64} />,
      }}
      verdict="Khi tìm được nguyên hàm, hãy dùng cách thứ hai."
    />
  </VideoStageLayout>
);`,
    props: [
      {
        name: 'left / right',
        type: 'ComparisonSide',
        defaultValue: 'bắt buộc',
        description: 'Hai phương án: badge, tone, title, subtitle, content, summary.',
      },
      {
        name: 'others',
        type: 'ComparisonSide[]',
        defaultValue: '[]',
        description: 'Phương án thứ ba trở đi, đặt sau right.',
      },
      {
        name: 'verdict',
        type: 'ReactNode',
        defaultValue: 'không có',
        description: 'Kết luận dưới các phương án.',
      },
      {
        name: 'gap',
        type: '4 | 8 | 12 | 16 | 24 | 32 | 48 | 64',
        defaultValue: '24',
        description: 'Khoảng cách giữa các phương án, theo thang chung.',
      },
      {
        name: 'header',
        type: 'ReactNode',
        defaultValue: 'không có',
        description: 'Phần đầu phía trên.',
      },
      {
        name: 'connector',
        type: "'vs' | 'arrow' | 'neq' | 'line' | 'none'",
        defaultValue: "'vs'",
        description: 'Ký hiệu giữa hai phương án kề nhau.',
      },
      {
        name: 'columnSurface',
        type: "'none' | 'subtle' | 'card' | 'glass' | 'outline'",
        defaultValue: "'card'",
        description: 'Bề mặt của mỗi phương án.',
      },
      {
        name: 'animate / staggerFrames',
        type: 'boolean / number',
        defaultValue: 'true / 8',
        description: 'Cho các phương án hiện lần lượt.',
      },
      {
        name: 'density',
        type: "'spacious' | 'standard' | 'dense'",
        defaultValue: "'standard'",
        description: 'Nhân thêm lên khoảng cách của theme.',
      },
      {
        name: 'padding',
        type: 'number',
        defaultValue: 'theo thang của theme',
        description: 'Lề ngoài tính bằng px, cộng vào vùng an toàn.',
      },
      {
        name: 'respectSafeArea',
        type: 'boolean',
        defaultValue: 'theo VideoStageLayout',
        description: 'Tránh vùng bị giao diện mạng xã hội che.',
      },
      {
        name: 'delayFrames / durationFrames',
        type: 'number',
        defaultValue: '0 / 18',
        description: 'Thời điểm và độ dài chuyển động vào.',
      },
    ],
  },
  {
    id: 'general-focus-inset-frame',
    order: 610,
    libraryId: 'general',
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'FocusInsetFrame',
    filePath: 'src/lib/layouts/focus/FocusInsetFrame.tsx',
    summary: 'Một tâm điểm lớn, phần bên lùi lại ở lề hoặc nổi trong góc hình.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.FocusInsetFrameDemo),
    usageCode: `import {FocusInsetFrame} from '@lib/general';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action">
    <FocusInsetFrame
      focus={<Latex latex="E = mc^2" mathStyle="display" fontSize={160} />}
      asideTitle="Ký hiệu"
      aside={<p>c là tốc độ ánh sáng trong chân không.</p>}
    />
  </VideoStageLayout>
);`,
    props: [
      {
        name: 'focus',
        type: 'ReactNode',
        defaultValue: 'bắt buộc',
        description: 'Tâm điểm của cảnh.',
      },
      {
        name: 'aside / asideTitle',
        type: 'ReactNode',
        defaultValue: 'không có',
        description: 'Phần bên và tên của nó.',
      },
      {
        name: 'gap',
        type: '4 | 8 | 12 | 16 | 24 | 32 | 48 | 64',
        defaultValue: '48',
        description: 'Khoảng cách giữa hai phần, theo thang chung.',
      },
      {
        name: 'header',
        type: 'ReactNode',
        defaultValue: 'không có',
        description: 'Phần đầu phía trên.',
      },
      {
        name: 'mode',
        type: "'marginalia' | 'pip'",
        defaultValue: "'marginalia'",
        description: 'Phần bên nằm ở lề hoặc nổi trong góc.',
      },
      {
        name: 'side / ratio',
        type: "'left' | 'right' / number",
        defaultValue: "'right' / 0.34",
        description: 'Vị trí và phần bề rộng của phần bên ở lề.',
      },
      {
        name: 'pipCorner / pipWidthPct / pipMarginPx',
        type: 'góc / number / number',
        defaultValue: "'bottom-right' / theo khổ hình / 28",
        description: 'Vị trí và bề rộng của khung hình nhỏ.',
      },
      {
        name: 'asideSurface',
        type: "'none' | 'subtle' | 'card' | 'glass' | 'outline'",
        defaultValue: "'none' (pip: 'glass')",
        description: 'Bề mặt của phần bên.',
      },
      {
        name: 'animate',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Cho phần bên hiện dần.',
      },
      {
        name: 'density',
        type: "'spacious' | 'standard' | 'dense'",
        defaultValue: "'standard'",
        description: 'Nhân thêm lên khoảng cách của theme.',
      },
      {
        name: 'padding',
        type: 'number',
        defaultValue: 'theo thang của theme',
        description: 'Lề ngoài tính bằng px, cộng vào vùng an toàn.',
      },
      {
        name: 'respectSafeArea',
        type: 'boolean',
        defaultValue: 'theo VideoStageLayout',
        description: 'Tránh vùng bị giao diện mạng xã hội che.',
      },
      {
        name: 'delayFrames / durationFrames',
        type: 'number',
        defaultValue: '0 / 18',
        description: 'Thời điểm và độ dài chuyển động vào.',
      },
    ],
  },
];
