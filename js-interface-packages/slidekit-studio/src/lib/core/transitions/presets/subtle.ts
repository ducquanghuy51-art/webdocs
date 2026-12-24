import type { Variants } from 'motion/react';
import type { ResolvedTransitionContext, TransitionPreset } from '../types';

export type SubtleTransitionName =
  | 'none'
  | 'cross-dissolve'
  | 'fade-through-black'
  | 'fade-scale'
  | 'directional-slide'
  | 'vertical-lift';

function axisOffset(
  axis: ResolvedTransitionContext['axisDirection'],
  distance: number,
): { x: number; y: number } {
  switch (axis) {
    case 'left':
      return { x: distance, y: 0 };
    case 'right':
      return { x: -distance, y: 0 };
    case 'up':
      return { x: 0, y: distance };
    case 'down':
      return { x: 0, y: -distance };
  }
}

export const SUBTLE_TRANSITION_PRESETS: Record<SubtleTransitionName, TransitionPreset> = {
  'directional-slide': {
    id: 'directional-slide',
    name: 'Directional Slide',
    tagline: 'Chuyển ngang song song theo hướng điều hướng',
    description:
      'Trượt sắc nét song song 2 lớp theo chiều tiến/lùi của người trình chiếu kết hợp dịch chuyển opacity nhẹ, không nháy nền tối ở khung giữa.',
    durationLabel: '420ms · quintic',
    category: 'subtle',
    origin: 'universal',
    renderMode: 'concurrent',
    defaultDurationMs: 420,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: (direction: number) => ({
        x: direction >= 0 ? 72 : -72,
        opacity: 0,
      }),
      center: { x: 0, opacity: 1 },
      exit: (direction: number) => ({
        x: direction >= 0 ? -72 : 72,
        opacity: 0,
      }),
    },
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (ctx): Variants => {
      const dist = Math.round(78 * ctx.intensity);
      const enterVec = axisOffset(ctx.axisDirection, dist);
      return {
        enter: { x: enterVec.x, y: enterVec.y, opacity: 0 },
        center: { x: 0, y: 0, opacity: 1 },
        exit: { x: -enterVec.x, y: -enterVec.y, opacity: 0 },
      };
    },
  },

  'cross-dissolve': {
    id: 'cross-dissolve',
    name: 'Cross Dissolve',
    tagline: 'Hòa tan song song chuẩn Keynote & PowerPoint',
    description:
      'Hòa tan mượt hai trang đồng thời trên cùng mặt phẳng 1280×720, giữ trọn độ sáng mà không để lộ khoảng đen chuyển tiếp; đồng thời là fallback an toàn cho Reduced Motion.',
    durationLabel: '360ms · dissolve',
    category: 'subtle',
    origin: 'both',
    renderMode: 'concurrent',
    defaultDurationMs: 360,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 0 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.36, ease: [0.16, 1, 0.3, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 0 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'fade-through-black': {
    id: 'fade-through-black',
    name: 'Fade Through Color',
    tagline: 'Keynote Fade Through Color · Nhịp nghỉ chương sâu lắng',
    description:
      'Mờ dần về nền màu trung gian tối obsidian (#07090F hoặc màu tùy biến) rồi mở sáng trang mới, tạo khoảng lặng điện ảnh khi chuyển sang chương bài mới.',
    durationLabel: '540ms · dip color',
    category: 'subtle',
    origin: 'both',
    renderMode: 'wait',
    defaultDurationMs: 540,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    incomingOnTop: true,
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 0, scale: 0.992 }),
      center: { opacity: 1, scale: 1 },
      exit: () => ({ opacity: 0, scale: 0.992 }),
    },
    transition: { duration: 0.27, ease: [0.16, 1, 0.3, 1] },
    resolveStageBackdrop: (ctx) =>
      ctx.accentColor && ctx.accentColor !== '#38BDF8' ? ctx.accentColor : '#07090F',
    resolveVariants: (ctx): Variants => {
      const halfDuration = Number((ctx.durationSec / 2).toFixed(4));
      const scaleDip = Number((1 - 0.008 * ctx.intensity).toFixed(4));
      return {
        enter: {
          opacity: 0,
          scale: scaleDip,
          transition: { duration: halfDuration, ease: [0.16, 1, 0.3, 1] },
        },
        center: {
          opacity: 1,
          scale: 1,
          transition: { duration: halfDuration, ease: [0.16, 1, 0.3, 1] },
        },
        exit: {
          opacity: 0,
          scale: scaleDip,
          transition: { duration: halfDuration, ease: [0.4, 0, 1, 1] },
        },
      };
    },
  },

  'fade-scale': {
    id: 'fade-scale',
    name: 'Editorial Depth Fade',
    tagline: 'Hòa tan kèm chiều sâu nhẹ',
    description:
      'Phong cách biên tập điềm tĩnh: slide mới tiến nhẹ từ 96.5% lên 100% cùng cross-dissolve song song mượt mà, không gây xao nhãng thị giác.',
    durationLabel: '380ms · editorial',
    category: 'subtle',
    origin: 'universal',
    renderMode: 'concurrent',
    defaultDurationMs: 380,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 0, scale: 0.965 }),
      center: { opacity: 1, scale: 1 },
      exit: () => ({ opacity: 0, scale: 1.025 }),
    },
    transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] },
    resolveVariants: (ctx): Variants => {
      const enterScale = Number((1 - 0.035 * ctx.intensity).toFixed(3));
      const exitScale = Number((1 + 0.025 * ctx.intensity).toFixed(3));
      return {
        enter: { opacity: 0, scale: enterScale },
        center: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: exitScale },
      };
    },
  },

  'vertical-lift': {
    id: 'vertical-lift',
    name: 'Vertical Lift',
    tagline: 'Nâng trang theo trục dọc',
    description:
      'Chuyển cảnh theo chiều dọc giàu nhịp điệu như lật chương mới trong tạp chí hoặc keynote sản phẩm, dựng song song 2 lớp liền mạch.',
    durationLabel: '440ms · smooth lift',
    category: 'subtle',
    origin: 'universal',
    renderMode: 'concurrent',
    defaultDurationMs: 440,
    defaultDirection: 'up',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: (direction: number) => ({ y: direction >= 0 ? 56 : -56, opacity: 0 }),
      center: { y: 0, opacity: 1 },
      exit: (direction: number) => ({ y: direction >= 0 ? -44 : 44, opacity: 0 }),
    },
    transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (ctx): Variants => {
      const enterDist = Math.round(60 * ctx.intensity);
      const exitDist = Math.round(44 * ctx.intensity);
      const enterVec = axisOffset(ctx.axisDirection, enterDist);
      const exitVec = axisOffset(ctx.axisDirection, exitDist);
      return {
        enter: { x: enterVec.x, y: enterVec.y, opacity: 0 },
        center: { x: 0, y: 0, opacity: 1 },
        exit: { x: -exitVec.x, y: -exitVec.y, opacity: 0 },
      };
    },
  },

  none: {
    id: 'none',
    name: 'Instant Cut',
    tagline: 'Chuyển tức thì không hiệu ứng',
    description:
      'Cắt cảnh ngay lập tức (0ms), tối ưu cho môi trường reduced-motion, chế độ xuất PDF hoặc khi cần tốc độ phản hồi tối đa.',
    durationLabel: '0ms · instant',
    category: 'subtle',
    origin: 'universal',
    renderMode: 'wait',
    defaultDurationMs: 0,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    reducedMotionFallback: 'none',
    variants: {
      enter: () => ({ opacity: 1 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 1 }),
    },
    transition: { duration: 0 },
    resolveVariants: (): Variants => ({
      enter: { opacity: 1 },
      center: { opacity: 1 },
      exit: { opacity: 1 },
    }),
  },
};
