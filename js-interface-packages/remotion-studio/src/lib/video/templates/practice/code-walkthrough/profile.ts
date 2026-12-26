import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const codeWalkthroughProfile: TemplateProfile<'video', 'code-walkthrough'> = {
  id: 'code-walkthrough',
  medium: 'video',
  purposeVi: 'Đọc một đoạn mã ngắn theo từng chỗ cần chú ý để người xem hiểu vì sao viết như vậy.',
  rules: {enterFrames: 150, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    code: 'Đoạn mã, tối đa 12 dòng. Dòng không quá 42 ký tự thì ghi chú đứng cạnh mã.',
    language: 'Tên ngôn ngữ, ví dụ `python`.',
    codeNotes: 'Ghi chú theo thứ tự giảng: `lines` như "2" hoặc "4-5", kèm `title` và `detail`.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 24, max: 30}},
    subtitle: {characters: {min: 8, ideal: 36, max: 44}},
    code: {lines: {min: 2, ideal: 7, max: 12}, characters: {min: 10, ideal: 200, max: 420}},
    codeNotes: {items: {min: 1, ideal: 3, max: 3}, characters: {min: 4, ideal: 34, max: 44}},
  },
  overflow: {strategy: 'error', noteVi: 'Đoạn mã dài hơn 12 dòng thì cắt theo từng ý, mỗi ý một cảnh.'},
  focalPoint: {field: 'code', reasonVi: 'Người xem học từ chính dòng mã; ghi chú chỉ chỉ vào nó.'},
  layout: 'split',
  samples: {
    typical: {
      eyebrow: 'Tin học 11, thuật toán',
      title: 'Tìm kiếm nhị phân',
      language: 'python',
      code: `def tim_kiem(a, x):
    trai, phai = 0, len(a) - 1
    while trai <= phai:
        giua = (trai + phai) // 2
        if a[giua] == x:
            return giua
        if a[giua] < x:
            trai = giua + 1
        else:
            phai = giua - 1
    return -1`,
      codeNotes: [
        {lines: '2', title: 'Đoạn cần tìm', detail: 'Cả hai đầu đều nằm trong đoạn.'},
        {lines: '4', title: 'Xét phần tử giữa', detail: 'Mỗi vòng bỏ đi một nửa.'},
        {lines: '7-10', title: 'Thu hẹp đoạn', detail: 'Danh sách `a` phải được sắp tăng.'},
      ],
    },
    shortest: {
      title: 'In ra',
      language: 'python',
      code: 'ten = "An"\nprint("Chào", ten)',
      codeNotes: [{lines: '2', title: 'In ra'}],
    },
    longest: {
      eyebrow: 'Tin học 11, sắp xếp và tìm kiếm',
      title: 'Sắp xếp nổi bọt có dừng sớm',
      subtitle: 'Dừng ngay khi một lượt không đổi chỗ nào',
      language: 'python',
      code: `def sap_xep_noi_bot(day_so):
    n = len(day_so)
    for luot in range(n - 1):
        da_doi = False
        for i in range(n - 1 - luot):
            if day_so[i] > day_so[i + 1]:
                day_so[i], day_so[i + 1] = (
                    day_so[i + 1], day_so[i])
                da_doi = True
        if not da_doi:
            break
    return day_so`,
      codeNotes: [
        {lines: '5', title: 'Bớt một vị trí', detail: 'Sau mỗi lượt, số lớn nhất đã về cuối dãy.'},
        {lines: '6-9', title: 'Đổi chỗ cặp ngược', detail: 'So hai phần tử đứng cạnh nhau.'},
        {lines: '10-11', title: 'Dừng sớm', detail: 'Dãy đã tăng thì chỉ tốn một lượt duyệt.'},
      ],
    },
  },
  docs: {
    mdx: `<VideoCodeWalkthroughScene
  title="In lời chào"
  language="python"
  code={'ten = "An"\\nprint("Chào", ten)'}
  codeNotes={[{lines: '2', title: 'In ra'}]}
/>`,
    jsx: `import {VideoCodeWalkthroughScene} from '@lib/video';

export const Example = () => (
  <VideoCodeWalkthroughScene
    title="Tổng các số từ 1 đến n"
    language="python"
    code={'def tong(n):\\n    s = 0\\n    for i in range(1, n + 1):\\n        s += i\\n    return s'}
    codeNotes={[{lines: '3-4', title: 'Cộng dồn', detail: 'Lặp đúng n lần.'}]}
  />
);`,
  },
};
