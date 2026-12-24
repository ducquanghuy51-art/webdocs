import type { Variants } from 'motion/react';
import type { ResolvedAxisDirection, TransitionPreset } from '../types';

export type MechanicalTransitionName =
  | 'push'
  | 'cover'
  | 'reveal'
  | 'wipe-linear'
  | 'split-curtain'
  | 'clock-sweep'
  | 'blinds-louvers';

function fullEdgeVector(axis: ResolvedAxisDirection): {
  enterX: string;
  enterY: string;
  exitX: string;
  exitY: string;
  edgeShadow: string;
} {
  switch (axis) {
    case 'left':
      return {
        enterX: '100%',
        enterY: '0%',
        exitX: '-100%',
        exitY: '0%',
        edgeShadow: '-28px 0 64px -12px rgba(0, 0, 0, 0.42)',
      };
    case 'right':
      return {
        enterX: '-100%',
        enterY: '0%',
        exitX: '100%',
        exitY: '0%',
        edgeShadow: '28px 0 64px -12px rgba(0, 0, 0, 0.42)',
      };
    case 'up':
      return {
        enterX: '0%',
        enterY: '100%',
        exitX: '0%',
        exitY: '-100%',
        edgeShadow: '0 -28px 64px -12px rgba(0, 0, 0, 0.42)',
      };
    case 'down':
      return {
        enterX: '0%',
        enterY: '-100%',
        exitX: '0%',
        exitY: '100%',
        edgeShadow: '0 28px 64px -12px rgba(0, 0, 0, 0.42)',
      };
  }
}

function wipeStartClip(axis: ResolvedAxisDirection): string {
  switch (axis) {
    case 'left':
      return 'inset(0% 0% 0% 100%)';
    case 'right':
      return 'inset(0% 100% 0% 0%)';
    case 'up':
      return 'inset(100% 0% 0% 0%)';
    case 'down':
      return 'inset(0% 0% 100% 0%)';
  }
}

