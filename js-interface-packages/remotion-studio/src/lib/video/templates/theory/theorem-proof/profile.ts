import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const theoremProofProfile: TemplateProfile<'video', 'theorem-proof'> = {
  id: 'theorem-proof',
  medium: 'video',
  purposeVi: 'Người học phát biểu được định lý và kể lại được mạch chứng minh theo đúng thứ tự.',
  rules: {enterFrames: 182, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    statement: 'Phát biểu định lý, đủ giả thiết và kết luận. Công thức viết trong $…$.',
    proofSteps: 'Các bước chứng minh: chuỗi, hoặc title, detail, latex. Hiện từng bước.',
    lead: 'Một câu nói trước ý tưởng của chứng minh.',
    proofMethod: 'direct (trực tiếp), induction (quy nạp) hoặc contradiction (phản chứng).',
    visual: 'Hình minh họa đặt ở cột phải, hoặc bên dưới ở khổ hẹp.',
    corollaries: 'Hệ quả, hiện sau bước cuối.',
    counterexample: 'Phản ví dụ khi thiếu một giả thiết.',
    activeIndex: 'Chỉ số bước đang giảng, tính từ 0; các bước khác lùi về màu phụ.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 30, max: 38}},
    subtitle: {characters: {min: 8, ideal: 40, max: 64}},
    statement: {characters: {min: 20, ideal: 100, max: 104}},
    lead: {characters: {min: 10, ideal: 50, max: 57}},
    proofSteps: {items: {min: 1, ideal: 3, max: 4}, characters: {min: 8, ideal: 56, max: 56}},
    corollaries: {items: {min: 1, ideal: 1, max: 2}, characters: {min: 8, ideal: 36, max: 36}},
    counterexample: {characters: {min: 12, ideal: 30, max: 30}},
  },
  overflow: {strategy: 'error', noteVi: 'Chứng minh dài hơn sức chứa thì chia thành nhiều cảnh, mỗi cảnh một chặng.'},
  focalPoint: {field: 'proofSteps', reasonVi: 'Mỗi thời điểm chỉ có một bước mới hiện ra; mạch các bước là thứ cần theo.'},
  layout: 'split',
  samples: {
    typical: {
      eyebrow: 'Số học 6',
      title: 'Bình phương của số lẻ',
      statement: 'Nếu $n$ là số nguyên lẻ thì $n^2$ chia cho $8$ dư $1$.',
      proofSteps: [
        {title: 'Viết số lẻ', detail: 'Đặt $n = 2k+1$ với $k$ nguyên.'},
        {title: 'Khai triển', latex: 'n^2 = 4k^2 + 4k + 1 = 4k(k+1) + 1'},
        {title: 'Xét tích', detail: '$k(k+1)$ là tích hai số liên tiếp nên chẵn.'},
      ],
    },
    shortest: {title: 'Tổng chẵn', statement: 'Tổng hai số chẵn là số chẵn.', proofSteps: ['$2m + 2n = 2(m+n)$ chia hết cho $2$.']},
    longest: {
      eyebrow: 'Số học, chứng minh phản chứng',
      title: 'Định lý Euclid: có vô hạn số nguyên tố',
      subtitle: 'Không danh sách hữu hạn nào chứa hết mọi số nguyên tố',
      statement:
        'Với mọi danh sách hữu hạn các số nguyên tố $p_1, \\ldots, p_n$, luôn tồn tại một số nguyên tố không nằm trong danh sách đó.',
      lead: 'Giả sử danh sách đã đủ, rồi dựng một số phá vỡ giả sử đó.',
      proofMethod: 'contradiction',
      proofSteps: [
        {title: 'Giả sử', detail: 'Chỉ có đúng các số nguyên tố $p_1, \\ldots, p_n$.'},
        {title: 'Dựng số mới', latex: 'N = p_1 p_2 \\cdots p_n + 1'},
        {title: 'Lấy ước', detail: 'Vì $N > 1$ nên $N$ có một ước nguyên tố $q$, và $q$ nằm trong danh sách.'},
        {title: 'Mâu thuẫn', detail: 'Khi đó $q$ chia hết $N$ và tích, nên chia hết hiệu bằng $1$.', emphasis: true},
      ],
      corollaries: ['Không tồn tại số nguyên tố lớn nhất.', 'Dãy số nguyên tố kéo dài mãi.'],
      counterexample: '$N$ không nhất thiết nguyên tố: $30031 = 59 \\cdot 509$.',
    },
  },
  docs: {
    mdx: `<VideoTheoremProofScene
  title="Tổng chẵn"
  statement="Tổng hai số chẵn là số chẵn."
  proofSteps={['$2m + 2n = 2(m+n)$ chia hết cho $2$.']}
/>`,
    jsx: `import {VideoTheoremProofScene} from '@lib/video';

export const Example = () => (
  <VideoTheoremProofScene
    title="Tổng chẵn"
    statement="Tổng hai số chẵn là số chẵn."
    proofSteps={[
      {title: 'Viết', detail: 'Đặt hai số là $2m$ và $2n$.'},
      {title: 'Cộng', latex: '2m + 2n = 2(m+n)'},
    ]}
  />
);`,
  },
};
