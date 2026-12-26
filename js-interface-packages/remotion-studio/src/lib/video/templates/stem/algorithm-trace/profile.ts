import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const algorithmTraceProfile: TemplateProfile<'video', 'algorithm-trace'> = {
  id: 'algorithm-trace',
  medium: 'video',
  purposeVi: 'Người học theo được giá trị các biến qua từng bước và nắm bất biến của thuật toán.',
  rules: {enterFrames: 150, holdFrames: 60, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    traceTable: 'Bảng chạy từng bước: tên cột và giá trị mỗi bước.',
    invariant: 'Điều luôn đúng qua các bước.',
    timeComplexity: 'Độ phức tạp thời gian.',
    spaceComplexity: 'Độ phức tạp bộ nhớ.',
  },
  capacity: {
    spaceComplexity: {characters: {min: 0, ideal: 7, max: 10}},
    timeComplexity: {characters: {min: 0, ideal: 8, max: 10}},
    title: {characters: {min: 4, ideal: 28, max: 48}},
    subtitle: {characters: {min: 0, ideal: 44, max: 53}},
    invariant: {characters: {min: 0, ideal: 51, max: 51}},
  },
  overflow: {
    strategy: 'error',
    noteVi: 'Quá sức chứa thì báo lỗi nêu trường sai; bảng tự thu cho vừa khung.',
  },
  focalPoint: {field: 'traceTable', reasonVi: 'Bảng vết là nơi người học theo từng bước; bất biến và độ phức tạp đứng quanh nó.'},
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Tin học 11',
      title: 'Tìm kiếm nhị phân',
      subtitle: 'Tìm $x = 31$ trong $[2, 5, 8, 12, 16, 24, 31, 40]$',
      traceTable: {
        columns: ['lo', 'mid', 'hi', 'a[mid]'],
        steps: [
          {step: 1, values: {lo: 0, mid: 3, hi: 7, 'a[mid]': 12}},
          {step: 2, values: {lo: 4, mid: 5, hi: 7, 'a[mid]': 24}},
          {step: 3, values: {lo: 6, mid: 6, hi: 7, 'a[mid]': 31}},
        ],
      },
      invariant: 'Nếu $x$ có trong mảng thì $x$ nằm trong đoạn $a[lo..hi]$.',
      timeComplexity: '$O(\\log n)$',
      spaceComplexity: '$O(1)$',
    },
    shortest: {
      title: 'Cộng dồn',
      traceTable: {columns: ['s'], steps: [{step: 1, values: {s: 3}}, {step: 2, values: {s: 4}}]},
    },
    longest: {
      eyebrow: 'Mục 2.3 · Số học và thuật toán',
      title: 'Thuật toán Euclid tìm ước chung lớn nhất',
      subtitle: 'Chạy tay với 1071 và 462 cho tới khi số dư bằng không',
      traceTable: {
        columns: ['a', 'b', 'r'],
        steps: [
          {step: 1, values: {a: 1071, b: 462, r: 147}},
          {step: 2, values: {a: 462, b: 147, r: 21}},
          {step: 3, values: {a: 147, b: 21, r: 0}},
        ],
      },
      invariant: '$\\gcd(a, b) = \\gcd(b, a \\bmod b)$; khi $r = 0$, số chia của bước cuối là ước chung cần tìm.',
      timeComplexity: 'Lôgarit, $O(\\log \\min(a, b))$',
      spaceComplexity: 'Hằng số $O(1)$',
      footer: 'Định lý Lamé: số bước không quá 5 lần số chữ số thập phân của số nhỏ hơn.',
    },
  },
  docs: {
    mdx: `<VideoAlgorithmTraceScene
  title="Cộng dồn"
  traceTable={{columns: ['s'], steps: [{step: 1, values: {s: 3}}]}}
/>`,
    jsx: `import {VideoAlgorithmTraceScene} from '@lib/video';

export const Example = () => (
  <VideoAlgorithmTraceScene
    title="Cộng dồn"
    traceTable={{columns: ['s'], steps: [{step: 1, values: {s: 3}}]}}
  />
);`,
  },
};