export const MECHANICAL_TRANSITION_PRESETS: Record<MechanicalTransitionName, TransitionPreset> = {
  push: {
    id: 'push',
    name: 'Seamless Push',
    tagline: 'Keynote Push / PPT Push · Khóa cạnh 100% không khe hở',
    description:
      'Slide cũ bị đẩy trọn 100% ra khỏi khung hình đồng bộ tuyệt đối với slide mới trượt 100% → 0% theo 4 hướng, tạo cảm giác băng chuyền liền mạch chuẩn Keynote.',
    durationLabel: '540ms · edge lock',
    category: 'mechanical',
    origin: 'both',
    renderMode: 'concurrent',
    defaultDurationMs: 540,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: (direction: number) => ({ x: direction >= 0 ? '100%' : '-100%' }),
      center: { x: '0%' },
      exit: (direction: number) => ({ x: direction >= 0 ? '-100%' : '100%' }),
    },
    transition: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (ctx): Variants => {
      const vec = fullEdgeVector(ctx.axisDirection);
      return {
        enter: { x: vec.enterX, y: vec.enterY },
        center: { x: '0%', y: '0%' },
        exit: { x: vec.exitX, y: vec.exitY },
      };
    },
  },

  cover: {
    id: 'cover',
    name: 'Move In (Cover)',
    tagline: 'Keynote Move In / PPT Cover · Lướt đè kèm đổ bóng cạnh',
    description:
      'Slide mới lướt phủ trọn lên slide cũ kèm bóng đổ cạnh mềm mại; trong lúc đó slide cũ lùi nhẹ về chiều sâu (scale 0.96) và dịu sáng 18% tạo phân lớp rõ ràng.',
    durationLabel: '560ms · layered',
    category: 'mechanical',
    origin: 'both',
    renderMode: 'concurrent',
    defaultDurationMs: 560,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    shading: { enterFrom: 0, exitTo: 0.24 },
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: (direction: number) => ({ x: direction >= 0 ? '100%' : '-100%' }),
      center: { x: '0%', scale: 1 },
      exit: () => ({ scale: 0.96 }),
    },
    transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (ctx): Variants => {
      const vec = fullEdgeVector(ctx.axisDirection);
      const backScale = Number((1 - 0.04 * ctx.intensity).toFixed(3));
      return {
        enter: {
          x: vec.enterX,
          y: vec.enterY,
          boxShadow: vec.edgeShadow,
        },
        center: {
          x: '0%',
          y: '0%',
          scale: 1,
          boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
        },
        exit: {
          x: '0%',
          y: '0%',
          scale: backScale,
        },
      };
    },
  },

  reveal: {
    id: 'reveal',
    name: 'Uncover (Reveal)',
    tagline: 'PPT Uncover / Keynote Reveal · Gạt trang cũ lộ trang mới',
    description:
      'Slide cũ trượt rời khỏi sân khấu ở lớp trên cùng kèm bóng đổ cạnh sắc nét, để lộ slide mới đang nâng nhẹ từ 97% lên 100% ở lớp dưới.',
    durationLabel: '560ms · uncover',
    category: 'mechanical',
    origin: 'both',
    renderMode: 'concurrent',
    defaultDurationMs: 560,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: false,
    shading: { enterFrom: 0.2, exitTo: 0 },
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ scale: 0.97 }),
      center: { x: '0%', scale: 1 },
      exit: (direction: number) => ({ x: direction >= 0 ? '-100%' : '100%' }),
    },
    transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (ctx): Variants => {
      const vec = fullEdgeVector(ctx.axisDirection);
      const underScale = Number((1 - 0.03 * ctx.intensity).toFixed(3));
      return {
        enter: {
          x: '0%',
          y: '0%',
          scale: underScale,
        },
        center: {
          x: '0%',
          y: '0%',
          scale: 1,
          boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
        },
        exit: {
          x: vec.exitX,
          y: vec.exitY,
          boxShadow: vec.edgeShadow,
        },
      };
    },
  },

  'wipe-linear': {
    id: 'wipe-linear',
    name: 'Directional Wipe',
    tagline: 'PPT Wipe / Keynote Wipe · Quét clip-path sắc nét 4 hướng',
    description:
      'Quét mở slide mới đè lên slide cũ bằng mặt nạ hình học clip-path theo đúng hướng điều hướng, giữ nguyên vị trí tĩnh tuyệt đối của nội dung kỹ thuật và công thức.',
    durationLabel: '520ms · linear mask',
    category: 'mechanical',
    origin: 'both',
    renderMode: 'concurrent',
    defaultDurationMs: 520,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    incomingOnTop: true,
    recommendedStyles: ['blueprint-studio', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ clipPath: 'inset(0% 0% 0% 100%)' }),
      center: { clipPath: 'inset(0% 0% 0% 0%)' },
      exit: () => ({ opacity: 1 }),
    },
    transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
    resolveVariants: (ctx): Variants => ({
      enter: { clipPath: wipeStartClip(ctx.axisDirection) },
      center: { clipPath: 'inset(0% 0% 0% 0%)' },
      exit: { opacity: 1 },
    }),
  },

  'split-curtain': {
    id: 'split-curtain',
    name: 'Center Split',
    tagline: 'PPT Split · Tách đôi đối xứng từ trục trung tâm',
    description:
      'Mở bung slide mới từ đường trục giữa lan đều ra hai biên (trục dọc khi đi ngang, trục ngang khi đi lên/xuống) tạo điểm nhấn mạnh cho các slide so sánh.',
    durationLabel: '560ms · symmetric',
    category: 'mechanical',
    origin: 'powerpoint',
    renderMode: 'concurrent',
    defaultDurationMs: 560,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ clipPath: 'inset(0% 50% 0% 50%)' }),
      center: { clipPath: 'inset(0% 0% 0% 0%)' },
      exit: () => ({ opacity: 1 }),
    },
    transition: { duration: 0.56, ease: [0.16, 1, 0.3, 1] },
    resolveVariants: (ctx): Variants => {
      const verticalSplit = ctx.axisDirection === 'up' || ctx.axisDirection === 'down';
      return {
        enter: {
          clipPath: verticalSplit ? 'inset(50% 0% 50% 0%)' : 'inset(0% 50% 0% 50%)',
        },
        center: { clipPath: 'inset(0% 0% 0% 0%)' },
        exit: { opacity: 1 },
      };
    },
  },

  'clock-sweep': {
    id: 'clock-sweep',
    name: 'Clock Radial Sweep',
    tagline: 'PPT Clock / Keynote Radial · Quét kim đồng hồ 360°',
    description:
      'Quét vòng tròn 360° siêu sắc nét bằng CSS Houdini @property --slide-sweep-angle kết hợp conic-gradient mask, giữ vững 60fps trên mọi độ phân giải.',
    durationLabel: '640ms · radial 360°',
    category: 'mechanical',
    origin: 'both',
    renderMode: 'concurrent',
    defaultDurationMs: 640,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    incomingOnTop: true,
    recommendedStyles: ['blueprint-studio', 'obsidian-kinetic'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ '--slide-sweep-angle': '0deg' } as Record<string, string>),
      center: { '--slide-sweep-angle': '360deg' } as Record<string, string>,
      exit: () => ({ opacity: 1 }),
    },
    transition: { duration: 0.64, ease: [0.16, 1, 0.3, 1] },
    resolveLayerStyle: (ctx) => {
      const counterClockwise = ctx.axisDirection === 'right' || ctx.axisDirection === 'down';
      const gradient = counterClockwise
        ? 'conic-gradient(from 0deg at 50% 50%, transparent calc(360deg - var(--slide-sweep-angle)), #000 calc(360deg - var(--slide-sweep-angle)))'
        : 'conic-gradient(from 0deg at 50% 50%, #000 var(--slide-sweep-angle), transparent var(--slide-sweep-angle))';
      return {
        maskImage: gradient,
        WebkitMaskImage: gradient,
      };
    },
    resolveVariants: (): Variants => ({
      enter: { '--slide-sweep-angle': '0deg' } as Record<string, string>,
      center: { '--slide-sweep-angle': '360deg' } as Record<string, string>,
      exit: { opacity: 1 },
    }),
  },

  'blinds-louvers': {
    id: 'blinds-louvers',
    name: 'Architectural Blinds',
    tagline: 'PPT Blinds / Keynote Grid · 8 dải màn sáo xoay mở 3D',
    description:
      'Tách slide cũ thành 8 dải màn sáo kiến trúc xoay mở 3D theo làn sóng trễ vi mô 18ms/dải, để lộ slide mới phía sau với cảm giác cơ khí tinh xảo.',
    durationLabel: '660ms · 8 louvers',
    category: 'mechanical',
    origin: 'powerpoint',
    renderMode: 'split-panels',
    splitPanelKind: 'blinds-louvers',
    defaultDurationMs: 660,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    perspectivePx: 1400,
    incomingOnTop: false,
    recommendedStyles: ['blueprint-studio', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 1 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.66, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 1 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },
};
