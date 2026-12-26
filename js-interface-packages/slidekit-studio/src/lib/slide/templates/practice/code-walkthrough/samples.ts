import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'code-walkthrough'>;

export const codeWalkthroughSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Thuật toán · Tìm kiếm',
    title: 'Tìm kiếm nhị phân vị trí chèn',
    language: 'python',
    filename: 'lower_bound.py',
    code: `def lower_bound(a, x):
    left, right = 0, len(a)
    while left < right:
        mid = (left + right) // 2
        if a[mid] < x:
            left = mid + 1
        else:
            right = mid
    return left`,
    codeNotes: [
      { lines: '2', title: 'Nửa khoảng $[l, r)$', detail: 'Mọi vị trí chèn từ $0$ đến $n$ đều nằm trong khoảng.' },
      { lines: '4', title: 'Lấy điểm giữa', detail: 'Luôn có $l \\le mid < r$.' },
      { lines: '5-8', title: 'Thu hẹp', detail: 'Mỗi nhánh làm $r - l$ giảm ít nhất 1.' },
    ],
    complexityNote: 'Thời gian $O(\\log n)$, bộ nhớ $O(1)$.',
  },
  shortest: {
    title: 'Tính tổng',
    language: 'python',
    code: 'print(sum(range(1, 101)))',
    codeNotes: [{ lines: '1', detail: 'In ra 5050.' }],
  },
  longest: {
    eyebrow: 'Thuật toán · Chia để trị',
    sectionCode: 'Bài 7',
    title: 'Trộn hai dãy đã sắp xếp thành một dãy',
    subtitle: 'Bước trộn là trái tim của thuật toán sắp xếp trộn',
    language: 'python',
    filename: 'merge.py',
    code: `def merge(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result`,
    codeNotes: [
      { lines: '2-3', title: 'Khởi tạo', detail: 'Hai con trỏ đứng ở đầu mỗi dãy.' },
      { lines: '4-7', title: 'Lấy từ dãy a', detail: 'Dấu $\\le$ giữ thứ tự các phần tử bằng nhau.' },
      { lines: '8-10', title: 'Lấy từ dãy b', detail: 'Phần tử đầu của b nhỏ hơn hẳn.' },
      { lines: '11-12', title: 'Nối phần còn lại', detail: 'Một dãy đã hết, dãy kia vẫn đúng thứ tự.' },
    ],
    complexityNote: 'Trộn tốn $O(m + n)$ thời gian và $O(m + n)$ bộ nhớ.',
    source: 'Sắp xếp trộn do John von Neumann đề xuất năm 1945',
    sectionTag: 'Tin học · Thuật toán',
  },
};
