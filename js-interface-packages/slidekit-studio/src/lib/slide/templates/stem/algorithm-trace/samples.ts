import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'algorithm-trace'>;

export const algorithmTraceSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Tin học 11 · Tìm kiếm',
    sectionCode: 'Bài 19',
    title: 'Tìm kiếm nhị phân từng bước',
    filename: 'binarySearch.ts',
    language: 'typescript',
    code: `function binarySearch(a: number[], x: number) {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] === x) return mid;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    targetLabel: 'x = 23',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    frames: [
      {
        stepLabel: 'Bước 1',
        lines: '4-6',
        detail: '$mid = 3$, $a[3] = 16 < 23$ nên bỏ nửa trái.',
        values: [4, 7, 11, 16, 23, 31, 42, 58],
        pointers: [{ index: 0, label: 'lo' }, { index: 3, label: 'mid' }, { index: 7, label: 'hi' }],
        cellStates: ['default', 'default', 'default', 'active', 'default', 'default', 'default', 'default'],
        invariant: 'Nếu $23$ có trong mảng thì nó nằm trong $a[0..7]$.',
      },
      {
        stepLabel: 'Bước 2',
        lines: '4-7',
        detail: '$lo = 4$, $mid = 5$, $a[5] = 31 > 23$ nên bỏ nửa phải.',
        values: [4, 7, 11, 16, 23, 31, 42, 58],
        pointers: [{ index: 4, label: 'lo' }, { index: 5, label: 'mid' }, { index: 7, label: 'hi' }],
        cellStates: ['eliminated', 'eliminated', 'eliminated', 'eliminated', 'default', 'active', 'default', 'default'],
        invariant: 'Nếu $23$ có trong mảng thì nó nằm trong $a[4..7]$.',
      },
      {
        stepLabel: 'Bước 3',
        lines: '4-5',
        detail: '$hi = 4$, $mid = 4$, $a[4] = 23$: trả về chỉ số $4$.',
        values: [4, 7, 11, 16, 23, 31, 42, 58],
        pointers: [{ index: 4, label: 'mid' }],
        cellStates: ['eliminated', 'eliminated', 'eliminated', 'eliminated', 'sorted', 'eliminated', 'eliminated', 'eliminated'],
        invariant: 'Tìm thấy sau 3 lần so sánh với phần tử giữa.',
      },
    ],
  },
  shortest: {
    title: 'Cộng dồn',
    traceTable: { columns: ['s'], steps: [{ step: 1, values: { s: 3 } }, { step: 2, values: { s: 4 } }] },
  },
  longest: {
    eyebrow: 'Tin học 11 · Số học và thuật toán',
    sectionCode: 'Mục 2.3',
    title: 'Thuật toán Euclid tìm ước chung lớn nhất của hai số',
    subtitle: 'Chạy tay với hai số 1071 và 462 cho tới khi số dư bằng 0',
    filename: 'gcd.ts',
    targetLabel: 'ƯCLN của 1071 và 462',
    language: 'typescript',
    code: `function gcd(a: number, b: number): number {
  // Đầu vào: a >= b >= 0
  // Lặp tới khi số dư bằng 0
  // Bất biến: gcd(a, b) không đổi
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}`,
    traceTable: {
      columns: ['a', 'b', 'r'],
      steps: [
        { step: 1, values: { a: 1071, b: 462, r: 147 } },
        { step: 2, values: { a: 462, b: 147, r: 21 } },
        { step: 3, values: { a: 147, b: 21, r: 0 } },
      ],
    },
    timeComplexity: 'O(log min(a, b))',
    spaceComplexity: 'O(1)',
    footer: 'Số dư bằng 0 ở bước 3 nên ƯCLN(1071, 462) = 21.',
    source: 'Bất biến: ƯCLN(a, b) = ƯCLN(b, a mod b).',
  },
};
