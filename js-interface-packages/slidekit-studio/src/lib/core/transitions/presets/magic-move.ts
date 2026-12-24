import type { Variants } from 'motion/react';
import type { ResolvedAxisDirection, TransitionPreset } from '../types';

export type ContinuityTransitionName = 'magic-move' | 'pan-canvas' | 'match-zoom-portal';

function panVector(axis: ResolvedAxisDirection): {
  enterX: string;
  enterY: string;
  exitX: string;
  exitY: string;
} {
  switch (axis) {
    case 'left':
      return { enterX: '104%', enterY: '0%', exitX: '-104%', exitY: '0%' };
    case 'right':
      return { enterX: '-104%', enterY: '0%', exitX: '104%', exitY: '0%' };
    case 'up':
      return { enterX: '0%', enterY: '104%', exitX: '0%', exitY: '-104%' };
    case 'down':
      return { enterX: '0%', enterY: '-104%', exitX: '0%', exitY: '104%' };
  }
}

export const CONTINUITY_TRANSITION_PRESETS: Record<ContinuityTransitionName, TransitionPreset> = {
  'magic-move': {
    id: 'magic-move',
    name: 'Magic Move / Morph',
    tagline: 'Apple Keynote Magic Move / PPT Morph · Biến hình vật thể xuyên slide',
    description:
      'Vận hành bởi <LayoutGroup> và <SlideMorphElement morphId="...">: các đối tượng cùng định danh (tiêu đề, công thức KaTeX, biểu đồ, thẻ chỉ số) tự biến hình mượt vị trí và kích thước giữa 2 trang.',
    durationLabel: '760ms · shared layout',
    category: 'continuity',
    origin: 'both',
    renderMode: 'magic-move',
    defaultDurationMs: 760,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 0 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.76, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 0 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'pan-canvas': {
    id: 'pan-canvas',
    name: 'Infinite Canvas Pan',
    tagline: 'Spatial Keynote / Prezi · Trượt máy quay trên mặt phẳng vô tận',
    description:
      'Máy quay lùi nhẹ lấy toàn cảnh (scale 0.86) khi lia ngang hoặc dọc qua mặt phẳng không gian vô tận rồi khóa tiêu cự sắc nét vào khung hình mới.',
    durationLabel: '760ms · spatial pan',
    category: 'continuity',
    origin: 'keynote',
    renderMode: 'concurrent',
    defaultDurationMs: 760,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['blueprint-studio', 'obsidian-kinetic', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: (direction: number) => ({
        x: direction >= 0 ? '104%' : '-104%',
        scale: 0.86,
        opacity: 0.5,
      }),
      center: { x: '0%', y: '0%', scale: 1, opacity: 1 },
      exit: (direction: number) => ({
        x: direction >= 0 ? '-104%' : '104%',
        scale: 0.86,
        opacity: 0.5,
      }),
    },
    transition: { duration: 0.76, ease: [0.22, 1, 0.36, 1] },
    resolveStageBackdrop: () => '#0B0E14',
    resolveVariants: (ctx): Variants => {
      const vec = panVector(ctx.axisDirection);
      const zoomOut = Number((1 - 0.14 * ctx.intensity).toFixed(3));
      return {
        enter: {
          x: vec.enterX,
          y: vec.enterY,
          scale: zoomOut,
          opacity: 0.55,
          borderRadius: '18px',
        },
        center: {
          x: '0%',
          y: '0%',
          scale: 1,
          opacity: 1,
          borderRadius: '0px',
        },
        exit: {
          x: vec.exitX,
          y: vec.exitY,
          scale: zoomOut,
          opacity: 0.55,
          borderRadius: '18px',
        },
      };
    },
  },

  'match-zoom-portal': {
    id: 'match-zoom-portal',
    name: 'Focal Zoom Portal',
    tagline: 'Apple Product Keynote · Phóng xuyên tâm qua chiều sâu quang học',
    description:
      'Phóng sâu xuyên qua vùng tâm của trang hiện tại (1.0 → 1.36) đồng thời mở rộng trang mới từ tiêu điểm trung tâm (0.72 → 1.0), đảo chiều mượt mà khi nhấn lùi.',
    durationLabel: '680ms · focal portal',
    category: 'continuity',
    origin: 'keynote',
    renderMode: 'concurrent',
    defaultDurationMs: 680,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    incomingOnTop: true,
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: (direction: number) => ({
        scale: direction >= 0 ? 0.72 : 1.36,
        opacity: 0,
      }),
      center: { scale: 1, opacity: 1 },
      exit: (direction: number) => ({
        scale: direction >= 0 ? 1.36 : 0.72,
        opacity: 0,
      }),
    },
    transition: { duration: 0.68, ease: [0.16, 1, 0.3, 1] },
    resolveStageBackdrop: () => '#07090F',
    resolveVariants: (ctx): Variants => {
      const forward = ctx.navDirection >= 0;
      const small = Number((1 - 0.28 * ctx.intensity).toFixed(3));
      const large = Number((1 + 0.36 * ctx.intensity).toFixed(3));
      return {
        enter: {
          scale: forward ? small : large,
          opacity: 0,
        },
        center: {
          scale: 1,
          opacity: 1,
        },
        exit: {
          scale: forward ? large : small,
          opacity: 0,
        },
      };
    },
  },
};
